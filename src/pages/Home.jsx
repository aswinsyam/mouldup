import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Flame,
  Award,
  Dumbbell,
  Apple,
  Clock,
  CheckCircle2,
  Users,
  Compass,
  FileText,
  Star,
  Activity,
  Bot
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { PlanCard } from '../components/coaching/PlanCard';
import { EnrollmentModal } from '../components/coaching/EnrollmentModal';
import { TransformationCard } from '../components/transformations/TransformationCard';
import { EbookCard } from '../components/ebooks/EbookCard';
import { BMICalculatorWidget } from '../components/bmi/BMICalculatorWidget';
import { FAQAssistant } from '../components/faq/FAQAssistant';
import { coachingPlans } from '../data/coachingPlans';
import { transformationsData } from '../data/transformations';
import { ebooksData } from '../data/ebooks';
import { coachProfile } from '../data/coach';

export const Home = () => {
  const [selectedPlanForEnroll, setSelectedPlanForEnroll] = useState(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);

  const handleSelectPlan = (plan) => {
    setSelectedPlanForEnroll(plan);
    setEnrollModalOpen(true);
  };

  return (
    <div className="w-full bg-[#050505] overflow-hidden">
      {/* ========================================================
          HERO BANNER: FIT-TO-SCREEN RESPONSIVE MOULD UP BRANDING
      ======================================================== */}
      <section className="relative w-full min-h-[calc(100vh-80px)] flex flex-col justify-center items-center overflow-hidden bg-[#050505] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 border-b border-white/[0.08]">
        {/* Atmospheric Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[1000px] h-[350px] lg:h-[450px] bg-[#E50924]/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-6xl w-full mx-auto relative z-10 flex flex-col items-center text-center my-auto">
          {/* Dominant Fit-To-Screen Official Logo Banner Artwork */}
          <div className="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl relative group mb-6 sm:mb-8">
            {/* Dramatic Backlight Radiance */}
            <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-r from-[#E50924]/25 via-[#E50924]/15 to-[#E50924]/25 blur-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#050505] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_50px_rgba(229,9,36,0.18)]">
              <img
                src="/mould-up-logo.jpg"
                alt="MOULD UP - Build Your Body. Shape Your Mind. Master Fitness & Biomechanics"
                className="w-full h-auto object-contain max-h-[46vh] sm:max-h-[52vh] lg:max-h-[56vh] mx-auto filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.98)] transform group-hover:scale-[1.01] transition-transform duration-700 ease-out"
              />
              {/* Seamless Vignette Feathering to organically blend JPEG edges */}
              <div className="absolute inset-x-0 bottom-0 h-10 sm:h-16 pointer-events-none bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent"></div>
              <div className="absolute inset-x-0 top-0 h-6 sm:h-10 pointer-events-none bg-gradient-to-b from-[#050505]/50 to-transparent"></div>
              <div className="absolute inset-y-0 left-0 w-6 sm:w-14 pointer-events-none bg-gradient-to-r from-[#050505]/70 to-transparent"></div>
              <div className="absolute inset-y-0 right-0 w-6 sm:w-14 pointer-events-none bg-gradient-to-l from-[#050505]/70 to-transparent"></div>
            </div>
          </div>

          <h1 className="sr-only">MOULD UP - Build Your Body. Shape Your Mind.</h1>

          {/* Official Core Brand Statement */}
          <p className="max-w-2xl text-sm sm:text-base lg:text-lg text-[#C5C7CA] font-inter leading-relaxed mb-6">
            Your transformation begins with the right guidance, the right mindset, and the commitment to become stronger every day. <span className="text-white font-semibold">Precision engineering for human potential.</span>
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8 w-full sm:w-auto">
            <Button
              to="/coaching"
              variant="primary"
              size="md"
              className="w-full sm:w-auto shadow-[0_0_25px_rgba(229,9,36,0.4)] hover:shadow-[0_0_35px_rgba(229,9,36,0.6)]"
              icon={ArrowRight}
            >
              Explore Coaching Plans
            </Button>
            <a
              href="https://wa.me/916282853207"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-barlow font-bold uppercase tracking-wider transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              <span>WhatsApp Coach (+91 6282 853 207)</span>
            </a>
            <Button
              to="/about"
              variant="secondary"
              size="md"
              className="w-full sm:w-auto bg-white/[0.04] border-white/10 hover:border-white/20 hover:bg-white/[0.08]"
              icon={Compass}
              iconPosition="left"
            >
              Discover MOULD UP
            </Button>
          </div>

          {/* High-Impact Glass Stat Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-4xl pt-6 border-t border-white/[0.08]">
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:border-[#E50924]/40 transition-all text-center">
              <span className="block text-xl sm:text-2xl lg:text-3xl font-barlow font-extrabold text-white tracking-tight">
                1,400+
              </span>
              <span className="text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] mt-0.5 block">
                Lives Transformed
              </span>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:border-[#E50924]/40 transition-all text-center">
              <span className="block text-xl sm:text-2xl lg:text-3xl font-barlow font-extrabold text-[#E50924] tracking-tight drop-shadow-[0_0_15px_rgba(229,9,36,0.35)]">
                98.4%
              </span>
              <span className="text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] mt-0.5 block">
                Adherence Rate
              </span>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:border-[#E50924]/40 transition-all text-center">
              <span className="block text-xl sm:text-2xl lg:text-3xl font-barlow font-extrabold text-white tracking-tight">
                5 TIERS
              </span>
              <span className="text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] mt-0.5 block">
                Engineered Plans
              </span>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:border-[#E50924]/40 transition-all text-center">
              <span className="block text-xl sm:text-2xl lg:text-3xl font-barlow font-extrabold text-white tracking-tight">
                100%
              </span>
              <span className="text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] mt-0.5 block">
                Customized Protocol
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 1: BRAND INTRODUCTION & METHODOLOGY
      ======================================================== */}
      <section id="about-section" className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  THE PHILOSOPHY
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase tracking-tight text-white mb-6">
                MORE THAN FITNESS.{' '}
                <span className="text-[#E50924]">IT'S A TRANSFORMATION.</span>
              </h2>
              <p className="text-base text-[#C5C7CA] leading-relaxed mb-6 font-inter">
                MOULD UP is built for people who want to improve their fitness with structure, guidance, and accountability. Whether your goal is fat loss, muscle gain, improved strength, or a complete body recomposition, we engineer plans around your physiology and your lifestyle.
              </p>
              <p className="text-sm text-[#A6A6A6] leading-relaxed mb-8">
                We reject generic internet templates and crash diets. Every recommendation is grounded in exercise biomechanics and progressive overload—giving you the blueprint to build a stronger body and shape a disciplined mind.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded bg-[#111111] border border-[#292929]">
                  <Dumbbell className="w-5 h-5 text-[#E50924] mb-2" />
                  <h4 className="text-base font-barlow font-bold uppercase text-white mb-1">
                    Biomechanical Precision
                  </h4>
                  <p className="text-xs text-[#A6A6A6]">
                    Optimized range of motion, scapular tracking, and safe joint mechanics.
                  </p>
                </div>
                <div className="p-4 rounded bg-[#111111] border border-[#292929]">
                  <Apple className="w-5 h-5 text-[#E50924] mb-2" />
                  <h4 className="text-base font-barlow font-bold uppercase text-white mb-1">
                    Dynamic Nutrition
                  </h4>
                  <p className="text-xs text-[#A6A6A6]">
                    Macronutrient balancing calibrated for real foods and sustainable satiety.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded overflow-hidden border border-[#292929] shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvq0P-hxIPiHxLNrZlp2lwS4IN4pMv-s6rkn0SIESmPeRhVRMl2UgZZ5jzvn9e3UrjuyIBZoA89Nj8VgpxNx7HIaYBgNHlJV-FlKOtn-HYAzNX7S1xk2tTxTn5HWKLRkubDh62PSoZvyYqST65IArIjJ-4WDdVQCYarqM7FTypMFVeyOIP1XLQqMlRsm0ZiTlDD-KvOQmZYM-NPakUGCnoKqQ81qRhsjVax7t91Z-qp7HuuAIZBB0"
                  alt="Training Atmosphere"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#E50924] block mb-1">
                    ELITE CULTURE
                  </span>
                  <p className="text-sm font-barlow font-bold text-white uppercase tracking-wide">
                    Disciplined execution beats fluctuating motivation every single time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: WHY CHOOSE MOULD UP (PRECISION ARCHITECTURE)
      ======================================================== */}
      <section id="why-us" className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="PRECISION ARCHITECTURE"
            title="WHY CHOOSE"
            titleHighlight="MOULD UP?"
            subtitle="Your goals deserve a personalized approach, not a one-size-fits-all plan. We combine sports science with daily operational execution."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded bg-[#171717] border border-[#292929] hover:border-[#E50924]/60 transition-all duration-300">
              <div className="w-10 h-10 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924] mb-4">
                <Dumbbell className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                Personalized Training
              </h3>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                Workouts designed around your anatomical levers, available gym equipment, injury history, and schedule. No wasted sets, only high-stimulus movements.
              </p>
            </div>

            <div className="p-6 rounded bg-[#171717] border border-[#292929] hover:border-[#E50924]/60 transition-all duration-300">
              <div className="w-10 h-10 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924] mb-4">
                <Apple className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                Structured Nutrition
              </h3>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                Enjoy Indian home-cooked meals, dining out, and travel without guilt. We customize macros and calories so you burn fat and build muscle sustainably.
              </p>
            </div>

            <div className="p-6 rounded bg-[#171717] border border-[#292929] hover:border-[#E50924]/60 transition-all duration-300">
              <div className="w-10 h-10 rounded bg-[#0B0B0B] border border-[#292929] flex items-center justify-center text-[#E50924] mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                Direct Accountability
              </h3>
              <p className="text-xs text-[#A6A6A6] leading-relaxed">
                Consistency is forged through constant support. Direct WhatsApp connection with your coach keeps you motivated and ensures immediate answers to questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: MEET YOUR COACH PREVIEW
      ======================================================== */}
      <section className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Coach Portrait */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] rounded overflow-hidden border border-[#292929] shadow-2xl">
                <img
                  src={coachProfile.avatar}
                  alt={coachProfile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-2.5 py-1 rounded bg-[#E50924] text-white text-[11px] font-barlow font-bold uppercase tracking-wider inline-block mb-2">
                    FOUNDER & HEAD COACH
                  </span>
                  <h3 className="text-2xl font-barlow font-bold text-white uppercase">
                    {coachProfile.name}
                  </h3>
                  <p className="text-xs text-[#C5C7CA]">{coachProfile.credentials}</p>
                </div>
              </div>
            </div>

            {/* Coach Details */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  DIRECT MENTORSHIP
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase tracking-tight text-white mb-4">
                LEADERSHIP BUILT ON DISCIPLINE.{' '}
                <span className="text-[#E50924]">ENGINEERED FOR EXCELLENCE.</span>
              </h2>

              <blockquote className="p-4 rounded bg-[#111111] border-l-2 border-[#E50924] text-sm text-[#C5C7CA] italic leading-relaxed mb-6 font-inter">
                "{coachProfile.quote}"
              </blockquote>

              <p className="text-sm text-[#A6A6A6] leading-relaxed mb-6">
                Arjun personally assesses your movement biomechanics, customizes every macronutrient gram, and reviews your weekly video submissions. No generic algorithms or junior coaches—you receive direct guidance from day one.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {coachProfile.stats.slice(0, 4).map((stat, idx) => (
                  <div key={idx} className="p-3.5 rounded bg-[#111111] border border-[#292929]">
                    <span className="block text-xl font-barlow font-bold text-white">
                      {stat.value}
                    </span>
                    <span className="text-[11px] font-barlow font-semibold uppercase text-[#A6A6A6]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button to="/coach" variant="primary" icon={ArrowRight}>
                  View Coach Profile & Credentials
                </Button>
                <a
                  href={coachProfile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-barlow font-bold uppercase tracking-wider transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                >
                  <span>WhatsApp Coach (+91 6282 853 207)</span>
                </a>
                <Button to="/coaching" variant="secondary">
                  Apply for Mentorship
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: TRANSFORMATION STORIES PREVIEW
      ======================================================== */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  VERIFIED PROOF
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase tracking-tight text-white">
                REAL PEOPLE.{' '}
                <span className="text-[#E50924]">REAL PROGRESS.</span>
              </h2>
            </div>
            <Button to="/transformations" variant="secondary" size="sm" icon={ArrowRight}>
              View All Transformation Stories
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transformationsData.slice(0, 3).map((item) => (
              <TransformationCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: COACHING PLANS PREVIEW
      ======================================================== */}
      <section id="coaching-plans" className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="TRANSFORMATION ROADMAPS"
            title="FIND YOUR"
            titleHighlight="FITNESS PLAN"
            subtitle="Choose your level of commitment and start building a stronger, leaner version of yourself with proven biomechanical systems."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {coachingPlans.slice(0, 3).map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {coachingPlans.slice(3, 5).map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>

          <div className="text-center">
            <Button to="/coaching" variant="secondary" icon={ArrowRight}>
              Compare All 5 Plans & Specifications
            </Button>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: E-BOOK STORE PREVIEW
      ======================================================== */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  DIGITAL KNOWLEDGE
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase tracking-tight text-white">
                E-BOOK STORE & <span className="text-[#E50924]">MASTERCLASSES</span>
              </h2>
            </div>
            <Button to="/ebooks" variant="secondary" size="sm" icon={ArrowRight}>
              View All E-Books
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ebooksData.slice(0, 3).map((ebook) => (
              <EbookCard key={ebook.id} ebook={ebook} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: FITNESS CONNECTIONS & BMI PREVIEW
      ======================================================== */}
      <section className="py-20 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Community Preview */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  THE MOULD UP ECOSYSTEM
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-barlow font-bold uppercase tracking-tight text-white mb-4">
                ATHLETE CONNECTIONS & <span className="text-[#E50924]">COMMUNITY</span>
              </h2>
              <p className="text-sm text-[#A6A6A6] leading-relaxed mb-6 font-inter">
                Gain verified access to our private community of serious trainees, competitive bodybuilders, and alumni. Share lifting PRs, receive form feedback, and stay surrounded by people committed to self-mastery.
              </p>

              <div className="p-4 rounded bg-[#111111] border border-[#292929] mb-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-[#E50924]/20 text-[#E50924]">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-sm font-barlow font-bold uppercase text-white">
                      Private Discord & WhatsApp Access
                    </h5>
                    <p className="text-xs text-[#A6A6A6]">
                      Direct communication channel for active coaching athletes.
                    </p>
                  </div>
                </div>
              </div>

              <Button to="/community" variant="primary" icon={ArrowRight}>
                Explore Athlete Directory
              </Button>
            </div>

            {/* Right Column: Live BMI Quick Test */}
            <div className="lg:col-span-7">
              <div className="mb-4">
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                  <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                    INSTANT DIAGNOSTIC
                  </span>
                </div>
                <h3 className="text-2xl font-barlow font-bold uppercase text-white">
                  BMI CALCULATOR
                </h3>
              </div>
              <BMICalculatorWidget compact={true} />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: PREDEFINED FAQ ASSISTANT PREVIEW
      ======================================================== */}
      <section className="py-20 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="INSTANT CLARITY"
            title="MOULD UP"
            titleHighlight="FAQ ASSISTANT"
            subtitle="Click any frequently asked question below to inspect coaching mechanics, plan suitability, or e-book purchases."
          />

          <div className="max-w-3xl mx-auto">
            <FAQAssistant />
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9: FINAL CALL TO ACTION
      ======================================================== */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-[#E50924]/15 via-transparent to-transparent pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <Flame className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              NO MORE EXCUSES
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            YOUR NEXT CHAPTER STARTS HERE.
          </h2>

          <p className="text-xl sm:text-2xl font-barlow font-bold tracking-widest text-[#E50924] uppercase mb-6">
            BUILD YOUR BODY. SHAPE YOUR MIND.
          </p>

          <p className="max-w-2xl mx-auto text-base text-[#A6A6A6] font-inter leading-relaxed mb-8">
            Stop restarting next Monday. Take command of your physical destiny today with customized biomechanical programming and total daily accountability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
              Explore Coaching Plans
            </Button>
            <Button to="/ebooks" variant="secondary" size="lg">
              Shop Digital Masterclasses
            </Button>
          </div>
        </div>
      </section>

      {/* Enrollment Application Modal */}
      <EnrollmentModal
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        selectedPlan={selectedPlanForEnroll}
      />
    </div>
  );
};
