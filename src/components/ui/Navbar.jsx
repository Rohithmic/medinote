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
    <nav className="w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 border-b border-purple-500/20 shadow-2xl backdrop-blur-sm mb-8">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/home" className="flex flex-col justify-center" aria-label="medinote home">
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-xl hover:scale-105 transform transition-transform duration-300">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="9" r="2.2" fill="currentColor" />
                </svg>
              </div>

              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-extrabold text-white tracking-tight">medinote</h1>
                <p className="text-xs text-cyan-200 -mt-1">Professional Medical Records</p>
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-4 justify-center flex-grow overflow-x-auto">
            <nav aria-label="Primary Navigation" className="flex items-center gap-3">
              <button onClick={() => router.push('/home')} className="px-4 py-2 text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm">
                Dashboard
              </button>
              <button onClick={() => router.push('/new-patient')} className="px-4 py-2 text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm">
                New Patient
              </button>
              <button onClick={() => router.push('/old-patient')} className="px-4 py-2 text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm">
                Patients
              </button>
              <div className="ml-2 w-px h-6 bg-white/10" />
              <button onClick={() => router.push('/pdf-template')} className="px-3 py-1.5 text-cyan-200 bg-cyan-900/10 hover:bg-cyan-900/20 rounded-md text-xs font-semibold">
                PDF Template
              </button>
            </nav>
          </div>

          {/* Right Side (User Profile or Sign In) */}
          <div className="hidden md:flex items-center space-x-4 flex-shrink-0">
            {isSignedIn ? (
              <>
              <Link href="/profile" className="flex items-center space-x-3 cursor-pointer group">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 rounded-full overflow-hidden shadow-lg ring-2 ring-white/20">
                  <img src={user?.imageUrl} alt={user?.fullName || "User"} className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold text-sm">{user?.fullName}</p>
                  <p className="text-cyan-200 text-xs">{user?.primaryEmailAddress?.emailAddress}</p>
                </div>
                </Link>
              </>
            ) : (
              <SignInButton mode="modal">
                <button
                  className="px-4 py-2.5 bg-white/10 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-medium backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-md text-sm"
                >
                  Sign In
                </button>
              </SignInButton>

            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors duration-200">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-3">
              <button onClick={() => { router.push('/home'); setMobileMenuOpen(false); }} className="px-4 py-2.5 text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 rounded-xl transition-all duration-300 font-medium backdrop-blur-sm border border-white/10 hover:border-blue-500/30 text-left">
                My Dashboard
              </button>
              <button onClick={() => { router.push('/new-patient'); setMobileMenuOpen(false); }} className="px-4 py-2.5 text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 rounded-xl transition-all duration-300 font-medium backdrop-blur-sm border border-white/10 hover:border-blue-500/30 hover:shadow-lg text-left">
                Add New Patient
              </button>
              <button onClick={() => { router.push('/old-patient'); setMobileMenuOpen(false); }} className="px-4 py-2.5 text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 rounded-xl transition-all duration-300 font-medium backdrop-blur-sm border border-white/10 hover:border-blue-500/30 text-left">
                Old Patient
              </button>

              {/* Mobile User Section */}
              {isSignedIn ? (
                <>
                  <div
                    className="flex items-center justify-between mt-4 px-4 py-2 border-t border-white/10 cursor-pointer"
                    onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                  >
                    <Link href="/profile" className="flex items-center space-x-3 cursor-pointer group">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 rounded-full overflow-hidden shadow-lg ring-2 ring-white/20">
                        <img src={user?.imageUrl} alt={user?.fullName || "User"} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-sm text-white font-semibold">{user?.fullName}</div>
                    </div>
                    </Link>
                    <ChevronDown className={`w-5 h-5 text-white transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  {mobileDropdownOpen && (
                    <div className="px-4 pt-2 pb-4 space-y-2 text-sm text-white/80">
                      <p className="text-white">{user?.primaryEmailAddress?.emailAddress}</p>
                      <button
                        onClick={() => router.push('/profile')}
                        className="w-full text-left hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg"
                      >
                        View Profile
                      </button>
                      <button
                        onClick={() => router.push('/sign-out')}
                        className="w-full text-left hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <SignInButton mode="modal">
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-4 px-4 py-2.5 bg-white/10 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-medium backdrop-blur-sm border border-white/10 hover:border-white/20 text-left"
                  >
                    Sign In
                  </button>
                </SignInButton>

              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
