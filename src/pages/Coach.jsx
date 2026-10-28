import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ShieldCheck,
  CheckCircle2,
  Video,
  MessageSquare,
  TrendingUp,
  Anchor,
  Clock,
  Dumbbell
} from 'lucide-react';
import { coachProfile } from '../data/coach';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export const Coach = () => {
  return (
    <div className="w-full bg-[#050505]">
      {/* Hero: Coach Profile */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Coach Portrait */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] rounded overflow-hidden border border-[#292929] shadow-2xl">
                <img
                  src={coachProfile.avatar}
                  alt={coachProfile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 rounded bg-[#E50924] text-white text-[11px] font-barlow font-bold uppercase tracking-wider inline-block mb-2 shadow">
                    FOUNDER & HEAD COACH
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-barlow font-extrabold text-white uppercase tracking-tight">
                    {coachProfile.name}
                  </h1>
                  <p className="text-xs text-[#C5C7CA] mt-1 font-inter">
                    {coachProfile.credentials}
                  </p>
                </div>
              </div>
            </div>

            {/* Coach Narrative */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  LEADERSHIP & BIOMECHANICS
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase tracking-tight text-white mb-6">
                DISCIPLINE FIRST.{' '}
                <span className="text-[#E50924]">SCIENCE ALWAYS.</span>
              </h2>

              <blockquote className="p-4 rounded bg-[#111111] border-l-2 border-[#E50924] text-sm sm:text-base text-[#E5E2E1] italic leading-relaxed mb-6 font-inter">
                "{coachProfile.quote}"
              </blockquote>

              <p className="text-sm text-[#A6A6A6] leading-relaxed mb-6 whitespace-pre-line font-inter">
                {coachProfile.bio}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {coachProfile.stats.map((stat, idx) => (
                  <div key={idx} className="p-3.5 rounded bg-[#111111] border border-[#292929] text-center">
                    <span className="block text-xl font-barlow font-extrabold text-white">
                      {stat.value}
                    </span>
                    <span className="text-[10px] font-barlow font-bold uppercase text-[#A6A6A6]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button to="/coaching" variant="primary" size="md" icon={ArrowRight}>
                  Train Directly with Arjun
                </Button>
                <a
                  href={coachProfile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-barlow font-bold uppercase tracking-wider transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Coach (+91 6282 853 207)</span>
                </a>
                <Button to="/transformations" variant="secondary" size="md">
                  View Client Results
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Grid */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="CORE COMPETENCIES"
            title="TRAINING"
            titleHighlight="SPECIALIZATIONS"
            subtitle="Engineered protocols targeting mechanical leverage, endocrine balance, and sustainable joint resilience."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coachProfile.specializations.map((spec, idx) => (
              <div
                key={idx}
                className="p-6 rounded bg-[#171717] border border-[#292929] hover:border-[#E50924]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924] mb-4">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                    {spec.title}
                  </h3>
                  <p className="text-xs text-[#A6A6A6] leading-relaxed font-inter">
                    {spec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Pillar Coaching Protocol */}
      <section className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="OPERATIONAL DISCIPLINE"
            title="THE 4-PILLAR"
            titleHighlight="COACHING PROTOCOL"
            subtitle="Coaching with Arjun Sivan is an immersive, daily feedback loop. No generalized monthly PDFs—every variable is calibrated."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coachProfile.methodology.map((m, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded bg-[#111111] border border-[#292929] relative overflow-hidden"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl font-barlow font-extrabold text-[#E50924] shrink-0">
                    {m.pillar}
                  </span>
                  <div>
                    <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                      {m.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A6A6A6] leading-relaxed font-inter">
                      {m.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Certifications & Credentials */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              badgeText="ACCREDITATION"
              title="VERIFIED"
              titleHighlight="CREDENTIALS"
              subtitle="All coaching is led by accredited sports science and conditioning specialists."
            />

            <div className="space-y-3 text-left">
              {coachProfile.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded bg-[#171717] border border-[#292929] flex items-center gap-3"
                >
                  <ShieldCheck className="w-5 h-5 text-[#E50924] shrink-0" />
                  <span className="text-sm font-barlow font-bold uppercase tracking-wide text-white">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Roster Banner */}
      <section className="py-20 bg-[#080808] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3 py-1 rounded bg-[#E50924]/20 border border-[#E50924] text-[#E50924] text-xs font-barlow font-bold uppercase tracking-widest inline-block mb-4">
            LIMITED ROSTER AVAILABILITY (25 ATHLETES MAX)
          </span>
          <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase text-white mb-4">
            TRAIN DIRECTLY WITH COACH ARJUN
          </h2>
          <p className="text-base text-[#A6A6A6] max-w-xl mx-auto mb-8 font-inter">
            Arjun personally conducts all initial biomechanical assessments, plan design, and daily WhatsApp check-ins (+91 6282 853 207). Reserve your slot today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
              Select Your Transformation Plan
            </Button>
            <a
              href={coachProfile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-barlow font-bold uppercase tracking-wider transition-colors shadow-[0_0_20px_rgba(16,185,129,0.35)]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Direct WhatsApp (+91 6282 853 207)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
