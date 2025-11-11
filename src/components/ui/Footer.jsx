'use client';
import React from 'react';
import {
  Heart, Mail, Phone, MapPin, Facebook, Twitter,
  Linkedin, Instagram
} from 'lucide-react';

export default function MedinoteFooter() {
  return (
    <footer className="relative w-full text-white overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 via-purple-500/20 to-pink-500/10"></div>
      <div className="absolute inset-0 backdrop-blur-xl bg-black/20"></div>
      
      {/* Floating blur elements */}
      <div className="absolute top-10 left-1/4 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-1/3 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-pink-500/20 rounded-full blur-xl animate-pulse delay-500"></div>
      
      <div className="relative border-t border-white/10 shadow-2xl">
        {/* Main Footer Content */}
        <div className="w-full px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-screen-xl mx-auto">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="group flex items-center space-x-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 group-hover:scale-110 group-hover:border-white/20 transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <Heart className="relative w-8 h-8 text-white group-hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent">medinote</h3>
                  <p className="text-sm text-slate-300">Secure Medical Records</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Secure, easy-to-use platform for managing patient records, generating professional reports, and streamlining clinical workflows.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                  <button key={idx} className="group relative p-3 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 text-white rounded-2xl transition-all duration-300 hover:scale-110 shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Icon className="relative w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-white">Quick Links</h4>
              <ul className="space-y-3">
                {['Dashboard', 'Patients', 'Appointments', 'Reports', 'Settings'].map((item, idx) => (
                  <li key={idx}>
                    <a href="#" className="group inline-flex items-center text-slate-300 hover:text-white transition-all duration-300">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-white">Services</h4>
              <ul className="space-y-3">
                {['Consultation', 'Reports', 'Telemedicine', 'Emergency Care'].map((item, idx) => (
                  <li key={idx}>
                    <a href="#" className="group inline-flex items-center text-slate-300 hover:text-white transition-all duration-300">
                      <span className="w-2 h-2 bg-gradient-to-r from-green-400 to-teal-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-white">Contact Us</h4>
              <div className="space-y-4">
                <div className="group flex items-start space-x-4">
                  <div className="p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl group-hover:border-white/20 transition-all duration-300">
                    <MapPin className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                  <div className="text-sm text-slate-300 group-hover:text-white transition-colors duration-300">
                    <p>123 Healthcare Ave</p>
                    <p>Medical District, MD 12345</p>
                  </div>
                </div>
                <div className="group flex items-center space-x-4">
                  <div className="p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl group-hover:border-white/20 transition-all duration-300">
                    <Phone className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                  <p className="text-sm text-slate-300 group-hover:text-white transition-colors duration-300">+1 (555) 123-4567</p>
                </div>
                <div className="group flex items-center space-x-4">
                  <div className="p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl group-hover:border-white/20 transition-all duration-300">
                    <Mail className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                  <p className="text-sm text-slate-300 group-hover:text-white transition-colors duration-300">support@medinote.com</p>
                </div>
              </div>
              <div className="group relative bg-gradient-to-br from-red-500/10 to-pink-500/10 backdrop-blur-xl border border-red-400/30 p-6 rounded-2xl shadow-2xl hover:border-red-300/50 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <p className="text-sm font-medium text-white">Emergency Hotline</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-red-300 to-pink-300 bg-clip-text text-transparent">911</p>
                  <p className="text-xs text-red-200">Available 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 bg-black/10 backdrop-blur-xl w-full">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-slate-300">
              <div className="flex flex-wrap items-center space-x-2 md:space-x-6">
                <span className="font-medium">© 2025 medinote. All rights reserved.</span>
                <span className="hidden md:inline text-white/30">|</span>
                <span className="px-3 py-1 text-xs bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-full text-cyan-300 font-medium">v2.1.0</span>
              </div>
              <div className="flex flex-wrap items-center space-x-6">
                {['Privacy Policy', 'Terms of Service', 'HIPAA Compliance', 'Support'].map((item, idx) => (
                  <a key={idx} href="#" className="group relative hover:text-white transition-all duration-300">
                    <span className="group-hover:text-cyan-300 transition-colors duration-300">{item}</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
