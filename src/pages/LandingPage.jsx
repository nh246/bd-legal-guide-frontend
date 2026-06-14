import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import { Scale, MessageSquare, BookOpen, Shield, FileText, Globe, ArrowRight, CheckCircle, Users, Zap, ChevronRight } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: "Bilingual Legal Q&A",
    description: "Ask legal questions in Bangla or English and get accurate answers from 1,484+ Bangladesh legal acts.",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: BookOpen,
    title: "Automated Citations",
    description: "Every answer includes exact Act name and Section number citations with legal excerpts.",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    icon: Shield,
    title: "Legal Pathway Analyst",
    description: "Get step-by-step guidance on the best legal options for your specific situation.",
    color: "from-amber-500 to-amber-600"
  },
  {
    icon: FileText,
    title: "Document Assistant",
    description: "Upload PDF contracts and notices. The AI answers questions about your specific documents.",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Users,
    title: "Legal Aid Directory",
    description: "Auto-detects your legal domain and shows relevant lawyer organizations with contacts.",
    color: "from-rose-500 to-rose-600"
  },
  {
    icon: Zap,
    title: "Document Summarizer",
    description: "Simplifies complex legal documents, flags red flags, and highlights critical deadlines.",
    color: "from-cyan-500 to-cyan-600"
  }
];

const stats = [
  { value: "1,484+", label: "Legal Acts" },
  { value: "35,633", label: "Sections Covered" },
  { value: "85%+", label: "Accuracy Score" },
  { value: "2", label: "Languages" }
];

const focusActs = [
  "Labour Act 2006",
  "Constitution of Bangladesh",
  "Penal Code 1860",
  "Contract Act 1872",
  "Evidence Act 1872",
  "Digital Security Act 2018",
  "Muslim Family Laws Ordinance 1961",
  "Consumer Rights Protection Act 2009"
];

export default function LandingPage() {
  const { isSignedIn } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-transparent"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8">
              <Globe size={14} />
              Bilingual • Bangladesh • AI-Powered
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-legal-text leading-tight mb-6">
              Your <span className="gradient-text">Legal Guide</span>
              <br />for Bangladesh
            </h1>

            <p className="text-lg sm:text-xl text-legal-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              A Hybrid RAG-powered bilingual legal assistant that answers your questions 
              with exact Act citations, legal pathways, and lawyer contacts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to={isSignedIn ? "/chat" : "/login"}
                className="btn-primary text-base px-8 py-4 flex items-center gap-2"
              >
                {isSignedIn ? 'Start Chatting' : 'Get Started Free'}
                <ArrowRight size={18} />
              </Link>
              <Link 
                to="/pricing"
                className="btn-secondary text-base px-8 py-4"
              >
                View Pricing
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="glass-card p-5 rounded-xl text-center">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-legal-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-t border-legal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-legal-text mb-4">6 Core Features</h2>
            <p className="text-legal-muted max-w-2xl mx-auto">
              Built on Hybrid RAG architecture with real Bangladesh legal acts dataset for maximum accuracy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="glass-card p-6 rounded-xl hover:border-primary-500/30 transition-all group hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-legal-text mb-2">{feature.title}</h3>
                <p className="text-sm text-legal-muted leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Laws Covered */}
      <section className="py-24 border-t border-legal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-legal-text mb-4">
                Laws Covered in <span className="gradient-text">MVP</span>
              </h2>
              <p className="text-legal-muted mb-8 leading-relaxed">
                The initial release covers 8 critical Bangladesh legal acts. 
                The full dataset contains 1,484 acts and 35,633 sections that will be integrated progressively.
              </p>

              <div className="space-y-3">
                {focusActs.map((act, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={14} className="text-primary-400" />
                    </div>
                    <span className="text-sm text-legal-text">{act}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Scale size={24} className="text-primary-400" />
                <h3 className="text-xl font-bold text-legal-text">Example Query</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-legal-dark rounded-lg p-4 border border-legal-border">
                  <p className="text-sm text-legal-muted mb-1">User asks:</p>
                  <p className="text-sm text-legal-text">"My employer fired me without notice. What are my rights?"</p>
                </div>

                <div className="flex justify-center">
                  <ChevronRight size={20} className="text-primary-400 rotate-90" />
                </div>

                <div className="bg-primary-500/5 rounded-lg p-4 border border-primary-500/20">
                  <p className="text-sm text-legal-muted mb-2">AI Response includes:</p>
                  <ul className="space-y-2 text-sm text-legal-text">
                    <li className="flex items-start gap-2">
                      <span className="text-primary-400 mt-0.5">•</span>
                      Exact answer from Labour Act 2006, Section 26
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-400 mt-0.5">•</span>
                      Step-by-step legal pathway (file at Labour Court within 30 days)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-400 mt-0.5">•</span>
                      Legal aid contacts: BLAST, Department of Labour
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-legal-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-legal-text mb-4">
            Ready to Know Your Rights?
          </h2>
          <p className="text-legal-muted mb-8 max-w-xl mx-auto">
            Start with 5 free queries per day. Upgrade to Pro for unlimited access, document analysis, and priority support.
          </p>
          <Link 
            to={isSignedIn ? "/chat" : "/login"}
            className="btn-primary text-base px-8 py-4 inline-flex items-center gap-2"
          >
            {isSignedIn ? 'Go to Chat' : 'Start Free Today'}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-legal-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Scale size={14} className="text-white" />
              </div>
              <span className="text-sm font-semibold text-legal-text">BD Legal Guide AI</span>
            </div>
            <p className="text-xs text-legal-muted">
              Daffodil Institute of IT • CSE Department • Session 2020-21
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
