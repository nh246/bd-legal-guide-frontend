import React from 'react';
import { Users, Crown, MessageSquare, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { stats, queriesOverTime, topTopics } from '../../data/dummyAdminData';
import { PlanBadge } from '../../components/PlanBadge';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const metricCards = [
  { 
    label: 'Total Users', 
    value: stats.totalUsers, 
    icon: Users, 
    change: '+12%', 
    up: true,
    color: 'blue'
  },
  { 
    label: 'Pro Users', 
    value: stats.proUsers, 
    icon: Crown, 
    change: '+8%', 
    up: true,
    color: 'amber'
  },
  { 
    label: 'Queries Today', 
    value: stats.queriesToday, 
    icon: MessageSquare, 
    change: '-5%', 
    up: false,
    color: 'emerald'
  },
  { 
    label: 'Monthly Revenue', 
    value: stats.monthlyRevenue, 
    icon: TrendingUp, 
    change: '+15%', 
    up: true,
    color: 'purple'
  },
];

const domainColors = {
  'Labour Law': '#3b82f6',
  'Family Law': '#ec4899',
  'Digital Security': '#f59e0b',
  'Criminal Law': '#ef4444',
  'Contract Law': '#10b981',
  'Consumer Rights': '#8b5cf6',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-lg border border-legal-border">
        <p className="text-xs text-legal-muted mb-1">{label}</p>
        <p className="text-sm font-semibold text-legal-text">
          {payload[0].value} queries
        </p>
      </div>
    );
  }
  return null;
};

export default function AdminOverview() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-legal-text mb-1">Admin Overview</h1>
        <p className="text-sm text-legal-muted">Platform analytics and key metrics</p>
      </div>

      {/* Metric Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((card, idx) => (
          <div key={idx} className="glass-card p-5 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                card.color === 'blue' ? 'bg-blue-500/10' :
                card.color === 'amber' ? 'bg-amber-500/10' :
                card.color === 'emerald' ? 'bg-emerald-500/10' :
                'bg-purple-500/10'
              }`}>
                <card.icon size={20} className={
                  card.color === 'blue' ? 'text-blue-400' :
                  card.color === 'amber' ? 'text-amber-400' :
                  card.color === 'emerald' ? 'text-emerald-400' :
                  'text-purple-400'
                } />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                card.up ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {card.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {card.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-legal-text">{card.value}</p>
            <p className="text-xs text-legal-muted mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Line Chart - Queries Over Time */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-sm font-semibold text-legal-text mb-6">Queries Per Day</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={queriesOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="queries" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: '#60a5fa' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart - Top Topics */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-sm font-semibold text-legal-text mb-6">Top Legal Topics</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topTopics} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis 
                  type="number" 
                  stroke="#94a3b8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  type="category" 
                  dataKey="domain" 
                  stroke="#94a3b8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  width={100}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                  {topTopics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={domainColors[entry.domain] || '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Plan Distribution */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-sm font-semibold text-legal-text mb-4">Plan Distribution</h3>
        <div className="flex items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-legal-muted">Free Users</span>
              <span className="text-sm font-medium text-legal-text">{stats.totalUsers - stats.proUsers}</span>
            </div>
            <div className="w-full h-3 rounded-full bg-legal-dark overflow-hidden mb-4">
              <div 
                className="h-full rounded-full bg-legal-border transition-all"
                style={{ width: `${((stats.totalUsers - stats.proUsers) / stats.totalUsers) * 100}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-legal-muted">Pro Users</span>
              <span className="text-sm font-medium text-legal-text">{stats.proUsers}</span>
            </div>
            <div className="w-full h-3 rounded-full bg-legal-dark overflow-hidden">
              <div 
                className="h-full rounded-full bg-amber-500 transition-all"
                style={{ width: `${(stats.proUsers / stats.totalUsers) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="hidden sm:flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <PlanBadge plan="free" />
              <span className="text-sm text-legal-muted">{Math.round(((stats.totalUsers - stats.proUsers) / stats.totalUsers) * 100)}%</span>
            </div>
            <div className="flex items-center gap-2">
              <PlanBadge plan="pro" />
              <span className="text-sm text-legal-muted">{Math.round((stats.proUsers / stats.totalUsers) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
