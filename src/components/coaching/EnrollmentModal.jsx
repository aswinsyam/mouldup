import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { formatINR } from '../../utils/currency';
import { validateEmail, validatePhone } from '../../utils/validation';
import { CheckCircle2, AlertCircle, ArrowRight, GraduationCap, MessageCircle } from 'lucide-react';
import { studentOfferWhatsAppUrl } from '../../data/studentOffer';

export const EnrollmentModal = ({ isOpen, onClose, selectedPlan }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    primaryGoal: 'Fat Loss',
    dietaryPreference: 'Non-Vegetarian',
    trainingExperience: '1-3 Years',
    currentWeight: '',
    medicalHistory: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!selectedPlan) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required for WhatsApp onboarding.';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate real submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title="Enrollment Application"
      subtitle={`Application for ${selectedPlan.name} • ${formatINR(selectedPlan.price)}`}
    >
      {submitted ? (
        <div className="text-center py-8 px-4">
          <div className="w-16 h-16 rounded-full bg-[#E50924]/20 text-[#E50924] flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-2xl font-barlow font-bold uppercase text-white mb-2">
            Application Received
          </h4>
          <p className="text-sm text-[#A6A6A6] max-w-md mx-auto mb-6 leading-relaxed">
            Thank you, <strong className="text-white">{formData.fullName}</strong>. Your onboarding application for the <strong className="text-white">{selectedPlan.name}</strong> ({formatINR(selectedPlan.price)}) has been submitted to Lead Coach Arjun Sivan.
          </p>
          <div className="p-4 rounded bg-[#0B0B0B] border border-[#292929] max-w-md mx-auto text-left text-xs text-[#C5C7CA] space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Selected Protocol:</span>
              <span className="text-white font-bold">{selectedPlan.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Investment:</span>
              <span className="text-white font-bold">{formatINR(selectedPlan.price)}</span>
            </div>
            <div className="flex justify-between">
              <span>Your WhatsApp:</span>
              <span className="text-white">{formData.phone}</span>
            </div>
            <div className="flex justify-between">
              <span>Coach Direct WhatsApp:</span>
              <a href="https://wa.me/916282853207" target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:underline">+91 6282 853 207</a>
            </div>
            <div className="flex justify-between">
              <span>Next Step:</span>
              <span className="text-[#E50924] font-semibold">Coach Review & Initial Intake Call</span>
            </div>
          </div>
          <p className="text-xs text-[#A6A6A6] italic mb-6">
            Note: Payment and schedule authorization will be finalized following your diagnostic intake review. This prototype application is not sent to a live backend.
          </p>
          <Button onClick={handleReset} variant="primary">
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Plan Summary Banner */}
          <div className="p-4 rounded bg-[#171717] border border-[#292929] flex items-center justify-between">
            <div>
              <span className="text-xs font-barlow font-bold uppercase text-[#E50924]">
                Selected Coaching Tier
              </span>
              <h5 className="text-lg font-barlow font-bold text-white uppercase">
                {selectedPlan.name}
              </h5>
              <span className="text-xs text-[#A6A6A6]">{selectedPlan.duration} Commitment</span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-barlow font-extrabold text-white">
                {formatINR(selectedPlan.price)}
              </span>
              <span className="block text-[11px] text-[#A6A6A6]">No hidden charges</span>
            </div>
          </div>

          {/* Optional Student Offer Promotion */}
          <div className="rounded-md border border-[#E50924]/30 bg-[#0B0B0B] p-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-start gap-2.5 min-w-0 flex-1">
              <GraduationCap className="w-4 h-4 text-[#E50924] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#E50924]">
                  Student Offer Available
                </p>
                <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed mt-0.5">
                  Ask the coaching team about eligibility. This is optional and does
                  not change your selected plan or application.
                </p>
              </div>
            </div>
            <Button
              href={studentOfferWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline-red"
              size="sm"
              icon={MessageCircle}
              className="shrink-0"
            >
              Ask on WhatsApp
            </Button>
          </div>

          <p className="rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-[#C5C7CA]">
            <strong className="text-amber-300">Prototype demo:</strong> this application
            is simulated in the browser and is not sent to a live backend.
          </p>

          {/* Full Name */}
          <div>
            <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                errors.fullName ? 'border-[#E50924]' : 'border-[#292929]'
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                  errors.email ? 'border-[#E50924]' : 'border-[#292929]'
                }`}
              />
              {errors.email && (
                <p className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                WhatsApp Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                  errors.phone ? 'border-[#E50924]' : 'border-[#292929]'
                }`}
              />
              {errors.phone && (
                <p className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Goal & Dietary Preference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Primary Goal
              </label>
              <select
                name="primaryGoal"
                value={formData.primaryGoal}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
              >
                <option value="Fat Loss">Aggressive Fat Loss</option>
                <option value="Muscle Gain">Hypertrophy / Muscle Gain</option>
                <option value="Body Recomposition">Body Recomposition (Fat Loss + Muscle)</option>
                <option value="Strength">Strength & Powerlifting</option>
                <option value="Lifestyle">Health & Lifestyle Discipline</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Dietary Preference
              </label>
              <select
                name="dietaryPreference"
                value={formData.dietaryPreference}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
              >
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Eggitarian">Eggitarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Jain Vegetarian">Jain Vegetarian</option>
              </select>
            </div>
          </div>

          {/* Experience & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Training Experience
              </label>
              <select
                name="trainingExperience"
                value={formData.trainingExperience}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
              >
                <option value="Beginner (< 6 months)">Beginner (under 6 months)</option>
                <option value="1-3 Years">Intermediate (1-3 Years)</option>
                <option value="3+ Years">Advanced (3+ Years)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                Current Body Weight (approx kg)
              </label>
              <input
                type="text"
                name="currentWeight"
                value={formData.currentWeight}
                onChange={handleChange}
                placeholder="e.g. 78 kg"
                className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
              />
            </div>
          </div>

          {/* Health Considerations */}
          <div>
            <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
              Any Injuries or Medical Considerations? (Optional)
            </label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              rows={2}
              placeholder="e.g. Lower back stiffness, right shoulder impingement..."
              className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading} icon={ArrowRight}>
              {loading ? 'Submitting Application...' : 'Submit Enrollment Application'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
