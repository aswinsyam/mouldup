import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validation';
import { Button } from '../components/common/Button';
import { Lock, Mail, Eye, EyeOff, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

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
    if (!password) {
      setError('Password is required.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login(email, password);
      setLoading(false);
      navigate('/community');
    }, 800);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-[#050505]">
      <div className="w-full max-w-md p-8 rounded bg-[#111111] border border-[#292929] shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-[#E50924]/10 border border-[#E50924] flex items-center justify-center text-[#E50924] mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-barlow font-bold uppercase text-white tracking-wide">
            ATHLETE LOGIN
          </h1>
          <p className="text-xs text-[#A6A6A6] mt-1 font-inter">
            Access your transformation portal & athlete connections
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded bg-[#E50924]/10 border border-[#E50924]/40 text-xs text-[#E50924] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="athlete@mouldup.com"
                className="w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA]">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] text-[#A6A6A6] hover:text-[#E50924] transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A6A6A6] hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
              icon={ArrowRight}
            >
              {loading ? 'Authenticating...' : 'Sign In to Portal'}
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-[#292929] text-center text-xs text-[#A6A6A6]">
          <span>Don't have an athlete account? </span>
          <Link to="/signup" className="text-[#E50924] font-bold uppercase hover:underline">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
};
