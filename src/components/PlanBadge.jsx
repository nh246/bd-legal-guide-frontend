import React from 'react';
import { Crown, Zap } from 'lucide-react';

export const PlanBadge = ({ plan, size = 'md' }) => {
  const isPro = plan === 'pro' || plan === 'Pro';

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${sizeClasses[size]} ${
      isPro 
        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
        : 'bg-legal-border text-legal-muted border border-legal-border'
    }`}>
      {isPro ? <Crown size={size === 'sm' ? 12 : size === 'md' ? 14 : 16} /> : <Zap size={size === 'sm' ? 12 : size === 'md' ? 14 : 16} />}
      {isPro ? 'PRO' : 'FREE'}
    </span>
  );
};
