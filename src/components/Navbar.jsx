import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Cpu, History, Bookmark, LogOut, User, Plus, Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: History },
    { path: '/generator', label: 'Create Design', icon: Plus },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur-md border-b border-slate-800/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-tr from-indigo-500 to-cyan-500 p-2 rounded-xl group-hover:scale-105 transition-transform duration-300">
                <Cpu className="h-5 w-5 text-white animate-pulse" />
              </div>
              <span className="text-xl font-bold tracking-wider text-slate-100 bg-clip-text group-hover:text-transparent bg-gradient-to-r from-slate-100 via-slate-350 to-indigo-400 transition-all duration-300">
                System Blueprint
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive(path)
                    ? 'bg-indigo-600/20 border border-indigo-500/30 text-indigo-200 shadow-glow'
                    : 'text-slate-300 hover:text-slate-100 border border-transparent hover:bg-slate-900/50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}

            {/* Profile Summary & Logout */}
            <div className="flex items-center pl-4 border-l border-slate-800 space-x-4">
              <div className="flex items-center space-x-2">
                <div className="bg-slate-800 p-1.5 rounded-full border border-slate-700">
                  <User className="h-4 w-4 text-slate-300" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-slate-200 leading-tight">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {user.email.length > 20 ? user.email.slice(0, 17) + '...' : user.email}
                  </span>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-300 hover:text-slate-100 border border-slate-700/50 hover:border-indigo-500/40 transition-all duration-300 cursor-pointer flex items-center justify-center"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-indigo-400" />
                )}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 hover:border-rose-500/40 transition-all duration-300 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-800/80 backdrop-blur-xl transition-all duration-300 animate-in slide-in-from-top-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                  isActive(path)
                    ? 'bg-indigo-600/20 border border-indigo-500/30 text-indigo-300'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-900/60'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </Link>
            ))}

            <div className="mt-4 pt-4 border-t border-slate-800 px-3 flex flex-col space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-slate-800 p-2 rounded-full border border-slate-700">
                  <User className="h-5 w-5 text-slate-300" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 leading-tight">
                    {user.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">{user.email}</p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg text-sm font-semibold bg-slate-900 hover:bg-slate-850/60 text-slate-300 border border-slate-800/85 hover:border-indigo-500/30 transition-all duration-200"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-indigo-400" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg text-sm font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 transition-all duration-200"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
