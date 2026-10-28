import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePhone } from '../utils/validation';
import { Button } from '../components/common/Button';
import { Lock, Mail, User, Phone, Eye, EyeOff, AlertCircle, ArrowRight, CheckSquare, Square } from 'lucide-react';

export const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please provide a valid 10-digit mobile number.';
    }
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the terms & conditions.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      signup(formData.name, formData.email, formData.password);
      setLoading(false);
      navigate('/community');
    }, 800);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-[#050505]">
      <div className="w-full max-w-md p-8 rounded bg-[#111111] border border-[#292929] shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-[#E50924]/10 border border-[#E50924] flex items-center justify-center text-[#E50924] mx-auto mb-4">
            <User className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-barlow font-bold uppercase text-white tracking-wide">
            ATHLETE REGISTRATION
          </h1>
          <p className="text-xs text-[#A6A6A6] mt-1 font-inter">
            Create your account to unlock MOULD UP resources
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Karan Singhania"
                className={`w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                  errors.name ? 'border-[#E50924]' : 'border-[#292929]'
                }`}
              />
            </div>
            {errors.name && <p className="text-xs text-[#E50924] mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                  errors.email ? 'border-[#E50924]' : 'border-[#292929]'
                }`}
              />
            </div>
            {errors.email && <p className="text-xs text-[#E50924] mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
              Mobile Phone (Optional)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit number"
                className="w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
              />
            </div>
            {errors.phone && <p className="text-xs text-[#E50924] mt-1">{errors.phone}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 chars"
                  className={`w-full px-3 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                    errors.password ? 'border-[#E50924]' : 'border-[#292929]'
                  }`}
                />
              </div>
              {errors.password && <p className="text-xs text-[#E50924] mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Confirm *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  className={`w-full px-3 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                    errors.confirmPassword ? 'border-[#E50924]' : 'border-[#292929]'
                  }`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-[#E50924] mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          {/* Terms checkbox */}
          <div>
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#A6A6A6] mt-2">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                className="mt-0.5 rounded bg-[#0B0B0B] border-[#292929] text-[#E50924] focus:ring-0"
              />
              <span>
                I agree to the <Link to="/contact" className="text-white underline">Terms & Conditions</Link> and understand that physical transformation requires adherence to health standards.
              </span>
            </label>
            {errors.acceptTerms && (
              <p className="text-xs text-[#E50924] mt-1">{errors.acceptTerms}</p>
            )}
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
              icon={ArrowRight}
            >
              {loading ? 'Creating Account...' : 'Complete Registration'}
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-[#292929] text-center text-xs text-[#A6A6A6]">
          <span>Already have an account? </span>
          <Link to="/login" className="text-[#E50924] font-bold uppercase hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
