import React from 'react';
import { ArrowRight, Check, Eye, Target } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageHero } from '../components/common/PageHero';

export const About = () => {
  return (
    <div className="w-full bg-[#050505]">
      <PageHero
        eyebrow="The MOULD UP Manifesto"
        title="More than fitness."
        highlight="It's a transformation."
        description="Founded on discipline, progressive biomechanical overload, and relentless physiological accountability. We don't sell generic fitness routines; we engineer structured, sustainable human transformations."
      >
        <p className="font-barlow text-base sm:text-lg font-bold uppercase tracking-[0.18em] text-[#C5C7CA]">
          Build your body. Shape your mind.
        </p>
      </PageHero>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="rounded-lg border border-[#292929] bg-[#111111] p-6 sm:p-8 transition-colors hover:border-[#E50924]/50">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-[#0B0B0B] border border-[#292929] text-[#E50924]">
                <Target className="h-6 w-6" />
              </div>
              <p className="mb-2 text-[11px] font-barlow font-bold uppercase tracking-[0.18em] text-[#E50924]">
                Core purpose
              </p>
              <h2 className="mb-4 text-2xl sm:text-3xl font-barlow font-bold uppercase text-white">
                Our Mission
              </h2>
              <p className="text-sm leading-relaxed text-[#C5C7CA] font-inter">
                To eliminate confusion and mediocrity in personal fitness by arming
                clients with evidence-based biomechanical training, sustainable nutrition
                systems, and direct human mentorship that transforms both physique and
                mental resilience.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-lg border border-[#292929] bg-[#111111] p-6 sm:p-8 transition-colors hover:border-[#E50924]/50">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-[#0B0B0B] border border-[#292929] text-[#E50924]">
                <Eye className="h-6 w-6" />
              </div>
              <p className="mb-2 text-[11px] font-barlow font-bold uppercase tracking-[0.18em] text-[#E50924]">
                Future standard
              </p>
              <h2 className="mb-4 text-2xl sm:text-3xl font-barlow font-bold uppercase text-white">
                Our Vision
              </h2>
              <p className="text-sm leading-relaxed text-[#C5C7CA] font-inter">
                To build India's premier online physique and lifestyle transformation
                standard—where athletes, executives, and everyday lifters operate with
                elite training intent, pain-free joint mechanics, and lifelong nutritional
                autonomy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Core Tenets */}
      <section className="py-16 sm:py-20 bg-[#111111] border-b border-[#292929]">
        <div className="page-shell">
          <SectionHeading
            badgeText="The Architecture"
            title="The 3 Core Tenets of"
            titleHighlight="MOULD UP"
            subtitle="Non-negotiable foundational pillars that transform casual gym-goers into high-output, disciplined athletes."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-lg border border-[#292929] bg-[#171717] p-6 sm:p-8">
              <span className="mb-3 block text-4xl font-barlow font-extrabold text-[#E50924]">
                01
              </span>
              <h3 className="mb-3 text-xl font-barlow font-bold uppercase text-white">
                Biomechanical Precision
              </h3>
              <p className="text-sm leading-relaxed text-[#A6A6A6] font-inter">
                We analyze human levers, resistance curves, and scapular kinematics.
                Exercise selection is matched to your specific anatomical structure to
                maximize muscle stimulation while safeguarding tendons and spine.
              </p>
            </div>

            <div className="rounded-lg border border-[#292929] bg-[#171717] p-6 sm:p-8">
              <span className="mb-3 block text-4xl font-barlow font-extrabold text-[#E50924]">
                02
              </span>
              <h3 className="mb-3 text-xl font-barlow font-bold uppercase text-white">
                Nutritional Periodization
              </h3>
              <p className="text-sm leading-relaxed text-[#A6A6A6] font-inter">
                Crash diets ruin metabolism. We use systematic caloric deficit pacing,
                planned carbohydrate refeeds, and reverse dieting to burn stubborn fat
                without sacrificing strength or hormonal balance.
              </p>
            </div>

            <div className="rounded-lg border border-[#292929] bg-[#171717] p-6 sm:p-8">
              <span className="mb-3 block text-4xl font-barlow font-extrabold text-[#E50924]">
                03
              </span>
              <h3 className="mb-3 text-xl font-barlow font-bold uppercase text-white">
                Uncompromising Accountability
              </h3>
              <p className="text-sm leading-relaxed text-[#A6A6A6] font-inter">
                Even the best routine fails without execution. Direct WhatsApp contact,
                weekly video movement audits, and weight logs ensure you never drift off
                course or lose momentum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Coaching Works (4 Stages) */}
      <section className="py-16 sm:py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="page-shell">
          <SectionHeading
            badgeText="Methodology"
            title="How Online Coaching"
            titleHighlight="Works"
            subtitle="A closed-loop physiological engineering system built to guarantee measurable outcomes week over week."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                title: 'Intake & Biometrics',
                text: 'Comprehensive assessment covering lifestyle schedule, dietary preferences, training history, previous injuries, and body composition baselines.'
              },
              {
                title: 'Custom Protocol Build',
                text: 'Coach Arjun drafts your exact workout split, exercise video guides, customized grocery framework, and daily macronutrient targets.'
              },
              {
                title: 'Weekly Execution & Audits',
                text: 'You submit lifting videos and weight averages. Your coach audits technique, provides corrective cues, and recalibrates calories based on real data.'
              },
              {
                title: 'Habit Consolidation',
                text: 'Transitioning from active fat loss or muscle gain into permanent lifestyle maintenance, reverse dieting, and independent mastery.'
              }
            ].map((step, index) => (
              <div key={step.title} className="rounded-lg border border-[#292929] bg-[#111111] p-5 sm:p-6">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-[#E50924] text-sm font-barlow font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-barlow font-bold uppercase text-white">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#A6A6A6] font-inter">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOULD UP vs Traditional Training Benchmark */}
      <section className="py-16 sm:py-20 bg-[#111111] border-b border-[#292929]">
        <div className="page-shell">
          <SectionHeading
            badgeText="System Benchmark"
            title="MOULD UP VS"
            titleHighlight="Traditional Training"
            subtitle="Why serious trainees reject generic gym plans and choose our precision architecture."
          />

          <div className="overflow-x-auto rounded-lg border border-[#292929] bg-[#171717]">
            <table className="w-full min-w-[650px] text-left border-collapse text-xs">
              <caption className="sr-only">
                Comparison of MOULD UP coaching pillars with generic commercial gym offerings
              </caption>
              <thead>
                <tr className="border-b border-[#292929] bg-[#0E0E0E]">
                  <th scope="col" className="p-4 text-left font-barlow text-xs font-bold uppercase tracking-wider text-[#C5C7CA] sm:p-5">
                    Coaching Pillars
                  </th>
                  <th scope="col" className="bg-[#E50924]/10 p-4 text-left font-barlow text-xs font-bold uppercase tracking-wider text-[#E50924] sm:p-5">
                    MOULD UP Platform
                  </th>
                  <th scope="col" className="p-4 text-left font-barlow text-xs font-bold uppercase tracking-wider text-[#A6A6A6] sm:p-5">
                    Commercial Gym / Generic PDFs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292929]/70 text-[#C5C7CA]">
                <tr>
                  <td className="p-4 font-semibold text-white">Training Split</td>
                  <td className="bg-[#E50924]/5 p-4 text-white">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#E50924]" />
                      <span>Calibrated to skeletal leverage &amp; equipment</span>
                    </div>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Copy-paste generic 5-day bro split</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Technique Form Audits</td>
                  <td className="bg-[#E50924]/5 p-4 text-white">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#E50924]" />
                      <span>Weekly video analysis &amp; voice feedback</span>
                    </div>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Zero analysis or unqualified trainers</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Diet &amp; Meal Planning</td>
                  <td className="bg-[#E50924]/5 p-4 text-white">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#E50924]" />
                      <span>Flexible macros, Indian foods &amp; dining out</span>
                    </div>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Boiled chicken &amp; rice starvation diet</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Support &amp; Accountability</td>
                  <td className="bg-[#E50924]/5 p-4 text-white">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#E50924]" />
                      <span>Direct WhatsApp line with Lead Coach</span>
                    </div>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">No contact outside gym hours</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Scientific Longevity</td>
                  <td className="bg-[#E50924]/5 p-4 text-white">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#E50924]" />
                      <span>Reverse dieting, mobility &amp; joint protection</span>
                    </div>
                  </td>
                  <td className="p-4 text-[#A6A6A6]">Rebound weight gain &amp; recurring joint pain</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#080808] py-16 text-center sm:py-20">
        <div className="page-shell max-w-4xl">
          <h2 className="mb-4 text-3xl sm:text-5xl font-barlow font-bold uppercase text-white">
            Ready to build your body?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-[#A6A6A6] font-inter">
            Stop leaving muscle architecture and fat loss to guesswork. Claim your
            personalized blueprint and start working directly under precision coaching.
          </p>
          <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
            Explore Coaching Plans
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
