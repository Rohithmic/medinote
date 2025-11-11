'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SignInButton, useUser } from '@clerk/nextjs';
import { Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function MedinoteNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const router = useRouter();
  const { user, isSignedIn } = useUser();

  return (
    <nav className="w-full relative overflow-hidden mb-8">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/20 to-pink-500/10"></div>
      <div className="absolute inset-0 backdrop-blur-xl bg-black/20"></div>
      
      {/* Floating blur elements */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/3 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      
      <div className="relative border-b border-white/10 shadow-2xl">
        <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/home" className="flex flex-col justify-center group" aria-label="medinote home">
              <div className="flex items-center space-x-4 flex-shrink-0">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 group-hover:scale-110 group-hover:border-white/20 transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <svg className="relative w-8 h-8 text-white group-hover:text-blue-300 transition-colors duration-300" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="12" cy="9" r="2.2" fill="currentColor" />
                    </svg>
                  </div>
                </div>

                <div className="hidden sm:block">
                  <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent tracking-tight group-hover:from-blue-300 group-hover:to-purple-300 transition-all duration-300">medinote</h1>
                  <p className="text-sm text-slate-300 -mt-1 group-hover:text-blue-300 transition-colors duration-300">Professional Medical Records</p>
                </div>
              </div>
            </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-4 justify-center flex-grow overflow-x-auto">
            <nav aria-label="Primary Navigation" className="flex items-center gap-4">
              <button onClick={() => router.push('/home')} className="group relative px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 font-medium text-sm text-white hover:bg-white/10">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">Dashboard</span>
              </button>
              <button onClick={() => router.push('/new-patient')} className="group relative px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 font-medium text-sm text-white hover:bg-white/10">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">New Patient</span>
              </button>
              <button onClick={() => router.push('/old-patient')} className="group relative px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 font-medium text-sm text-white hover:bg-white/10">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">Patients</span>
              </button>
              <div className="ml-2 w-px h-8 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
              <button onClick={() => router.push('/pdf-template')} className="group relative px-5 py-2.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-xl border border-cyan-400/30 hover:border-cyan-300/50 rounded-xl text-cyan-300 hover:text-cyan-200 transition-all duration-300 text-sm font-semibold shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">PDF Template</span>
              </button>
            </nav>
          </div>

          {/* Right Side (User Profile or Sign In) */}
          <div className="hidden md:flex items-center space-x-4 flex-shrink-0">
            {isSignedIn ? (
              <>
              <Link href="/profile" className="group flex items-center space-x-4 cursor-pointer relative p-3 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 rounded-xl overflow-hidden shadow-lg ring-2 ring-white/20 group-hover:ring-white/30 group-hover:scale-105 transition-all duration-300">
                  <img src={user?.imageUrl} alt={user?.fullName || "User"} className="w-full h-full object-cover" />
                </div>
                <div className="relative text-left">
                  <p className="text-white font-semibold text-sm group-hover:text-purple-200 transition-colors duration-300">{user?.fullName}</p>
                  <p className="text-slate-300 text-xs group-hover:text-slate-200 transition-colors duration-300">{user?.primaryEmailAddress?.emailAddress}</p>
                </div>
                </Link>
              </>
            ) : (
              <SignInButton mode="modal">
                <button
                  className="group relative px-6 py-3 bg-white/10 backdrop-blur-xl text-white hover:text-blue-200 border border-white/20 hover:border-blue-400/50 rounded-2xl transition-all duration-300 font-medium text-sm shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative">Sign In</span>
                </button>
              </SignInButton>

            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="group relative p-3 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 text-white hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-white/10 backdrop-blur-xl">
            <div className="flex flex-col space-y-4">
              <button onClick={() => { router.push('/home'); setMobileMenuOpen(false); }} className="group relative mx-2 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 font-medium text-left text-white">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">My Dashboard</span>
              </button>
              <button onClick={() => { router.push('/new-patient'); setMobileMenuOpen(false); }} className="group relative mx-2 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 font-medium text-left text-white">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">Add New Patient</span>
              </button>
              <button onClick={() => { router.push('/old-patient'); setMobileMenuOpen(false); }} className="group relative mx-2 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 font-medium text-left text-white">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative">Old Patient</span>
              </button>

              {/* Mobile User Section */}
              {isSignedIn ? (
                <>
                  <div
                    className="group relative mx-2 flex items-center justify-between mt-6 px-6 py-4 border-t border-white/10 cursor-pointer bg-white/5 backdrop-blur-xl rounded-2xl transition-all duration-300"
                    onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Link href="/profile" className="relative flex items-center space-x-4 cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 rounded-xl overflow-hidden shadow-lg ring-2 ring-white/20">
                        <img src={user?.imageUrl} alt={user?.fullName || "User"} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-white font-semibold">{user?.fullName}</div>
                    </div>
                    </Link>
                    <ChevronDown className={`relative w-5 h-5 text-white transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  {mobileDropdownOpen && (
                    <div className="mx-2 px-6 pt-4 pb-6 space-y-3 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                      <p className="text-slate-300 text-sm">{user?.primaryEmailAddress?.emailAddress}</p>
                      <button
                        onClick={() => router.push('/profile')}
                        className="group relative w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all duration-300 text-white"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative">View Profile</span>
                      </button>
                      <button
                        onClick={() => router.push('/sign-out')}
                        className="group relative w-full text-left px-4 py-3 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-400/30 rounded-xl transition-all duration-300 text-white hover:text-red-200"
                      >
                        <span className="relative">Sign Out</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <SignInButton mode="modal">
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="group relative mx-2 mt-6 px-6 py-4 bg-white/10 backdrop-blur-xl text-white border border-white/20 hover:border-blue-400/50 rounded-2xl transition-all duration-300 font-medium text-left"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative">Sign In</span>
                  </button>
                </SignInButton>

              )}
            </div>
          </div>
        )}
        </div>
      </div>
    </nav>
  );
}
