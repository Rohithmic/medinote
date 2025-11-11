import { NextResponse } from 'next/server';
import { getAuth } from '@clerk/nextjs/server';
import connectDB from '@/lib/db.js';
import Doctor from '@/models/doctorModel.js';
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';
import cloudinary from '@/lib/cloudinary.js';

export async function GET(req) {
  await connectDB();
  const { userId } = getAuth(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const doctor = await Doctor.findOne({ userId });
  return NextResponse.json(doctor || {}, { status: 200 });
}

export async function POST(req) {
  await connectDB();
  const { userId } = getAuth(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const fields = Object.fromEntries(formData.entries());

  const signatureFile = formData.get("signature");
  const stampFile = formData.get("stamp");

  // Helper to upload to Cloudinary
  const uploadToCloudinary = async (file, folder, prefix) => {
    const buffer = Buffer.from(await file.arrayBuffer());
    const tempFilename = `${prefix}-${Date.now()}-${file.name}`;
    const tempPath = path.join(process.cwd(), 'tmp', tempFilename);
    await mkdir(path.join(process.cwd(), 'tmp'), { recursive: true });
    await writeFile(tempPath, buffer);
    const result = await cloudinary.uploader.upload(tempPath, { folder });
    await unlink(tempPath);
    return result.secure_url;
  };

  const updateData = {
    ...fields,
    userId,
  };

  if (signatureFile && typeof signatureFile !== "string" && signatureFile.name) {
    updateData.signatureUrl = await uploadToCloudinary(signatureFile, 'signatures', 'sig');
  }

  if (stampFile && typeof stampFile !== "string" && stampFile.name) {
    updateData.stampUrl = await uploadToCloudinary(stampFile, 'stamps', 'stamp');
  }

  const doctor = await Doctor.findOneAndUpdate(
    { userId },
    updateData,
    { new: true, upsert: true }
  );

  return NextResponse.json(doctor, { status: 200 });
}
