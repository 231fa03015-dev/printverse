/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';
import { 
  LogOut, 
  LayoutDashboard, 
  Package, 
  Activity, 
  BarChart3, 
  Settings,
  Bell,
  ChevronDown
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  terminalLabel: string;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, terminalLabel }) => {
  const { user, profile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navLinks = [
    { name: 'PRODUCTION', path: '/production', icon: Activity },
    { name: 'INVENTORY', path: '/inventory', icon: Package },
    { name: 'ANALYTICS', path: '/analytics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-paper selection:bg-signal-red selection:text-white">
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-ink text-white z-50 flex items-center justify-between px-8 border-b border-white/5">
        <div className="flex items-center gap-12">
          <Link to="/dashboard" className="flex items-center gap-1">
            <span className="font-sans font-bold text-xl tracking-tighter">PRINTVERSE</span>
            <span className="font-sans font-bold text-xl tracking-tighter text-signal-red">ZW</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link 
                  key={link.name}
                  to={link.path}
                  className={`relative font-sans font-medium text-xs tracking-widest transition-colors py-5 ${isActive ? 'text-white' : 'text-white/40 hover:text-white'}`}
                >
                  {link.name}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="font-mono text-[10px] text-white/60 tracking-wider uppercase">{user?.email}</span>
            <span className="font-mono text-[9px] text-signal-red tracking-[0.2em] uppercase font-bold">{profile?.role || 'OPERATOR'}</span>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-ink border border-white/10 rounded-xl shadow-2xl overflow-hidden py-2">
                <Link to="/settings" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white">
                  <Settings className="w-4 h-4" /> Settings
                </Link>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-signal-red text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-8 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-[11px] text-signal-red uppercase tracking-[0.3em] font-bold mb-4 block">
            {terminalLabel} TERMINAL
          </span>
          {children}
        </div>
      </main>

      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.04]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>
    </div>
  );
};

export default AdminLayout;
