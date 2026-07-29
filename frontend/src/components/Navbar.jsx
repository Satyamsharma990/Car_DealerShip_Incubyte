import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-white ${
      isActive ? 'text-white' : 'text-slate-400'
    }`;

  const navLinkUnderline = ({ isActive }) =>
    isActive && (
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-rose-500 to-indigo-500 rounded-full" />
    );

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass z-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center">
          <span className="text-2xl mr-2">🚗</span>
          <span className="text-xl font-bold text-gradient">Gaadi Set Go</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex flex-1 justify-center space-x-8">
          <NavLink to="/" end className={navLinkClass}>
            {({ isActive }) => (
              <>
                Dashboard
                {navLinkUnderline({ isActive })}
              </>
            )}
          </NavLink>
          <NavLink to="/inventory" className={navLinkClass}>
            {({ isActive }) => (
              <>
                Inventory
                {navLinkUnderline({ isActive })}
              </>
            )}
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            {({ isActive }) => (
              <>
                Profile
                {navLinkUnderline({ isActive })}
              </>
            )}
          </NavLink>
        </div>

        {/* User Info & Actions */}
        <div className="flex items-center space-x-4">
          {user && (
            <div className="hidden sm:flex items-center space-x-3 text-sm">
              <span className="text-slate-300">{user.name || user.email}</span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs border border-indigo-500/30">
                {user.role || 'Staff'}
              </span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all duration-200 text-sm font-medium hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
