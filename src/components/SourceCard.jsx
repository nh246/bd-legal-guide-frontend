import React from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';

export const SourceCard = ({ citation }) => {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div 
      onClick={() => setExpanded(!expanded)}
      className="glass-card p-3 rounded-lg cursor-pointer hover:border-primary-500/30 transition-all group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 flex-1 min-w-0">
          <div className="w-7 h-7 rounded-md bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <BookOpen size={14} className="text-primary-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-legal-text truncate">{citation.act}</p>
            <p className="text-xs text-primary-400 font-medium">{citation.section}</p>
          </div>
        </div>
        <ChevronRight 
          size={16} 
          className={`text-legal-muted flex-shrink-0 mt-1 transition-transform ${expanded ? 'rotate-90' : ''}`} 
        />
      </div>

      {expanded && citation.excerpt && (
        <div className="mt-2.5 pt-2.5 border-t border-legal-border animate-fade-in">
          <p className="text-xs text-legal-muted leading-relaxed italic">
            "{citation.excerpt}"
          </p>
        </div>
      )}
    </div>
  );
};
