import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X, Shield, Dumbbell, Apple, HeartHandshake, Eye, Target, Compass } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export const About = () => {
  return (
    <div className="w-full bg-[#050505]">
      {/* Compact Internal Hero */}
      <section className="relative py-16 sm:py-24 bg-[#080808] border-b border-[#292929] overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E50924]/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              THE MOULD UP MANIFESTO
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            MORE THAN FITNESS.{' '}
            <span className="text-[#E50924]">IT'S A TRANSFORMATION.</span>
          </h1>

          <p className="font-barlow font-bold text-lg sm:text-xl uppercase tracking-widest text-[#C5C7CA] mb-6">
            BUILD YOUR BODY. SHAPE YOUR MIND.
          </p>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed">
            Founded on discipline, progressive biomechanical overload, and relentless physiological accountability. We don't sell generic fitness routines; we engineer structured, sustainable human transformations.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 rounded bg-[#111111] border border-[#292929] relative overflow-hidden group hover:border-[#E50924]/50 transition-colors">
              <div className="w-12 h-12 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924] mb-6">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-2">
                CORE PURPOSE
              </span>
              <h2 className="text-3xl font-barlow font-bold uppercase text-white mb-4">
                OUR MISSION
              </h2>
              <p className="text-sm text-[#C5C7CA] font-inter leading-relaxed">
                To eliminate confusion and mediocrity in personal fitness by arming clients with evidence-based biomechanical training, sustainable nutrition systems, and direct human mentorship that transforms both physique and mental resilience.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 rounded bg-[#111111] border border-[#292929] relative overflow-hidden group hover:border-[#E50924]/50 transition-colors">
              <div className="w-12 h-12 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924] mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-2">
                FUTURE STANDARD
              </span>
              <h2 className="text-3xl font-barlow font-bold uppercase text-white mb-4">
                OUR VISION
              </h2>
              <p className="text-sm text-[#C5C7CA] font-inter leading-relaxed">
                To build India's premier online physique and lifestyle transformation standard—where athletes, executives, and everyday lifters operate with elite training intent, pain-free joint mechanics, and lifelong nutritional autonomy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Core Tenets */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="THE ARCHITECTURE"
            title="THE 3 CORE TENETS OF"
            titleHighlight="MOULD UP"
            subtitle="Non-negotiable foundational pillars that transform casual gym-goers into high-output, disciplined athletes."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tenet 1 */}
            <div className="p-8 rounded bg-[#171717] border border-[#292929]">
              <span className="text-4xl font-barlow font-extrabold text-[#E50924] block mb-3">
                01
              </span>
              <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-3">
                Biomechanical Precision
              </h3>
              <p className="text-sm text-[#A6A6A6] font-inter leading-relaxed">
                We analyze human levers, resistance curves, and scapular kinematics. Exercise selection is matched to your specific anatomical structure to maximize muscle stimulation while safeguarding tendons and spine.
              </p>
            </div>

            {/* Tenet 2 */}
            <div className="p-8 rounded bg-[#171717] border border-[#292929]">
              <span className="text-4xl font-barlow font-extrabold text-[#E50924] block mb-3">
                02
              </span>
              <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-3">
                Nutritional Periodization
              </h3>
              <p className="text-sm text-[#A6A6A6] font-inter leading-relaxed">
                Crash diets ruin metabolism. We use systematic caloric deficit pacing, planned carbohydrate refeeds, and reverse dieting to burn stubborn fat without sacrificing strength or hormonal balance.
              </p>
            </div>

            {/* Tenet 3 */}
            <div className="p-8 rounded bg-[#171717] border border-[#292929]">
              <span className="text-4xl font-barlow font-extrabold text-[#E50924] block mb-3">
                03
              </span>
              <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-3">
                Uncompromising Accountability
              </h3>
              <p className="text-sm text-[#A6A6A6] font-inter leading-relaxed">
                Even the best routine fails without execution. Direct WhatsApp contact, weekly video movement audits, and weight logs ensure you never drift off course or lose momentum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Coaching Works (4 Stages) */}
      <section className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="METHODOLOGY"
            title="HOW ONLINE COACHING"
            titleHighlight="WORKS"
            subtitle="A closed-loop physiological engineering system built to guarantee measurable outcomes week over week."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded bg-[#111111] border border-[#292929]">
              <div className="w-8 h-8 rounded bg-[#E50924] text-white font-barlow font-bold flex items-center justify-center text-sm mb-4">
                1
              </div>
              <h4 className="text-lg font-barlow font-bold uppercase text-white mb-2">
                Intake & Biometrics
              </h4>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                Comprehensive assessment covering lifestyle schedule, dietary preferences, training history, previous injuries, and body composition baselines.
              </p>
            </div>

            <div className="p-6 rounded bg-[#111111] border border-[#292929]">
              <div className="w-8 h-8 rounded bg-[#E50924] text-white font-barlow font-bold flex items-center justify-center text-sm mb-4">
                2
              </div>
              <h4 className="text-lg font-barlow font-bold uppercase text-white mb-2">
                Custom Protocol Build
              </h4>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                Coach Arjun drafts your exact workout split, exercise video guides, customized grocery framework, and daily macronutrient targets.
              </p>
            </div>

            <div className="p-6 rounded bg-[#111111] border border-[#292929]">
              <div className="w-8 h-8 rounded bg-[#E50924] text-white font-barlow font-bold flex items-center justify-center text-sm mb-4">
                3
              </div>
              <h4 className="text-lg font-barlow font-bold uppercase text-white mb-2">
                Weekly Execution & Audits
              </h4>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                You submit lifting videos and weight averages. Your coach audits technique, provides corrective cues, and recalibrates calories based on real data.
              </p>
            </div>

            <div className="p-6 rounded bg-[#111111] border border-[#292929]">
              <div className="w-8 h-8 rounded bg-[#E50924] text-white font-barlow font-bold flex items-center justify-center text-sm mb-4">
                4
              </div>
              <h4 className="text-lg font-barlow font-bold uppercase text-white mb-2">
                Habit Consolidation
              </h4>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                Transitioning from active fat loss or muscle gain into permanent lifestyle maintenance, reverse dieting, and independent mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MOULD UP vs Traditional Training Benchmark */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="SYSTEM BENCHMARK"
            title="MOULD UP VS"
            titleHighlight="TRADITIONAL TRAINING"
            subtitle="Why serious trainees reject generic gym plans and choose our precision architecture."
          />

          <div className="overflow-x-auto rounded bg-[#171717] border border-[#292929]">
            <table className="w-full min-w-[650px] text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#292929] bg-[#0E0E0E]">
                  <th className="p-4 sm:p-5 font-barlow font-bold uppercase text-[#C5C7CA] w-1/3">
                    Coaching Pillars
                  </th>
                  <th className="p-4 sm:p-5 font-barlow font-bold uppercase text-[#E50924] bg-[#E50924]/10 w-1/3">
                    MOULD UP Platform
                  </th>
                  <th className="p-4 sm:p-5 font-barlow font-bold uppercase text-[#A6A6A6] w-1/3">
                    Commercial Gym / Generic PDFs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292929]/70 text-[#C5C7CA]">
                <tr>
                  <td className="p-4 font-semibold text-white">Workout Personalization</td>
                  <td className="p-4 text-white bg-[#E50924]/5 flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#E50924]" />
                    <span>Calibrated to skeletal leverage & equipment</span>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Copy-paste generic 5-day bro split</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Technique Form Audits</td>
                  <td className="p-4 text-white bg-[#E50924]/5 flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#E50924]" />
                    <span>Weekly video analysis & voice feedback</span>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Zero analysis or unqualified trainers</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Diet & Meal Planning</td>
                  <td className="p-4 text-white bg-[#E50924]/5 flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#E50924]" />
                    <span>Flexible macros, Indian foods & dining out</span>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Boiled chicken & rice starvation diet</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Support & Accountability</td>
                  <td className="p-4 text-white bg-[#E50924]/5 flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#E50924]" />
                    <span>Direct WhatsApp line with Lead Coach</span>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">No contact outside gym hours</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Scientific Longevity</td>
                  <td className="p-4 text-white bg-[#E50924]/5 flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#E50924]" />
                    <span>Reverse dieting, mobility & joint protection</span>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Rebound weight gain & recurring joint pain</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#080808] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase text-white mb-4">
            READY TO BUILD YOUR BODY?
          </h2>
          <p className="text-base text-[#A6A6A6] font-inter max-w-xl mx-auto mb-8">
            Stop leaving muscle architecture and fat loss to guesswork. Claim your personalized blueprint and start working directly under precision coaching.
          </p>
          <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
            Explore Coaching Plans
          </Button>
        </div>
      </section>
    </div>
  );
};
