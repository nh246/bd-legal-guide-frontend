import React from 'react';
import { SignIn, SignUp } from '@clerk/clerk-react';
import { Link, useSearchParams } from 'react-router-dom';
import { Scale, ArrowLeft } from 'lucide-react';
import { clerkAppearance } from '../clerk';

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'signin';
  
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm text-legal-muted hover:text-legal-text transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30">
            <Scale size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-legal-text mb-1">
            {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-sm text-legal-muted">
            {mode === 'signup' 
              ? 'Join BD Legal Guide AI today' 
              : 'Sign in to access your legal assistant'}
          </p>
        </div>
        
        <div className="glass-card p-1 rounded-xl">
          {mode === 'signup' ? (
            <SignUp 
              appearance={clerkAppearance}
              routing="hash"
              afterSignUpUrl="/chat"
              signInUrl="/login?mode=signin"
            />
          ) : (
            <SignIn 
              appearance={clerkAppearance}
              routing="hash"
              afterSignInUrl="/chat"
              signUpUrl="/login?mode=signup"
            />
          )}
        </div>
        
        <p className="text-center text-xs text-legal-muted mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}