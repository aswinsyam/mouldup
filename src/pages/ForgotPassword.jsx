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

  const handleSubmit = (event) => {
    event.preventDefault();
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
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-lg border border-[#292929] bg-[#111111] p-6 shadow-2xl sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E50924]/10 border border-[#E50924] text-[#E50924]">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-barlow font-bold uppercase tracking-wide text-white">
            Reset Password
          </h1>
          <p className="mt-1 font-inter text-xs text-[#A6A6A6]">
            Enter your registered email to receive access instructions
          </p>
        </div>

        <div className="mb-5 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[#C5C7CA]">
          <strong className="text-amber-300">Prototype demo:</strong> no email is sent and
          no reset token is generated. This flow is simulated in the browser.
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mb-2 text-xl font-barlow font-bold uppercase text-white">
              Request Received
            </h2>
            <p className="mb-6 font-inter text-xs leading-relaxed text-[#C5C7CA]">
              In a live deployment, instructions would be sent to{' '}
              <strong className="text-white">{email}</strong>. This prototype does not
              dispatch an email or token.
            </p>
            <Button to="/login" variant="primary" className="w-full">
              Back to Login
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-md border border-[#E50924]/40 bg-[#E50924]/10 p-3 text-xs text-[#E50924]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="email" className="form-label">
                Account Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A6A6]" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@domain.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'forgot-error' : undefined}
                  className={`form-input pl-10 pr-4 ${error ? 'border-[#E50924]' : ''}`}
                />
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? 'Transmitting Request...' : 'Send Recovery Instructions'}
            </Button>
          </form>
        )}

        <div className="mt-6 border-t border-[#292929] pt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 font-barlow text-xs font-bold uppercase tracking-wider text-[#C5C7CA] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
