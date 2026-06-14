import React from 'react';
import { useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { 
  User, Mail, Calendar, MessageSquare, Crown, Zap, 
  ArrowRight, Clock, TrendingUp, Shield, AlertCircle 
} from 'lucide-react';
import { PlanBadge } from '../components/PlanBadge';
import { useQueryLimit } from '../hooks/useQueryLimit';

const recentQueries = [
  { id: 1, question: "My employer fired me without notice...", domain: "Labour", time: "2 hours ago" },
  { id: 2, question: "Husband wants divorce what are my rights...", domain: "Family", time: "Yesterday" },
  { id: 3, question: "Shop sold me defective phone...", domain: "Consumer", time: "3 days ago" },
];

export default function DashboardPage() {
  const { user } = useUser();
  const userPlan = user?.publicMetadata?.plan || 'free';
  const isPro = userPlan === 'pro' || userPlan === 'Pro';
  const { queriesUsed, remaining, dailyLimit } = useQueryLimit(userPlan);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-legal-text mb-2">Dashboard</h1>
          <p className="text-legal-muted">Manage your account and track your usage</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card p-6 rounded-xl">
              <div className="text-center mb-6">
                <img 
                  src={user.imageUrl} 
                  alt={user.fullName}
                  className="w-24 h-24 rounded-full border-4 border-legal-border mx-auto mb-4"
                />
                <h2 className="text-xl font-bold text-legal-text">{user.fullName}</h2>
                <p className="text-sm text-legal-muted">{user.primaryEmailAddress?.emailAddress}</p>
                <div className="mt-3 flex justify-center">
                  <PlanBadge plan={userPlan} size="md" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-legal-muted" />
                  <span className="text-legal-text">{user.primaryEmailAddress?.emailAddress}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-legal-muted" />
                  <span className="text-legal-text">
                    Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield size={16} className="text-legal-muted" />
                  <span className="text-legal-text">
                    {user.primaryEmailAddress?.verification?.status === 'verified' ? 'Verified' : 'Unverified'}
                  </span>
                </div>
              </div>
            </div>

            {/* Upgrade Card (for Free users) */}
            {!isPro && (
              <div className="glass-card p-6 rounded-xl border-amber-500/20 bg-gradient-to-b from-amber-500/5 to-legal-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <Crown size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-legal-text">Upgrade to Pro</h3>
                    <p className="text-xs text-legal-muted">Unlock all features</p>
                  </div>
                </div>
                <ul className="space-y-2 mb-4">
                  {['Unlimited queries', 'PDF document analysis', 'Priority support'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-legal-muted">
                      <Zap size={12} className="text-amber-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/pricing" className="btn-primary text-sm py-2.5 w-full flex items-center justify-center gap-2">
                  Upgrade for ৳299/month
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>

          {/* Stats & History */}
          <div className="lg:col-span-2 space-y-6">
            {/* Usage Stats */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare size={16} className="text-primary-400" />
                  <span className="text-xs text-legal-muted uppercase tracking-wider">Today's Queries</span>
                </div>
                <p className="text-2xl font-bold text-legal-text">{queriesUsed}</p>
                <p className="text-xs text-legal-muted mt-1">of {dailyLimit} free daily limit</p>
              </div>

              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={16} className="text-emerald-400" />
                  <span className="text-xs text-legal-muted uppercase tracking-wider">Remaining Today</span>
                </div>
                <p className="text-2xl font-bold text-legal-text">{remaining === Infinity ? '∞' : remaining}</p>
                <p className="text-xs text-legal-muted mt-1">{isPro ? 'Unlimited with Pro' : 'Resets at midnight'}</p>
              </div>

              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp size={16} className="text-amber-400" />
                  <span className="text-xs text-legal-muted uppercase tracking-wider">Total Queries</span>
                </div>
                <p className="text-2xl font-bold text-legal-text">{queriesUsed + 12}</p>
                <p className="text-xs text-legal-muted mt-1">All time usage</p>
              </div>
            </div>

            {/* Query Progress */}
            {!isPro && (
              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-legal-text">Daily Query Limit</h3>
                  <span className="text-xs text-legal-muted">{queriesUsed}/{dailyLimit}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-legal-dark overflow-hidden mb-2">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all"
                    style={{ width: `${(queriesUsed / dailyLimit) * 100}%` }}
                  ></div>
                </div>
                {remaining === 0 && (
                  <div className="flex items-center gap-2 text-xs text-amber-400 mt-2">
                    <AlertCircle size={12} />
                    You've reached your daily limit. Upgrade to Pro for unlimited queries.
                  </div>
                )}
              </div>
            )}

            {/* Recent Queries */}
            <div className="glass-card rounded-xl overflow-hidden">
              <div className="p-5 border-b border-legal-border flex items-center justify-between">
                <h3 className="text-sm font-semibold text-legal-text">Recent Queries</h3>
                <Link to="/chat" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors">
                  View All
                  <ArrowRight size={12} />
                </Link>
              </div>
              <div className="divide-y divide-legal-border">
                {recentQueries.map(query => (
                  <div key={query.id} className="p-4 hover:bg-legal-dark/50 transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm text-legal-text truncate mb-1">{query.question}</p>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-400 text-[10px] font-medium">
                            {query.domain}
                          </span>
                          <span className="text-[10px] text-legal-muted">{query.time}</span>
                        </div>
                      </div>
                      <MessageSquare size={16} className="text-legal-muted flex-shrink-0 mt-0.5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
