import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { validateEmail } from '../utils/validation';
import { Button } from '../components/common/Button';
import { KeyRound, Mail, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email address is required.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please provide a valid email format.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-[#050505]">
      <div className="w-full max-w-md p-8 rounded bg-[#111111] border border-[#292929] shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-[#E50924]/10 border border-[#E50924] flex items-center justify-center text-[#E50924] mx-auto mb-4">
            <KeyRound className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-barlow font-bold uppercase text-white tracking-wide">
            RESET PASSWORD
          </h1>
          <p className="text-xs text-[#A6A6A6] mt-1 font-inter">
            Enter your registered email to receive access instructions
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
              Instructions Dispatched
            </h3>
            <p className="text-xs text-[#C5C7CA] font-inter leading-relaxed mb-6">
              If an athlete account is associated with <strong className="text-white">{email}</strong>, a secure reset token has been dispatched. Please check your inbox and spam folder.
            </p>
            <Button to="/login" variant="primary" className="w-full">
              Back to Login
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded bg-[#E50924]/10 border border-[#E50924]/40 text-xs text-[#E50924] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Account Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Transmitting Request...' : 'Send Recovery Instructions'}
            </Button>
          </form>
        )}

        <div className="mt-6 pt-6 border-t border-[#292929] text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase text-[#C5C7CA] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
