import React, { useState } from 'react';
import { Search, Ban, CheckCircle, Crown, Zap, Mail, Calendar, MessageSquare } from 'lucide-react';
import { recentUsers } from '../../data/dummyAdminData';
import { PlanBadge } from '../../components/PlanBadge';

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState(recentUsers);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleBan = (userId) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'banned' : 'active' }
        : user
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-legal-text mb-1">Users</h1>
          <p className="text-sm text-legal-muted">Manage registered users and their plans</p>
        </div>
        <div className="text-sm text-legal-muted">
          Total: <span className="text-legal-text font-medium">{users.length}</span> users
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-legal-muted" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-12"
        />
      </div>

      {/* Users Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-legal-border">
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">User</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">Plan</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider hidden sm:table-cell">Queries</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider hidden md:table-cell">Joined</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-legal-border">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-legal-dark/50 transition-all">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-primary-400">
                          {user.name.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-legal-text">{user.name}</p>
                        <p className="text-xs text-legal-muted flex items-center gap-1">
                          <Mail size={10} />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <PlanBadge plan={user.plan} />
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <div className="flex items-center gap-1.5 text-sm text-legal-text">
                      <MessageSquare size={14} className="text-legal-muted" />
                      {user.queries}
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-1.5 text-sm text-legal-muted">
                      <Calendar size={14} />
                      {user.joined}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {user.status === 'active' ? <CheckCircle size={10} /> : <Ban size={10} />}
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => toggleBan(user.id)}
                      className={`p-2 rounded-lg transition-all ${
                        user.status === 'active'
                          ? 'hover:bg-red-500/10 text-legal-muted hover:text-red-400'
                          : 'hover:bg-emerald-500/10 text-legal-muted hover:text-emerald-400'
                      }`}
                      title={user.status === 'active' ? 'Ban User' : 'Unban User'}
                    >
                      {user.status === 'active' ? <Ban size={16} /> : <CheckCircle size={16} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-12 text-center">
            <Search size={32} className="text-legal-muted mx-auto mb-3" />
            <p className="text-sm text-legal-muted">No users found matching your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
