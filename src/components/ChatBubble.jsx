import React from 'react';
import { User, Bot, Scale, AlertTriangle, FileText, Phone, Globe, MapPin } from 'lucide-react';
import { SourceCard } from './SourceCard';
import { LegalAidCard } from './LegalAidCard';

export const ChatBubble = ({ message, isUser, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex gap-4 mb-6">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/20">
          <Bot size={18} className="text-white" />
        </div>
        <div className="glass-card p-4 max-w-[85%] sm:max-w-[75%]">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <p className="text-sm text-legal-muted">Analyzing Bangladesh legal database...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex gap-4 mb-6 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
        isUser 
          ? 'bg-legal-card border border-legal-border' 
          : 'bg-gradient-to-br from-primary-500 to-primary-700 shadow-primary-500/20'
      }`}>
        {isUser ? <User size={18} className="text-legal-text" /> : <Bot size={18} className="text-white" />}
      </div>

      <div className={`max-w-[85%] sm:max-w-[75%] space-y-3 ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Main Answer */}
        <div className={`p-4 rounded-2xl ${
          isUser 
            ? 'bg-primary-600 text-white rounded-tr-sm' 
            : 'glass-card rounded-tl-sm'
        }`}>
          <p className={`text-[15px] leading-relaxed ${isUser ? 'text-white' : 'text-legal-text'}`}>
            {message.text}
          </p>
        </div>

        {/* Citations */}
        {!isUser && message.citations && message.citations.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary-400 uppercase tracking-wider">
              <Scale size={12} />
              Legal Citations
            </div>
            {message.citations.map((citation, idx) => (
              <SourceCard key={idx} citation={citation} />
            ))}
          </div>
        )}

        {/* Legal Pathway */}
        {!isUser && message.pathway && (
          <div className="glass-card p-4 rounded-xl border-l-4 border-l-amber-500">
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={14} className="text-amber-400" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Legal Pathway</span>
            </div>
            <p className="text-sm text-legal-text leading-relaxed">{message.pathway}</p>
          </div>
        )}

        {/* Legal Aid */}
        {!isUser && message.legalAid && message.legalAid.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <Phone size={12} />
              Legal Aid & Contacts
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {message.legalAid.map((aid, idx) => (
                <LegalAidCard key={idx} aid={aid} />
              ))}
            </div>
          </div>
        )}

        {/* Red Flags */}
        {!isUser && message.redFlags && message.redFlags.length > 0 && (
          <div className="glass-card p-4 rounded-xl border-l-4 border-l-red-500 bg-red-500/5">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={14} className="text-red-400" />
              <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">Red Flags</span>
            </div>
            <ul className="space-y-1">
              {message.redFlags.map((flag, idx) => (
                <li key={idx} className="text-sm text-red-300 flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Summary */}
        {!isUser && message.summary && (
          <div className="glass-card p-4 rounded-xl border-l-4 border-l-blue-500">
            <div className="flex items-center gap-2 mb-2">
              <FileText size={14} className="text-blue-400" />
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Document Summary</span>
            </div>
            <p className="text-sm text-legal-text leading-relaxed">{message.summary}</p>
          </div>
        )}

        {/* Domain & Confidence */}
        {!isUser && message.domain && (
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-md bg-primary-500/10 text-primary-400 text-xs font-medium border border-primary-500/20">
              {message.domain.charAt(0).toUpperCase() + message.domain.slice(1)} Law
            </span>
            {message.confidence && (
              <span className="text-xs text-legal-muted">
                Confidence: {Math.round(message.confidence * 100)}%
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
