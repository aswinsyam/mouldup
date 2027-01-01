import React from 'react';
import { ArrowRight, ShieldCheck, MessageSquare, Dumbbell } from 'lucide-react';
import { coachProfile } from '../data/coach';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export const Coach = () => {
  return (
    <div className="w-full bg-[#050505]">
      {/* Hero: Coach Profile */}
      <section className="relative border-b border-[#292929] bg-[#080808] py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="absolute top-1/4 right-1/3 h-[300px] w-[500px] rounded-full bg-[#E50924]/10 blur-[140px] pointer-events-none"
        />

        <div className="page-shell relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Coach Portrait */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-lg border border-[#292929] shadow-2xl">
                <div className="aspect-[3/4]">
                  <img
                    src={coachProfile.avatar}
                    alt={coachProfile.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="mb-2 inline-block rounded bg-[#E50924] px-3 py-1 text-[11px] font-barlow font-bold uppercase tracking-wider text-white shadow">
                    Founder & Head Coach
                  </span>
                  <h1 className="text-3xl font-barlow font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                    {coachProfile.name}
                  </h1>
                  <p className="mt-1 font-inter text-xs text-[#C5C7CA]">
                    {coachProfile.credentials}
                  </p>
                </div>
              </div>
            </div>

            {/* Coach Narrative */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E50924]" />
                <p className="text-[11px] font-barlow font-bold uppercase tracking-[0.18em] text-[#E50924]">
                  Leadership & Biomechanics
                </p>
              </div>
              <h2 className="mb-6 text-3xl font-barlow font-bold uppercase tracking-tight text-white sm:text-5xl">
                Discipline first. <span className="text-[#E50924]">Science always.</span>
              </h2>

              <blockquote className="mb-6 rounded-lg border-l-2 border-[#E50924] bg-[#111111] p-4 text-sm italic leading-relaxed text-[#E5E2E1] font-inter">
                "{coachProfile.quote}"
              </blockquote>

              <p className="mb-6 whitespace-pre-line font-inter text-sm leading-relaxed text-[#A6A6A6]">
                {coachProfile.bio}
              </p>

              <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {coachProfile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-[#292929] bg-[#111111] p-3.5 text-center"
                  >
                    <span className="block text-xl font-barlow font-extrabold text-white">
                      {stat.value}
                    </span>
                    <span className="text-[10px] font-barlow font-bold uppercase leading-snug text-[#A6A6A6]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button to="/coaching" variant="primary" icon={ArrowRight}>
                  Train Directly with Arjun
                </Button>
                <a
                  href={coachProfile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-2.5 text-xs font-barlow font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Coach (+91 6282 853 207)</span>
                </a>
                <Button to="/transformations" variant="secondary">
                  View Client Results
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Grid */}
      <section className="border-b border-[#292929] bg-[#111111] py-16 sm:py-20">
        <div className="page-shell">
          <SectionHeading
            badgeText="Core Competencies"
            title="Training"
            titleHighlight="Specializations"
            subtitle="Engineered protocols targeting mechanical leverage, endocrine balance, and sustainable joint resilience."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {coachProfile.specializations.map((spec) => (
              <div
                key={spec.title}
                className="flex flex-col justify-between rounded-lg border border-[#292929] bg-[#171717] p-6 transition-colors hover:border-[#E50924]/60"
              >
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-[#292929] bg-[#0B0B0B] text-[#E50924]">
                    <Dumbbell className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-xl font-barlow font-bold uppercase text-white">
                    {spec.title}
                  </h3>
                  <p className="font-inter text-xs leading-relaxed text-[#A6A6A6]">
                    {spec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Pillar Coaching Protocol */}
      <section className="border-b border-[#292929] bg-[#0B0B0B] py-16 sm:py-20">
        <div className="page-shell">
          <SectionHeading
            badgeText="Operational Discipline"
            title="The 4-Pillar"
            titleHighlight="Coaching Protocol"
            subtitle="Coaching with Arjun Sivan is an immersive, daily feedback loop. No generalized monthly PDFs—every variable is calibrated."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {coachProfile.methodology.map((pillar) => (
              <div
                key={pillar.pillar}
                className="relative overflow-hidden rounded-lg border border-[#292929] bg-[#111111] p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-3xl font-barlow font-extrabold text-[#E50924]">
                    {pillar.pillar}
                  </span>
                  <div>
                    <h3 className="mb-2 text-xl font-barlow font-bold uppercase text-white">
                      {pillar.title}
                    </h3>
                    <p className="font-inter text-xs leading-relaxed text-[#A6A6A6] sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Certifications & Credentials */}
      <section className="border-b border-[#292929] bg-[#111111] py-16 sm:py-20">
        <div className="page-shell">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              badgeText="Accreditation"
              title="Verified"
              titleHighlight="Credentials"
              subtitle="All coaching is led by accredited sports science and conditioning specialists."
            />

            <div className="space-y-3 text-left">
              {coachProfile.certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-3 rounded-lg border border-[#292929] bg-[#171717] p-4"
                >
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#E50924]" />
                  <span className="font-barlow text-sm font-bold uppercase tracking-wide text-white">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Roster Banner */}
      <section className="bg-[#080808] py-16 text-center sm:py-20">
        <div className="page-shell max-w-4xl">
          <span className="mb-4 inline-block rounded-full border border-[#E50924] bg-[#E50924]/20 px-3 py-1 text-[11px] font-barlow font-bold uppercase tracking-[0.16em] text-[#E50924]">
            Limited roster availability (25 athletes max)
          </span>
          <h2 className="mb-4 text-3xl font-barlow font-bold uppercase text-white sm:text-5xl">
            Train directly with Coach Arjun
          </h2>
          <p className="mx-auto mb-8 max-w-xl font-inter text-base leading-relaxed text-[#A6A6A6]">
            Arjun personally conducts all initial biomechanical assessments, plan design,
            and daily WhatsApp check-ins (+91 6282 853 207). Reserve your slot today.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
              Select Your Transformation Plan
            </Button>
            <a
              href={coachProfile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-6 py-3.5 text-xs font-barlow font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Direct WhatsApp (+91 6282 853 207)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Coach;
