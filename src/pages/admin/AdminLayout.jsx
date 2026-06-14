import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, ChevronRight, Shield } from 'lucide-react';

const navItems = [
  { path: '/admin/overview', label: 'Overview', icon: LayoutDashboard },
  { path: '/admin/users', label: 'Users', icon: Users },
  { path: '/admin/queries', label: 'Queries', icon: MessageSquare },
];

export default function AdminLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex">
      {/* Admin Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-legal-card border-r border-legal-border hidden lg:flex flex-col">
        <div className="p-5 border-b border-legal-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-legal-text">Admin Panel</h2>
              <p className="text-[10px] text-legal-muted">BD Legal Guide AI</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary-500/10 text-primary-400'
                    : 'text-legal-muted hover:text-legal-text hover:bg-legal-dark'
                }`}
              >
                <item.icon size={18} />
                {item.label}
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Admin Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-legal-card border-t border-legal-border z-50">
        <div className="flex items-center justify-around p-2">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive ? 'text-primary-400' : 'text-legal-muted'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:pb-8 pb-24">
        <Outlet />
      </main>
    </div>
  );
}
