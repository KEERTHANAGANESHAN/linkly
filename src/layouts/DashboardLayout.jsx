import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Link2, LayoutDashboard, BarChart3, LogOut, Menu, X, User as UserIcon } from 'lucide-react';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const isActive = (path) => {
    if (path === '/analytics') {
      return location.pathname.startsWith('/analytics');
    }
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Dynamic Glow Elements */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-primary-600/5 blur-[100px] pointer-events-none"></div>
      
      {/* Navbar Header */}
      <nav className="glass-panel border-x-0 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/dashboard" className="flex items-center space-x-2 text-xl font-bold font-sans text-white">
                <div className="p-1.5 bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-lg shadow-md">
                  <Link2 className="w-5 h-5 text-white" />
                </div>
                <span>Linkly</span>
              </Link>
              
              {/* Desktop Nav Items */}
              <div className="hidden md:flex ml-10 space-x-4">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        active
                          ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                          : 'text-slate-400 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Desktop Right User Profile & Log Out */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-slate-300 text-sm">
                <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700">
                  <UserIcon className="w-4 h-4 text-slate-400" />
                </div>
                <span className="font-medium">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </button>
            </div>

            {/* Mobile Menu Toggle button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel border-x-0 border-b-0 py-3 px-4 space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col space-y-3">
              <div className="flex items-center space-x-2 px-4 text-slate-300">
                <UserIcon className="w-5 h-5 text-slate-400" />
                <span className="text-base font-medium">{user?.name}</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Log out</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Page Layout Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10">
        <Outlet />
      </main>

      {/* Sticky Bottom Footer */}
      <footer className="py-6 text-center text-xs text-slate-600 border-t border-slate-900">
        &copy; {new Date().getFullYear()} Linkly. All rights reserved. Premium URL Management.
      </footer>
    </div>
  );
};

export default DashboardLayout;
