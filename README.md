# 🏥 MediNote

**Automated Clinical Report Generator with AI-Powered Voice Recording**

A modern healthcare platform that streamlines medical documentation through voice-to-text transcription, AI-powered SOAP note generation, and professional PDF report creation.

---

## ✨ Key Features

### 🎙️ Voice Recording & AI Transcription
- Real-time voice recording with Whisper AI for accurate medical transcription
- AI-powered correction using Google Gemini for medical terminology
- Automatic SOAP notes generation (Symptoms, Observations, Assessment, Plan)
- Editable AI-generated notes with space-friendly text input

### 📋 Patient Management
- **New Patient Entry**: Complete patient intake with voice recording
- **Patient History**: Search and filter patients by date or ID
- Interactive calendar view for appointment tracking
- Comprehensive patient database with MongoDB

### 📄 Professional PDF Reports
- Auto-generated medical consultation reports
- Enhanced prescription section with Rx symbol and badges
- Doctor signature and official stamp integration
- Professional medical document formatting

### 👨‍⚕️ Doctor Profile Management
- Complete profile setup with credentials
- Cloudinary integration for signature and stamp uploads
- Profile viewing and editing capabilities

### 🎨 Modern UI/UX
- Dark glassmorphic design with animated backgrounds
- Responsive design for all devices
- Real-time data visualization with Recharts
- Smooth animations with Framer Motion

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Lucide React** - Icons

### Backend
- **Next.js API Routes** - REST API
- **MongoDB** with Mongoose - Database
- **Flask** - Voice processing microservice
- **Whisper AI** - Speech-to-text
- **Google Gemini 2.0** - Text correction & NLP

### Authentication & Storage
- **Clerk** - User authentication
- **Cloudinary** - Image storage for signatures/stamps

### Medical AI Stack
- **Whisper OpenAI** - Medical transcription
- **spaCy** with ScispaCy - Medical NLP
- **Google Generative AI** - SOAP notes generation
- **Transformers** - Medical entity recognition

---

## 🎯 Core Workflows

### New Patient Entry
1. Fill patient basic information
2. Click "Start Voice Recording"
3. Speak medical notes naturally
4. Click "Stop Voice Recording"
5. Review and edit AI-generated SOAP notes
6. Export to professional PDF report

### Patient Lookup
1. Navigate to Old Patients
2. Select date from calendar OR search by Patient ID
3. View patient list with details
4. Download existing PDF reports

### Doctor Setup
1. Sign in with Clerk authentication
2. Complete profile with qualifications
3. Upload signature and official stamp
4. Credentials auto-populate in reports

---

## 🧠 AI Features

### Voice Processing Pipeline
1. **Audio Capture**: Real-time recording with sounddevice
2. **Transcription**: Whisper AI converts speech to text
3. **Medical Correction**: Gemini AI fixes terminology
4. **NLP Extraction**: spaCy extracts medical entities
5. **SOAP Generation**: Structured clinical notes

### Data Flow
```
Voice Input → Whisper → Gemini Correction → 
Medical NLP → SOAP Notes → Editable UI → 
MongoDB Storage → PDF Generation
```

---