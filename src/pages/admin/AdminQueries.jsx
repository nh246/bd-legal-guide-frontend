import React, { useState } from 'react';
import { Search, Filter, MessageSquare, CheckCircle, Clock, XCircle, ChevronDown } from 'lucide-react';
import { recentQueries } from '../../data/dummyAdminData';

const domains = ['All', 'Labour', 'Family', 'Digital', 'Criminal', 'Consumer', 'Contract'];
const statuses = ['All', 'Answered', 'Pending', 'Failed'];

const domainColors = {
  Labour: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Family: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  Digital: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Criminal: 'bg-red-500/10 text-red-400 border-red-500/20',
  Consumer: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Contract: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
};

const statusIcons = {
  Answered: CheckCircle,
  Pending: Clock,
  Failed: XCircle,
};

const statusColors = {
  Answered: 'text-emerald-400',
  Pending: 'text-amber-400',
  Failed: 'text-red-400',
};

export default function AdminQueries() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredQueries = recentQueries.filter(query => {
    const matchesSearch = query.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         query.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === 'All' || query.domain === selectedDomain;
    const matchesStatus = selectedStatus === 'All' || query.status === selectedStatus;
    return matchesSearch && matchesDomain && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-legal-text mb-1">Queries Log</h1>
          <p className="text-sm text-legal-muted">Monitor all user queries and responses</p>
        </div>
        <div className="text-sm text-legal-muted">
          Total: <span className="text-legal-text font-medium">{filteredQueries.length}</span> queries
        </div>
      </div>

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-legal-muted" />
            <input
              type="text"
              placeholder="Search queries or users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-12"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-3 rounded-lg border transition-all flex items-center gap-2 ${
              showFilters 
                ? 'bg-primary-500/10 border-primary-500/30 text-primary-400' 
                : 'bg-legal-card border-legal-border text-legal-muted hover:text-legal-text'
            }`}
          >
            <Filter size={16} />
            <span className="hidden sm:inline text-sm">Filters</span>
            <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {showFilters && (
          <div className="glass-card p-4 rounded-xl animate-fade-in flex flex-wrap gap-4">
            <div>
              <label className="text-xs text-legal-muted uppercase tracking-wider mb-2 block">Domain</label>
              <div className="flex flex-wrap gap-2">
                {domains.map(domain => (
                  <button
                    key={domain}
                    onClick={() => setSelectedDomain(domain)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      selectedDomain === domain
                        ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                        : 'bg-legal-dark text-legal-muted border border-legal-border hover:text-legal-text'
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-legal-muted uppercase tracking-wider mb-2 block">Status</label>
              <div className="flex flex-wrap gap-2">
                {statuses.map(status => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      selectedStatus === status
                        ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                        : 'bg-legal-dark text-legal-muted border border-legal-border hover:text-legal-text'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Queries List */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-legal-border">
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">User</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">Question</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">Domain</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-legal-muted uppercase tracking-wider hidden sm:table-cell">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-legal-border">
              {filteredQueries.map(query => {
                const StatusIcon = statusIcons[query.status] || Clock;
                return (
                  <tr key={query.id} className="hover:bg-legal-dark/50 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-medium text-primary-400">
                            {query.user.charAt(0)}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-legal-text">{query.user}</p>
                          <p className="text-xs text-legal-muted">{query.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-legal-text max-w-md truncate">{query.question}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${
                        domainColors[query.domain] || 'bg-legal-dark text-legal-muted border-legal-border'
                      }`}>
                        {query.domain}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${statusColors[query.status] || 'text-legal-muted'}`}>
                        <StatusIcon size={12} />
                        {query.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-xs text-legal-muted">{query.time}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredQueries.length === 0 && (
          <div className="p-12 text-center">
            <MessageSquare size={32} className="text-legal-muted mx-auto mb-3" />
            <p className="text-sm text-legal-muted">No queries found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
