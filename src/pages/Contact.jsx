import React, { useState } from 'react';
import { Button } from '../components/common/Button';
import { PageHero } from '../components/common/PageHero';
import { validateEmail, validatePhone } from '../utils/validation';
import { Mail, MessageSquare, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Coaching Plan Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief message or question.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate inquiry dispatch
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="w-full bg-[#050505]">
      <PageHero
        eyebrow="Direct Line"
        title="Contact"
        highlight="MOULD UP"
        description="Have questions about our coaching methodology, plan suitability, or custom programming? Submit your inquiry directly to our coaching desk."
        icon={Mail}
      />

      {/* Main Form & Contact Info */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Context */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded bg-[#171717] border border-[#292929]">
                <h3 className="text-xl font-barlow font-bold uppercase text-white mb-3">
                  Coaching Desk Inquiries
                </h3>
                <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed mb-4">
                  We review every incoming inquiry with utmost attention. Whether you are an executive managing intense schedules or a beginner seeking guidance, we will direct you to the most appropriate tier.
                </p>
                <div className="space-y-3 pt-4 border-t border-[#292929] text-xs">
                  <div className="flex items-center gap-3 text-[#C5C7CA]">
                    <div className="w-8 h-8 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-white font-bold font-barlow uppercase">Response Window</span>
                      <span>Within 24 business hours</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[#C5C7CA]">
                    <div className="w-8 h-8 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924]">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-white font-bold font-barlow uppercase">Client Privacy</span>
                      <span>Zero spam. No unsolicited promotional calls.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded bg-[#0B1510] border border-emerald-500/30 text-xs text-[#C5C7CA] leading-relaxed">
                <span className="text-emerald-400 font-bold font-barlow uppercase text-sm block mb-1 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Direct WhatsApp Line
                </span>
                <p className="mb-3 text-[#A6A6A6]">
                  Need faster answers or custom plan guidance? Message Head Coach <strong className="text-white">Arjun Sivan</strong> directly on WhatsApp.
                </p>
                <a
                  href="https://wa.me/916282853207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-barlow font-bold uppercase tracking-wider text-xs transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>+91 6282 853 207</span>
                </a>
              </div>

              <div className="p-4 rounded bg-[#080808] border border-[#292929] text-xs text-[#A6A6A6] leading-relaxed">
                <span className="text-[#E50924] font-bold font-barlow uppercase block mb-1">
                  Immediate Questions?
                </span>
                <span>
                  Check out our instant <a href="/faq" className="text-white underline font-semibold">Predefined FAQ Assistant</a> to find instant answers to all 12 common onboarding questions.
                </span>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded bg-[#171717] border border-[#292929]">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[#E50924]/20 text-[#E50924] flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-2">
                      Transmission Received
                    </h3>
                    <p className="text-sm text-[#A6A6A6] max-w-md mx-auto mb-6 leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Your inquiry regarding <strong className="text-white">{formData.subject}</strong> has been logged into our coaching desk queue.
                    </p>
                    <div className="p-4 rounded bg-[#0B0B0B] border border-[#292929] text-left text-xs text-[#C5C7CA] mb-6">
                      <p>A coach will follow up with you at <strong className="text-white">{formData.email}</strong> shortly.</p>
                    </div>
                    <Button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          subject: 'Coaching Plan Inquiry',
                          message: '',
                        });
                      }}
                      variant="primary"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-barlow font-bold uppercase text-white mb-3">
                      Direct Inquiry Form
                    </h3>
                    <div className="mb-4 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[#C5C7CA]">
                      <strong className="text-amber-300">Prototype demo:</strong>{' '}
                      submissions are simulated in the browser and are not delivered to a
                      live inbox.
                    </div>

                    <div>
                      <label htmlFor="name" className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Vikram Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`w-full px-4 py-2.5 rounded-md bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                          errors.name ? 'border-[#E50924]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`w-full px-4 py-2.5 rounded-md bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                            errors.email ? 'border-[#E50924]' : 'border-[#292929]'
                          }`}
                        />
                        {errors.email && (
                          <p id="email-error" className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                          Phone Number (Optional)
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className={`w-full px-4 py-2.5 rounded-md bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                            errors.phone ? 'border-[#E50924]' : 'border-[#292929]'
                          }`}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        Inquiry Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
                      >
                        <option value="Coaching Plan Inquiry">Coaching Plan Selection Advice</option>
                        <option value="Two-Week Guidance Questions">Two-Week Guidance Plan Inquiry</option>
                        <option value="Six-Month Elite Coaching Questions">Six-Month Elite Transformation Inquiry</option>
                        <option value="E-Book Purchase Assistance">E-Book Masterclass Assistance</option>
                        <option value="General Question">General Fitness / Movement Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        Your Message *
                      </label>
<textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your fitness goal, schedule, or specific questions..."
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          className={`w-full px-4 py-2.5 rounded-md bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors ${
                            errors.message ? 'border-[#E50924]' : 'border-[#292929]'
                          }`}
                        />
                        {errors.message && (
                          <p id="message-error" className="text-xs text-[#E50924] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.message}</span>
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
                        {loading ? 'Transmitting Message...' : 'Submit Inquiry'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
