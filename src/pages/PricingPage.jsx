import React from 'react';
import { useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { Check, X, Zap, Crown, ArrowRight, Shield, MessageSquare, FileText, Phone, Clock } from 'lucide-react';
import { PlanBadge } from '../components/PlanBadge';

const plans = [
  {
    name: 'Free',
    price: '৳0',
    period: '/month',
    description: 'Perfect for occasional legal questions',
    icon: Zap,
    color: 'legal-muted',
    bgColor: 'bg-legal-card',
    borderColor: 'border-legal-border',
    features: [
      { text: '5 queries per day', included: true },
      { text: 'Bangla & English support', included: true },
      { text: 'Basic legal Q&A with citations', included: true },
      { text: 'Legal pathway suggestions', included: false },
      { text: 'Lawyer & legal aid contacts', included: false },
      { text: 'PDF document upload & analysis', included: false },
      { text: 'Document summarizer', included: false },
      { text: 'Priority response speed', included: false },
    ]
  },
  {
    name: 'Pro',
    price: '৳299',
    period: '/month',
    description: 'Unlimited access for serious legal needs',
    icon: Crown,
    color: 'amber-400',
    bgColor: 'bg-gradient-to-b from-amber-500/10 to-legal-card',
    borderColor: 'border-amber-500/30',
    popular: true,
    features: [
      { text: 'Unlimited queries', included: true },
      { text: 'Bangla & English support', included: true },
      { text: 'Basic legal Q&A with citations', included: true },
      { text: 'Legal pathway suggestions', included: true },
      { text: 'Lawyer & legal aid contacts', included: true },
      { text: 'PDF document upload & analysis', included: true },
      { text: 'Document summarizer', included: true },
      { text: 'Priority response speed', included: true },
    ]
  }
];

export default function PricingPage() {
  const { isSignedIn, user } = useUser();
  const currentPlan = user?.publicMetadata?.plan || 'free';

  const handleSubscribe = () => {
    // In production, this would integrate with Paddle checkout
    alert('Paddle checkout would open here. Use sandbox mode for testing.');
  };

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
            <Shield size={14} />
            Simple, Transparent Pricing
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-legal-text mb-4">
            Choose Your <span className="gradient-text">Plan</span>
          </h1>
          <p className="text-legal-muted max-w-xl mx-auto">
            Start free and upgrade when you need more power. All plans include access to Bangladesh's legal database.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`relative rounded-2xl border ${plan.borderColor} ${plan.bgColor} p-8 transition-all hover:-translate-y-1`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-amber-500 text-white text-xs font-bold shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl ${plan.popular ? 'bg-amber-500/20' : 'bg-legal-dark'} flex items-center justify-center`}>
                  <plan.icon size={24} className={plan.popular ? 'text-amber-400' : 'text-legal-muted'} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-legal-text">{plan.name}</h3>
                  <PlanBadge plan={plan.name.toLowerCase()} />
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-legal-text">{plan.price}</span>
                  <span className="text-legal-muted">{plan.period}</span>
                </div>
                <p className="text-sm text-legal-muted mt-1">{plan.description}</p>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-emerald-400" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-legal-dark flex items-center justify-center flex-shrink-0">
                        <X size={12} className="text-legal-muted" />
                      </div>
                    )}
                    <span className={`text-sm ${feature.included ? 'text-legal-text' : 'text-legal-muted'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              {isSignedIn ? (
                currentPlan === plan.name.toLowerCase() ? (
                  <button 
                    disabled
                    className="w-full py-3 rounded-xl bg-legal-dark border border-legal-border text-legal-muted font-medium cursor-default"
                  >
                    Current Plan
                  </button>
                ) : plan.name === 'Pro' ? (
                  <button 
                    onClick={handleSubscribe}
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                  >
                    Upgrade to Pro
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button 
                    disabled
                    className="w-full py-3 rounded-xl bg-legal-dark border border-legal-border text-legal-muted font-medium cursor-default"
                  >
                    Downgrade Not Available
                  </button>
                )
              ) : (
                <Link 
                  to="/login"
                  className={`w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                    plan.popular 
                      ? 'btn-primary' 
                      : 'bg-legal-dark border border-legal-border text-legal-text hover:bg-legal-border'
                  }`}
                >
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Feature Icons */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { icon: MessageSquare, label: 'Unlimited Chat' },
            { icon: FileText, label: 'PDF Analysis' },
            { icon: Phone, label: 'Lawyer Contacts' },
            { icon: Clock, label: 'Priority Speed' },
          ].map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mx-auto mb-3">
                <item.icon size={22} className="text-primary-400" />
              </div>
              <p className="text-sm text-legal-muted">{item.label}</p>
            </div>
          ))}
        </div>

        {/* FAQ Note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-legal-muted">
            Questions? Contact us at{' '}
            <a href="mailto:support@bdlegalguide.ai" className="text-primary-400 hover:text-primary-300 transition-colors">
              support@bdlegalguide.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
