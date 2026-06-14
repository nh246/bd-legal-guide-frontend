import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser, useAuth } from '@clerk/clerk-react';
import { Scale, MessageSquare, LayoutDashboard, CreditCard, LogOut, Menu, X, Shield, ChevronDown } from 'lucide-react';
import { PlanBadge } from './PlanBadge';
import { adminEmail } from '../clerk';

export const Navbar = () => {
  const { user, isSignedIn } = useUser();
  const { signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isAdmin = user?.primaryEmailAddress?.emailAddress === adminEmail;
  const userPlan = user?.publicMetadata?.plan || 'free';

  const navLinks = [
    { path: '/chat', label: 'Chat', icon: MessageSquare },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/pricing', label: 'Pricing', icon: CreditCard },
  ];

  if (isAdmin) {
    navLinks.push({ path: '/admin', label: 'Admin', icon: Shield });
  }

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-legal-dark/95 backdrop-blur-md border-b border-legal-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all">
              <Scale size={20} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-legal-text leading-tight">BD Legal Guide</h1>
              <p className="text-[10px] text-legal-muted -mt-0.5 tracking-wider">AI</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {isSignedIn && navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.path)
                    ? 'bg-primary-500/10 text-primary-400'
                    : 'text-legal-muted hover:text-legal-text hover:bg-legal-card'
                }`}
              >
                <link.icon size={16} />
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {isSignedIn ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full hover:bg-legal-card transition-all border border-transparent hover:border-legal-border"
                >
                  <img 
                    src={user.imageUrl} 
                    alt={user.fullName} 
                    className="w-8 h-8 rounded-full border-2 border-legal-border"
                  />
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-legal-text leading-tight">{user.firstName}</p>
                    <PlanBadge plan={userPlan} size="sm" />
                  </div>
                  <ChevronDown size={14} className="text-legal-muted hidden sm:block" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-legal-card border border-legal-border rounded-xl shadow-2xl py-2 animate-fade-in">
                    <div className="px-4 py-3 border-b border-legal-border">
                      <p className="text-sm font-medium text-legal-text">{user.fullName}</p>
                      <p className="text-xs text-legal-muted">{user.primaryEmailAddress?.emailAddress}</p>
                    </div>
                    <Link 
                      to="/dashboard" 
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-legal-muted hover:text-legal-text hover:bg-legal-dark transition-all"
                    >
                      <LayoutDashboard size={14} />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { signOut(); navigate('/'); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm">
                Get Started
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-legal-muted hover:text-legal-text hover:bg-legal-card transition-all"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-legal-border bg-legal-card/95 backdrop-blur-md animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {isSignedIn && navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.path)
                    ? 'bg-primary-500/10 text-primary-400'
                    : 'text-legal-muted hover:text-legal-text hover:bg-legal-dark'
                }`}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
            {isSignedIn && (
              <button
                onClick={() => { signOut(); navigate('/'); setMobileOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
