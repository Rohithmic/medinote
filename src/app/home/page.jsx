"use client";
import { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import { useRouter } from 'next/navigation';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Users, Calendar, DollarSign, Star, TrendingUp, Clock, CheckCircle, UserCheck, Activity } from 'lucide-react';

export default function MedicareDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  // Sample data for charts
  const patientTrendData = [
    { month: 'Jan', patients: 980, revenue: 15200 },
    { month: 'Feb', patients: 1050, revenue: 16800 },
    { month: 'Mar', patients: 1120, revenue: 17200 },
    { month: 'Apr', patients: 1180, revenue: 17800 },
    { month: 'May', patients: 1200, revenue: 18100 },
    { month: 'Jun', patients: 1247, revenue: 18450 },
  ];

  const appointmentTypeData = [
    { name: 'General Checkup', value: 45, color: '#3B82F6' },
    { name: 'Follow-up', value: 25, color: '#06B6D4' },
    { name: 'Consultation', value: 20, color: '#8B5CF6' },
    { name: 'Emergency', value: 10, color: '#10B981' },
  ];

  const weeklyAppointmentsData = [
    { day: 'Mon', appointments: 28 },
    { day: 'Tue', appointments: 24 },
    { day: 'Wed', appointments: 32 },
    { day: 'Thu', appointments: 26 },
    { day: 'Fri', appointments: 30 },
    { day: 'Sat', appointments: 18 },
    { day: 'Sun', appointments: 12 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>

      <Navbar/>
      
      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent mb-2">
                Medical Dashboard
              </h1>
              <p className="text-slate-400 text-lg">Welcome back, Doctor. Here's your practice overview.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white text-sm font-medium shadow-lg">
                <Activity className="w-4 h-4 inline mr-2" />
                Live Updates
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Total Patients */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-green-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+12%</span>
                </div>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">1,247</p>
                <p className="text-slate-300 font-medium mb-1">Total Patients</p>
                <p className="text-slate-500 text-sm">Active: 1,198 • Inactive: 49</p>
              </div>
            </div>
          </div>

          {/* Today's Appointments */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl shadow-lg">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-blue-400">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">8 done</span>
                </div>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">24</p>
                <p className="text-slate-300 font-medium mb-1">Today's Appointments</p>
                <p className="text-slate-500 text-sm">Next: 10:00 AM • Remaining: 16</p>
              </div>
            </div>
          </div>

          {/* Monthly Revenue */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/25">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-green-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+8%</span>
                </div>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">$18,450</p>
                <p className="text-slate-300 font-medium mb-1">Monthly Revenue</p>
                <p className="text-slate-500 text-sm">Target: $20,000 • 92% achieved</p>
              </div>
            </div>
          </div>

          {/* Patient Satisfaction */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-purple-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">98%</span>
                </div>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">4.9/5</p>
                <p className="text-slate-300 font-medium mb-1">Patient Satisfaction</p>
                <p className="text-slate-500 text-sm">Based on 2,456 reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Patient & Revenue Trends */}
          <div className="lg:col-span-2 group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Patient & Revenue Trends</h2>
                  <p className="text-slate-400">6-month performance analysis</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-sm text-slate-300">Patients</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-slate-300">Revenue</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={patientTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#9ca3af"
                    fontSize={12}
                    tick={{ fill: '#9ca3af' }}
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="#60a5fa"
                    fontSize={12}
                    tick={{ fill: '#60a5fa' }}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right"
                    stroke="#34d399"
                    fontSize={12}
                    tick={{ fill: '#34d399' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '12px',
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
                      color: '#f1f5f9',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="patients" 
                    stroke="#60a5fa" 
                    strokeWidth={4}
                    dot={{ fill: '#60a5fa', strokeWidth: 3, r: 6, stroke: '#1e293b' }}
                    activeDot={{ r: 8, stroke: '#60a5fa', strokeWidth: 2, fill: '#1e293b' }}
                    name="Patients"
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#34d399" 
                    strokeWidth={4}
                    dot={{ fill: '#34d399', strokeWidth: 3, r: 6, stroke: '#1e293b' }}
                    activeDot={{ r: 8, stroke: '#34d399', strokeWidth: 2, fill: '#1e293b' }}
                    name="Revenue ($)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Appointment Types Distribution */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Appointment Types</h2>
                <p className="text-slate-400">Current month breakdown</p>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={appointmentTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="#1e293b"
                    strokeWidth={2}
                  >
                    {appointmentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '12px',
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
                      color: '#f1f5f9',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-8 space-y-4">
                {appointmentTypeData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full shadow-lg" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-slate-200 font-medium">{item.name}</span>
                    </div>
                    <span className="text-white font-bold text-lg">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Appointments Chart */}
        <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Weekly Appointments</h2>
                <p className="text-slate-400">Current week performance</p>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full border border-purple-500/20">
                <Clock className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300 font-medium">This Week</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyAppointmentsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="day" 
                  stroke="#9ca3af"
                  fontSize={12}
                  tick={{ fill: '#9ca3af' }}
                />
                <YAxis 
                  stroke="#9ca3af"
                  fontSize={12}
                  tick={{ fill: '#9ca3af' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    borderRadius: '12px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
                    color: '#f1f5f9',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Bar 
                  dataKey="appointments" 
                  fill="url(#barGradient)"
                  radius={[8, 8, 0, 0]}
                  stroke="#06b6d4"
                  strokeWidth={1}
                />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#0891b2" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Patients */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">Recent Patients</h2>
                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {/* Patient 1 */}
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group/patient">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <UserCheck className="w-7 h-7 text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">John Smith</h3>
                      <p className="text-slate-300 text-sm">Checkup - 2 hours ago</p>
                      <p className="text-slate-500 text-xs">Age: 45 • ID: #P001247</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs font-medium rounded-full border border-green-500/20">
                      Completed
                    </span>
                  </div>
                </div>

                {/* Patient 2 */}
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group/patient">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <UserCheck className="w-7 h-7 text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">Emma Johnson</h3>
                      <p className="text-slate-300 text-sm">Follow-up - 4 hours ago</p>
                      <p className="text-slate-500 text-xs">Age: 32 • ID: #P001246</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full border border-blue-500/20">
                      In Progress
                    </span>
                  </div>
                </div>

                {/* Patient 3 */}
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group/patient">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <UserCheck className="w-7 h-7 text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gray-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">Michael Brown</h3>
                      <p className="text-slate-300 text-sm">Consultation - Yesterday</p>
                      <p className="text-slate-500 text-xs">Age: 58 • ID: #P001245</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-gray-500/20 text-gray-300 text-xs font-medium rounded-full border border-gray-500/20">
                      Scheduled
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">Upcoming Appointments</h2>
                <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300">
                  View Calendar
                </button>
              </div>
              <div className="space-y-6">
                {/* Appointment 1 */}
                <div className="flex items-center space-x-6 p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group/appointment">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      10
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-lg mb-1">Sarah Wilson</h3>
                    <p className="text-slate-300 text-sm mb-2">10:00 AM - General Checkup</p>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>30 min</span>
                      </span>
                      <span>•</span>
                      <span>Room: A1</span>
                    </div>
                  </div>
                  <button className="p-3 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-xl transition-all duration-300 group-hover/appointment:scale-110">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>

                {/* Appointment 2 */}
                <div className="flex items-center space-x-6 p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group/appointment">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-green-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      11
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-lg mb-1">David Miller</h3>
                    <p className="text-slate-300 text-sm mb-2">11:30 AM - Follow-up</p>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>20 min</span>
                      </span>
                      <span>•</span>
                      <span>Room: B2</span>
                    </div>
                  </div>
                  <button className="p-3 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-xl transition-all duration-300 group-hover/appointment:scale-110">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>

                {/* Appointment 3 */}
                <div className="flex items-center space-x-6 p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group/appointment">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      2
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-lg mb-1">Lisa Anderson</h3>
                    <p className="text-slate-300 text-sm mb-2">2:00 PM - Consultation</p>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>45 min</span>
                      </span>
                      <span>•</span>
                      <span>Room: C1</span>
                    </div>
                  </div>
                  <button className="p-3 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-xl transition-all duration-300 group-hover/appointment:scale-110">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer/>
    </div>
  );
}
