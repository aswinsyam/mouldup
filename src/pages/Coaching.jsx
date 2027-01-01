import React, { useState } from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { PlanCard } from '../components/coaching/PlanCard';
import { PlanComparison } from '../components/coaching/PlanComparison';
import { EnrollmentModal } from '../components/coaching/EnrollmentModal';
import { StudentOfferSection } from '../components/student/StudentOfferSection';
import { coachingPlans } from '../data/coachingPlans';
import { ShieldCheck, HelpCircle, Zap, Award } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Coaching = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  return (
    <div className="w-full bg-[#050505]">
      {/* Header Hero */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <Zap className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              INDIVIDUALIZED DOSAGE & BIOMECHANICS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            CHOOSE YOUR <span className="text-[#E50924]">TRANSFORMATION PLAN</span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed mb-8">
            Personalized biomechanical fitness guidance engineered around your metabolic profile, work schedule, and physique goals. Select a tier below to begin your onboarding.
          </p>

          <div className="inline-flex items-center gap-3 p-3 rounded bg-[#111111] border border-[#292929] text-xs text-[#C5C7CA]">
            <ShieldCheck className="w-4 h-4 text-[#E50924]" />
            <span>All 5 tiers feature direct human mentorship by Head Coach Arjun Sivan.</span>
          </div>
        </div>
      </section>

      {/* Primary 3 Tiers (Two-Week, One-Month, Three-Month) */}
      <section className="py-16 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-1">
              FOUNDATIONAL & METABOLIC TIERS
            </span>
            <h2 className="text-3xl font-barlow font-bold uppercase text-white">
              STEP INTO THE PROTOCOL
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coachingPlans.slice(0, 3).map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onSelect={handleSelectPlan}
                selected={selectedPlan?.id === plan.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Long-Term Tiers (Six-Month Elite & One-Year Mastery) */}
      <section className="py-16 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-1">
              LONG-TERM COMMITMENT & COMPLETE METAMORPHOSIS
            </span>
            <h2 className="text-3xl font-barlow font-bold uppercase text-white">
              ELITE ATHLETE TIERS
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {coachingPlans.slice(3, 5).map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onSelect={handleSelectPlan}
                selected={selectedPlan?.id === plan.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Student Special Offer */}
      <StudentOfferSection />

      {/* Detailed Side-by-Side Comparison Table */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="SPECIFICATION BREAKDOWN"
            title="COMPREHENSIVE"
            titleHighlight="PLAN COMPARISON"
            subtitle="Side-by-side technical evaluation of deliverables, review frequencies, and direct coach bandwidth across all tiers."
          />

          <PlanComparison onSelectPlan={handleSelectPlan} />

          <p className="mt-4 max-w-3xl text-xs text-[#8E8E93] font-inter leading-relaxed">
            The student offer is optional and separate from plan pricing.{' '}
            <a
              href="#student-offer"
              className="font-barlow font-bold uppercase tracking-wider text-[#E50924] hover:underline"
            >
              View student offer details
            </a>
            .
          </p>
        </div>
      </section>

      {/* Guarantee & FAQs */}
      <section className="py-20 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded bg-[#111111] border border-[#292929] mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-8 h-8 text-[#E50924]" />
              <div>
                <h3 className="text-xl font-barlow font-bold uppercase text-white">
                  The MOULD UP Coach Protocol Guarantee
                </h3>
                <p className="text-xs text-[#A6A6A6]">Zero generic templates. Zero automated bots.</p>
              </div>
            </div>
            <p className="text-sm text-[#C5C7CA] font-inter leading-relaxed">
              Every training split, video movement critique, and nutrition update is conducted directly by human coaches with verified CSCS and sports nutrition credentials. If you commit 100% adherence to your protocol, your transformation is inevitable.
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-2">
              Have Questions Before Enrolling?
            </h3>
            <p className="text-sm text-[#A6A6A6] mb-6">
              Use our interactive FAQ Assistant or drop a note to our coaching team.
            </p>
            <div className="flex justify-center gap-4">
              <Button to="/faq" variant="secondary" icon={HelpCircle} iconPosition="left">
                Ask FAQ Assistant
              </Button>
              <Button to="/contact" variant="ghost">
                Contact Coach
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Enrollment Modal */}
      <EnrollmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlan={selectedPlan}
      />
    </div>
  );
};
