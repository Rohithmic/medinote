"use client";
import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import { toast } from 'react-toastify';
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Search,
  CalendarDays,
  User,
  ClipboardSignature,
  Info,
  XCircle,
} from "lucide-react";
import MediCareNavbar from "@/components/ui/Navbar";
import MediCareFooter from "@/components/ui/Footer";

const OldPatientPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchId, setSearchId] = useState("");
  const [allPatients, setAllPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);

  // Fetch data from API
  const fetchReports = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/report/show");
      const data = await res.json();

      const transformed = data.reports.map((r) => {
        const fullData = {
          ...r,
          reportId: r.reportId || "N/A",
          attendingPhysician: r.attendingPhysician || "Dr. B. R. Reddy", // fallback
          dateOfVisit: format(new Date(r.date), "dd MMM yyyy"),

          department: r.department || "General",
          medicalLicense: r.medicalLicense || "LIC123456",
          patientName: r.patientName,
          age: r.age,
          gender: r.gender,
          bloodType: r.bloodType || "A+",
          weight: r.weight || "—",
          contactNumber: r.contact || "—",
          symptoms: r.symptoms || [],
          observations: r.observations || [],
          prescription: r.prescription || [],
          remarks: r.remarks || "",
          doctorName: "Dr BR. Reddy ",
          clinicName: "Medicare Health",
          clinicAddress: "Medicare Clinic, NIT Jamshedpur",
          contact: "+91 9876543210",
        };


        return {
          id: r.reportId,
          name: r.patientName,
          date: format(new Date(r.date), "yyyy-MM-dd"),
          symptoms: r.symptoms || "—",
          age: r.age,
          gender: r.gender,
          fullData, // Add fullData to each transformed object
        };
      });

      setAllPatients(transformed);
    } catch (err) {
      console.error("Error fetching reports:", err);
    }
  };


  // Filter patients by selected date
  const filterByDate = (date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const results = allPatients.filter((p) => p.date === dateStr);
    setFilteredPatients(results);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterByDate(selectedDate);
  }, [allPatients, selectedDate]);

  useEffect(() => {
    const input = searchId.trim().toLowerCase();

    if (input === "") {
      filterByDate(selectedDate); // Restore date-based results
      return;
    }

    const filtered = allPatients.filter((p) =>
      p.id.toLowerCase().includes(input) // smooth partial match
    );

    setFilteredPatients(filtered);

    if (filtered.length > 0) {
      setSelectedDate(new Date(filtered[0].date)); // optional: sync calendar
    }
  }, [searchId]);




  const handleClearSearch = () => {
    setSearchId("");
    filterByDate(selectedDate);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>

        <MediCareNavbar />
        <main className="relative flex-grow">
          <div className="min-h-screen p-10 pb-16">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
              {/* Left: Patient List */}
              <div className="lg:col-span-2">
                <div className="mb-8 flex items-center gap-4">
                  <Search className="text-cyan-400 w-6 h-6" />
                  <Input
                    placeholder="Search Patient ID (e.g., P001)"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    className="w-full max-w-xl h-14 text-lg rounded-xl px-5 bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:ring-4 focus:ring-purple-500/50 focus:border-purple-500 transition-all duration-300"
                  />
                  {searchId && (
                    <button
                      onClick={handleClearSearch}
                      className="flex items-center text-sm text-red-400 hover:text-red-300 transition-colors duration-300"
                    >
                      <XCircle className="w-5 h-5 mr-1" /> Clear
                    </button>
                  )}
                </div>

                <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent mb-6">
                  {searchId
                    ? `Showing Result for "${searchId}"`
                    : `Patients on ${format(selectedDate, "MMMM d, yyyy")}`}
                </h2>

                {filteredPatients.length > 0 ? (
                  <div className="space-y-6">
                    {filteredPatients.map((p) => (
                      <Card
                        key={p.id}
                        className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden p-6 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-[1.02]"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative flex items-center border-l-4 border-purple-500 pl-4">
                          <div className="flex-1 space-y-2">
                            <h3 className="text-xl font-bold text-white">
                              {p.name}
                            </h3>
                            <p className="text-sm text-slate-400">Patient ID: {p.id}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4 w-2/3 text-sm text-slate-300">
                            <div className="flex items-center gap-2">
                              <ClipboardSignature className="w-4 h-4 text-purple-400" />
                              <span>
                                <strong className="text-white">Symptoms:</strong> {p.symptoms}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Info className="w-4 h-4 text-blue-400" />
                              <span>
                                <strong className="text-white">Age:</strong> {p.age}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-pink-400" />
                              <span>
                                <strong className="text-white">Gender:</strong> {p.gender}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CalendarDays className="w-4 h-4 text-green-400" />
                              <span>
                                <strong className="text-white">Visited:</strong> {p.date}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              localStorage.clear();
                              localStorage.setItem("pdfDataView", JSON.stringify(p.fullData));
                              window.location.href = "/pdf-template";
                            }}
                            className="ml-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                          >
                            Download PDF
                          </button>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 italic mt-4">No patients found.</p>
                )}
              </div>

              {/* Right: Calendar */}
              <div className="lg:col-span-1 top-24 right-10 group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 p-6 max-h-[450px] overflow-hidden z-50">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                <h3 className="relative text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent flex items-center gap-3 mb-6">
                  <CalendarDays className="w-6 h-6 text-cyan-400" />
                  Select Date
                </h3>
                <div className="relative calendar-dark">
                  <Calendar
                    value={selectedDate}
                    onChange={(date) => {
                      setSelectedDate(date);
                      setSearchId("");
                    }}
                    locale="en-US"
                    className="rounded-xl border-0 bg-white/5 backdrop-blur-sm text-white scale-105"
                    tileClassName={({ date }) =>
                      format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
                        ? "bg-purple-500 text-white rounded-full"
                        : "text-slate-300 hover:bg-white/10"
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
        <MediCareFooter />
      </div>

      <style jsx global>{`
        .calendar-dark .react-calendar {
          background: transparent !important;
          border: none !important;
          color: white !important;
        }
        
        .calendar-dark .react-calendar__navigation button {
          color: white !important;
          background: rgba(255, 255, 255, 0.05) !important;
          border-radius: 0.5rem !important;
          margin: 0.25rem !important;
        }
        
        .calendar-dark .react-calendar__navigation button:enabled:hover,
        .calendar-dark .react-calendar__navigation button:enabled:focus {
          background: rgba(147, 51, 234, 0.3) !important;
        }
        
        .calendar-dark .react-calendar__month-view__weekdays {
          color: rgb(148, 163, 184) !important;
          font-weight: 600 !important;
        }
        
        .calendar-dark .react-calendar__tile {
          color: rgb(203, 213, 225) !important;
          background: transparent !important;
          border-radius: 0.5rem !important;
          margin: 0.125rem !important;
        }
        
        .calendar-dark .react-calendar__tile:enabled:hover,
        .calendar-dark .react-calendar__tile:enabled:focus {
          background: rgba(255, 255, 255, 0.1) !important;
        }
        
        .calendar-dark .react-calendar__tile--active {
          background: linear-gradient(to bottom right, rgb(147, 51, 234), rgb(79, 70, 229)) !important;
          color: white !important;
        }
        
        .calendar-dark .react-calendar__tile--now {
          background: rgba(6, 182, 212, 0.2) !important;
          color: rgb(6, 182, 212) !important;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .delay-500 {
          animation-delay: 500ms;
        }
        
        .delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </>
  );
};

export default OldPatientPage;
