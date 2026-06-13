import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Link2, HelpCircle } from 'lucide-react';

const NotFound = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary-600/5 blur-[120px] pointer-events-none"></div>

      <div className="glass-card p-10 max-w-md w-full text-center relative z-10">
        <div className="inline-flex p-4 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-6">
          <HelpCircle className="w-12 h-12" />
        </div>

        <h1 className="text-6xl font-extrabold text-white mb-2">404</h1>
        <h2 className="text-xl font-bold text-slate-200 mb-4">Page Not Found</h2>
        
        <p className="text-slate-400 mb-8 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <Link
          to={user ? '/dashboard' : '/'}
          className="w-full py-3.5 px-4 font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white flex items-center justify-center space-x-2 shadow-lg shadow-primary-500/20 transition-all duration-200"
        >
          <Link2 className="w-4 h-4" />
          <span>Return {user ? 'to Dashboard' : 'Home'}</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
