import React, { useState, useRef, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { 
  Send, Upload, MessageSquare, Plus, History, Trash2, 
  Settings, ChevronRight, Globe, Loader2, AlertCircle 
} from 'lucide-react';
import { ChatBubble } from '../components/ChatBubble';
import { UploadPanel } from '../components/UploadPanel';
import { useQueryLimit } from '../hooks/useQueryLimit';
import { getDummyResponse, dummyChatHistory } from '../data/dummyResponses';

export default function ChatPage() {
  const { user } = useUser();
  const userPlan = user?.publicMetadata?.plan || 'free';
  const isPro = userPlan === 'pro' || userPlan === 'Pro';

  const { queriesUsed, remaining, canQuery, incrementQuery, dailyLimit } = useQueryLimit(userPlan);

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      text: "Welcome to BD Legal Guide AI! 🇧🇩\n\nI can help you with Bangladesh legal questions in Bangla or English. Ask me about labour law, family law, criminal law, digital security, consumer rights, contracts, and more.\n\nEvery answer includes exact Act names and Section numbers with citations.",
      isUser: false,
      citations: [],
      legalAid: [],
      domain: 'general',
      confidence: 1.0
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatHistory, setChatHistory] = useState(dummyChatHistory);
  const [uploadResult, setUploadResult] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const detectLanguage = (text) => {
    // Simple detection: if text contains common Bengali characters
    const bengaliRegex = /[ঀ-৿]/;
    return bengaliRegex.test(text) ? 'bn' : 'en';
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    if (!canQuery && !isPro) {
      return;
    }

    const userMessage = input.trim();
    const detectedLang = detectLanguage(userMessage);
    setLanguage(detectedLang);

    // Add user message
    setMessages(prev => [...prev, {
      id: Date.now(),
      text: userMessage,
      isUser: true
    }]);

    setInput('');
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Get dummy response
    const response = getDummyResponse(userMessage, detectedLang);

    // Add AI response
    setMessages(prev => [...prev, {
      id: Date.now() + 1,
      text: response.answer,
      isUser: false,
      citations: response.citations,
      pathway: response.pathway,
      legalAid: response.legalAid,
      domain: response.domain,
      confidence: response.confidence,
      redFlags: response.redFlags,
      summary: response.summary
    }]);

    // Increment query count for free users
    if (!isPro) {
      incrementQuery();
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const startNewChat = () => {
    setMessages([
      {
        id: 'welcome',
        text: "Welcome to BD Legal Guide AI! 🇧🇩\n\nI can help you with Bangladesh legal questions in Bangla or English. Ask me about labour law, family law, criminal law, digital security, consumer rights, contracts, and more.\n\nEvery answer includes exact Act names and Section numbers with citations.",
        isUser: false,
        citations: [],
        legalAid: [],
        domain: 'general',
        confidence: 1.0
      }
    ]);
    setUploadResult(null);
  };

  const handleUploadComplete = (result) => {
    setUploadResult(result);
    setMessages(prev => [...prev, {
      id: Date.now(),
      text: `Document analyzed: ${result.summary}`,
      isUser: false,
      redFlags: result.redFlags,
      domain: 'document',
      confidence: 0.95
    }]);
  };

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden">
      {/* Left Sidebar - Chat History */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} flex-shrink-0 bg-legal-card border-r border-legal-border transition-all duration-300 overflow-hidden flex flex-col`}>
        <div className="p-4 border-b border-legal-border">
          <button 
            onClick={startNewChat}
            className="w-full btn-primary text-sm py-2.5 flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-legal-muted uppercase tracking-wider">
            <History size={12} />
            Recent Chats
          </div>
          {chatHistory.map(chat => (
            <button
              key={chat.id}
              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-legal-dark transition-all group"
            >
              <div className="flex items-start gap-2.5">
                <MessageSquare size={14} className="text-legal-muted mt-0.5 flex-shrink-0 group-hover:text-primary-400 transition-colors" />
                <div className="min-w-0">
                  <p className="text-sm text-legal-text truncate group-hover:text-primary-400 transition-colors">{chat.title}</p>
                  <p className="text-[10px] text-legal-muted">{new Date(chat.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-3 border-t border-legal-border">
          <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-legal-muted hover:text-legal-text hover:bg-legal-dark transition-all">
            <Settings size={14} />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toggle Sidebar Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute left-4 top-20 z-10 p-2 rounded-lg bg-legal-card border border-legal-border text-legal-muted hover:text-legal-text transition-all"
        >
          <ChevronRight size={16} className={`transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-2">
          {messages.map(message => (
            <ChatBubble key={message.id} message={message} isUser={message.isUser} />
          ))}
          {loading && <ChatBubble isLoading={true} />}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-legal-border bg-legal-dark/50 backdrop-blur-sm p-4">
          <div className="max-w-4xl mx-auto">
            {/* Query Limit Warning */}
            {!isPro && (
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-24 h-2 rounded-full bg-legal-card overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-primary-500 transition-all"
                        style={{ width: `${(queriesUsed / dailyLimit) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-legal-muted">
                      {queriesUsed}/{dailyLimit} queries used today
                    </span>
                  </div>
                </div>
                {remaining === 0 && (
                  <span className="text-xs text-amber-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    Limit reached — upgrade to Pro
                  </span>
                )}
              </div>
            )}

            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={language === 'bn' ? "আপনার আইনি প্রশ্ন লিখুন..." : "Ask your legal question..."}
                  rows={1}
                  className="input-field resize-none pr-12 py-3.5 max-h-32"
                  style={{ minHeight: '52px' }}
                  disabled={!canQuery && !isPro}
                />
                <div className="absolute right-3 bottom-3.5 text-legal-muted">
                  <Globe size={16} className={language === 'bn' ? 'text-primary-400' : ''} />
                </div>
              </div>

              <button
                onClick={handleSend}
                disabled={!input.trim() || loading || (!canQuery && !isPro)}
                className="p-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all shadow-lg shadow-primary-600/20 flex-shrink-0"
              >
                {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
              </button>
            </div>

            <p className="text-[10px] text-legal-muted mt-2 text-center">
              BD Legal Guide AI provides legal information, not legal advice. Consult a qualified lawyer for your specific case.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Upload (Pro only) */}
      <aside className="hidden xl:block w-80 flex-shrink-0 bg-legal-card border-l border-legal-border p-5 overflow-y-auto">
        <UploadPanel 
          isPro={isPro} 
          onUpload={handleUploadComplete}
        />

        {uploadResult && uploadResult.redFlags.length > 0 && (
          <div className="mt-6 glass-card p-4 rounded-xl border-l-4 border-l-red-500">
            <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-2">
              <AlertCircle size={14} />
              Document Red Flags
            </h4>
            <ul className="space-y-2">
              {uploadResult.redFlags.map((flag, idx) => (
                <li key={idx} className="text-xs text-red-300 flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">•</span>
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quick Tips */}
        <div className="mt-6">
          <h4 className="text-xs font-semibold text-legal-muted uppercase tracking-wider mb-3">Quick Tips</h4>
          <div className="space-y-2">
            {[
              "Ask in Bangla or English",
              "Include specific details (dates, names)",
              "Mention the Act name if known",
              "Upload contracts for document analysis (Pro)"
            ].map((tip, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-legal-muted">
                <span className="text-primary-400 mt-0.5">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
