import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePhone } from '../utils/validation';
import { Button } from '../components/common/Button';
import { Mail, User, Phone, ArrowRight } from 'lucide-react';

export const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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
      newErrors.email = 'Please provide a valid email format.';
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

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      signup(formData.name, formData.email, formData.password);
      setLoading(false);
      navigate('/community');
    }, 800);
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-lg border border-[#292929] bg-[#111111] p-6 shadow-2xl sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E50924]/10 border border-[#E50924] text-[#E50924]">
            <User className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-barlow font-bold uppercase tracking-wide text-white">
            Athlete Registration
          </h1>
          <p className="mt-1 font-inter text-xs text-[#A6A6A6]">
            Create your account to unlock MOULD UP resources
          </p>
        </div>

        <div className="mb-5 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[#C5C7CA]">
          <strong className="text-amber-300">Prototype demo:</strong> creating an account
          creates a simulated visitor session for evaluation. It is not a payment or
          subscription.
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="form-label">
              Full Name *
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A6A6]" />
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Karan Singhania"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`form-input pl-10 pr-4 ${errors.name ? 'border-[#E50924]' : ''}`}
              />
            </div>
            {errors.name && (
              <p id="name-error" className="form-error">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="form-label">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A6A6]" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`form-input pl-10 pr-4 ${errors.email ? 'border-[#E50924]' : ''}`}
              />
            </div>
            {errors.email && (
              <p id="email-error" className="form-error">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="form-label">
              Mobile Phone (Optional)
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A6A6]" />
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={`form-input pl-10 pr-4 ${errors.phone ? 'border-[#E50924]' : ''}`}
              />
            </div>
            {errors.phone && (
              <p id="phone-error" className="form-error">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="password" className="form-label">
                Password *
              </label>
              <input
                id="password"
                type="password"
                name="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Min 6 chars"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className={`form-input px-3 ${errors.password ? 'border-[#E50924]' : ''}`}
              />
              {errors.password && (
                <p id="password-error" className="form-error">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="form-label">
                Confirm *
              </label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
                className={`form-input px-3 ${errors.confirmPassword ? 'border-[#E50924]' : ''}`}
              />
              {errors.confirmPassword && (
                <p id="confirm-password-error" className="form-error">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* Terms checkbox */}
          <div>
            <label htmlFor="acceptTerms" className="flex cursor-pointer items-start gap-2.5 text-xs text-[#A6A6A6] mt-2">
              <input
                id="acceptTerms"
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                aria-invalid={Boolean(errors.acceptTerms)}
                aria-describedby={errors.acceptTerms ? 'terms-error' : undefined}
                className="mt-0.5 rounded border-[#292929] bg-[#0B0B0B] text-[#E50924] focus:ring-0"
              />
              <span>
                I agree to the{' '}
                <Link to="/contact" className="text-white underline">
                  Terms &amp; Conditions
                </Link>{' '}
                and understand that physical transformation requires adherence to health
                standards.
              </span>
            </label>
            {errors.acceptTerms && (
              <p id="terms-error" className="form-error">
                {errors.acceptTerms}
              </p>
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

        <div className="mt-6 border-t border-[#292929] pt-6 text-center text-xs text-[#A6A6A6]">
          <span>Already have an account? </span>
          <Link to="/login" className="font-bold uppercase text-[#E50924] hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
