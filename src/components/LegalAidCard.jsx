import React from 'react';
import { Phone, Globe, ExternalLink } from 'lucide-react';

export const LegalAidCard = ({ aid }) => {
  return (
    <div className="glass-card p-3 rounded-lg hover:border-emerald-500/30 transition-all">
      <p className="text-sm font-medium text-legal-text mb-2">{aid.name}</p>
      <div className="space-y-1.5">
        {aid.phone && (
          <a 
            href={`tel:${aid.phone}`} 
            className="flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <Phone size={12} />
            {aid.phone}
          </a>
        )}
        {aid.website && (
          <a 
            href={`https://${aid.website}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary-400 hover:text-primary-300 transition-colors"
          >
            <Globe size={12} />
            {aid.website}
            <ExternalLink size={10} className="opacity-50" />
          </a>
        )}
      </div>
    </div>
  );
};
