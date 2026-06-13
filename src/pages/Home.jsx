import React from 'react';
import { Link } from 'react-router-dom';
import { Link2, ArrowRight, BarChart3, Shield, Zap, QrCode } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden">
      {/* Decorative Glow Elements */}
      <div className="absolute top-[-10%] left-[-15%] w-[600px] h-[600px] rounded-full bg-primary-600/10 blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-15%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none"></div>

      {/* Hero Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 z-20 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-2xl font-bold font-sans">
          <div className="p-2 bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-xl shadow-lg shadow-primary-500/20">
            <Link2 className="w-6 h-6 text-white" />
          </div>
          <span className="tracking-tight">Linkly</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Log in
          </Link>
          <Link
            to="/signup"
            className="px-4.5 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/35 transition-all duration-200"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col justify-center items-center max-w-5xl mx-auto px-6 py-16 text-center z-10">
        {/* Dynamic Tagline Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-semibold text-primary-400 tracking-wider uppercase mb-8 animate-pulse">
          <span>⚡ Premium Shortener & Analytics</span>
        </div>

        {/* Header Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Shorten. Share. <br />
          <span className="text-gradient">Trace the Analytics.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Create highly performant short links, generate QR codes, and trace every redirect with deep real-time analytics mapping browser clients, device counts, and traffic referrers.
        </p>

        {/* Actions buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            to="/signup"
            className="w-full sm:w-auto px-8 py-4 text-base font-bold rounded-2xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white shadow-xl shadow-primary-500/20 hover:shadow-primary-500/30 flex items-center justify-center space-x-2 transition-all duration-200"
          >
            <span>Shorten Your First Link</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-4 text-base font-bold rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 transition-all duration-200"
          >
            View Demo Dashboard
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-8">
          <div className="glass-card p-6 text-left">
            <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 mb-5">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Advanced Tracking</h3>
            <p className="text-sm text-slate-400">
              Break down your redirect traffic by client devices, browser signatures, and domain referrals in real-time.
            </p>
          </div>

          <div className="glass-card p-6 text-left">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-5">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Dynamic QR Codes</h3>
            <p className="text-sm text-slate-400">
              Auto-generate downloadable high-resolution client-side QR codes matching each shortened link instantly.
            </p>
          </div>

          <div className="glass-card p-6 text-left">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Secure & Flexible</h3>
            <p className="text-sm text-slate-400">
              Protect links using custom expiry dates, setup alphanumeric custom slugs, and isolate credentials behind robust JWT authentication.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 text-center text-xs text-slate-600 border-t border-slate-900 mt-auto z-10">
        &copy; {new Date().getFullYear()} Linkly. All rights reserved. Built using Node.js, Express, MongoDB, React, Tailwind & Vite.
      </footer>
    </div>
  );
};

export default Home;
