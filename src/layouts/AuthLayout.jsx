import React from 'react';
import { Outlet, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Link2 } from 'lucide-react';

const AuthLayout = () => {
  const { user, loading } = useAuth();

  // If user is already logged in, skip auth pages and go straight to dashboard
  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Decorative Blur Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none"></div>

      {/* Top Header/Logo area */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 z-10 flex items-center justify-start">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold font-sans text-white hover:opacity-90 transition-opacity">
          <div className="p-2 bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-xl shadow-lg shadow-primary-500/20">
            <Link2 className="w-6 h-6 text-white" />
          </div>
          <span className="tracking-tight">Linkly</span>
        </Link>
      </header>

      {/* Auth Content Card Outlet */}
      <main className="flex-1 flex items-center justify-center p-6 z-10">
        <div className="w-full max-w-md glass-card p-8 relative overflow-hidden">
          {/* Subtle line indicator */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary-500 via-violet-500 to-indigo-500"></div>
          <Outlet />
        </div>
      </main>

      {/* Footer info */}
      <footer className="w-full py-6 text-center text-xs text-slate-500 z-10 border-t border-slate-900">
        &copy; {new Date().getFullYear()} Linkly. All rights reserved. Premium URL Management.
      </footer>
    </div>
  );
};

export default AuthLayout;
