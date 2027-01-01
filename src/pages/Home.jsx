import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  Dumbbell,
  Apple,
  Clock,
  Users,
  BarChart2,
  Brain,
  Play,
  Trophy,
  Target,
  Heart,
  ChevronDown,
  X
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { PlanCard } from '../components/coaching/PlanCard';
import { EnrollmentModal } from '../components/coaching/EnrollmentModal';
import { TransformationCard } from '../components/transformations/TransformationCard';
import { EbookCard } from '../components/ebooks/EbookCard';
import { BMICalculatorWidget } from '../components/bmi/BMICalculatorWidget';
import { FAQAssistant } from '../components/faq/FAQAssistant';
import { StudentOfferTeaser } from '../components/student/StudentOfferTeaser';
import { coachingPlans } from '../data/coachingPlans';
import { transformationsData } from '../data/transformations';
import { ebooksData } from '../data/ebooks';
import { coachProfile } from '../data/coach';

export const Home = () => {
  const [selectedPlanForEnroll, setSelectedPlanForEnroll] = useState(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const handleSelectPlan = (plan) => {
    setSelectedPlanForEnroll(plan);
    setEnrollModalOpen(true);
  };

  const handleScrollToNext = () => {
    const target = document.getElementById('about-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#050505] overflow-hidden">
      {/* ========================================================
          HERO BANNER: EXACT SIGNATURE MOULD UP LOOK
      ======================================================== */}
      <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#050505] pt-20 sm:pt-24 pb-4 sm:pb-6 border-b border-white/[0.08]">
        {/* Layer 1: Photorealistic Background Image with Athlete & Red Geometric Slashes */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-no-repeat bg-[center_right] lg:bg-right pointer-events-none translate-y-12 sm:translate-y-16 lg:translate-y-20"
          style={{ backgroundImage: "url('/mouldhero.png')" }}
        />

        {/* Layer 2: Seamless Dark Vignette Gradient across Left Column */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#050505] via-[#050505]/85 sm:via-[#050505]/60 to-transparent md:w-[62%] lg:w-[54%] pointer-events-none" />

        {/* Layer 3: Ambient Red Backlight Glow behind typography */}
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[450px] lg:w-[600px] h-[300px] lg:h-[400px] bg-[#ED0417]/10 rounded-full blur-[130px] pointer-events-none z-0" />

        {/* Main Content Area */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2 sm:py-4">
            {/* Left Column: Signature Typography, CTAs & Feature Chips */}
            <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left">
              {/* Eyebrow Tag: Red Dumbbell + WELCOME TO + Accent Line */}
              <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
                <Dumbbell className="w-4 h-4 text-[#ED0417]" />
                <span className="font-barlow font-bold uppercase tracking-[0.24em] text-xs sm:text-[13px] text-white/90">
                  WELCOME TO
                </span>
                <span className="h-[2px] w-16 sm:w-24 bg-gradient-to-r from-[#ED0417] via-[#ED0417]/70 to-transparent rounded-full ml-1" />
              </div>

              {/* Dominant Hero Headline */}
              <div className="mb-3 sm:mb-4">
                {/* Line 1: MOULD UP */}
                <div className="flex items-baseline gap-2 relative mb-1 sm:mb-1.5">
                  <h1 className="font-barlow font-black italic uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[84px] tracking-tight leading-[0.92]">
                    <span className="inline-block pr-2.5 sm:pr-3.5 text-transparent bg-clip-text bg-gradient-to-b from-white via-[#F0F0F0] to-[#B0B0B0] drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
                      MOULD
                    </span>{' '}
                    <span className="inline-block pr-2.5 sm:pr-3.5 text-transparent bg-clip-text bg-gradient-to-r from-[#FF1A35] via-[#ED0417] to-[#B3061A] drop-shadow-[0_0_25px_rgba(237,4,23,0.65)]">
                      UP
                    </span>
                  </h1>
                </div>

                {/* Line 2: BUILD YOUR BODY. */}
                <div className="font-barlow font-black italic uppercase text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-[#ECECEC] to-[#999999] leading-[0.98] drop-shadow-sm mb-1 sm:mb-1.5 pr-2">
                  BUILD YOUR BODY.
                </div>

                {/* Line 3: SHAPE YOUR MIND. */}
                <div className="font-barlow font-black italic uppercase text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight text-[#ED0417] drop-shadow-[0_0_25px_rgba(237,4,23,0.6)] leading-[0.98] pr-2">
                  SHAPE YOUR MIND.
                </div>
              </div>

              {/* Official Brand Statement */}
              <p className="max-w-xl text-sm sm:text-base text-[#C5C7CA] font-inter leading-relaxed mb-5 sm:mb-6">
                At <span className="font-bold text-white tracking-wide">MOULD UP</span>, we go beyond workouts. We help you build a stronger body, a sharper mindset, and a healthier, more disciplined lifestyle.
              </p>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-5 sm:mb-6">
                <Link
                  to="/coaching"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#ED0417] via-[#DE0822] to-[#B3061A] text-white text-xs sm:text-sm font-inter font-semibold shadow-[0_0_25px_rgba(237,4,23,0.5)] hover:shadow-[0_0_35px_rgba(237,4,23,0.75)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Explore Coaching Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-black/40 hover:bg-white/[0.08] text-white text-xs sm:text-sm font-inter font-medium border border-white/20 hover:border-white/40 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
                  </span>
                  <span>Watch Our Story</span>
                </button>
              </div>

              {/* 3 Feature Highlights in a Row (Matching Title Case Reference Design) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-1 max-w-lg w-full">
                {/* Feature 1: Personalized Coaching */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.3)]">
                    <Dumbbell className="w-4 h-4 text-[#ED0417]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white leading-tight font-inter">
                      Personalized
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#A6A6A6] leading-tight font-inter mt-0.5">
                      Coaching
                    </div>
                  </div>
                </div>

                {/* Feature 2: Measurable Progress */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.3)]">
                    <BarChart2 className="w-4 h-4 text-[#ED0417]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white leading-tight font-inter">
                      Measurable
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#A6A6A6] leading-tight font-inter mt-0.5">
                      Progress
                    </div>
                  </div>
                </div>

                {/* Feature 3: Mindset Development */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.3)]">
                    <Brain className="w-4 h-4 text-[#ED0417]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white leading-tight font-inter">
                      Mindset
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#A6A6A6] leading-tight font-inter mt-0.5">
                      Development
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Art Frame (Clean on desktop so the background artwork shines through) */}
            <div className="hidden lg:block lg:col-span-5 h-full min-h-[420px] pointer-events-none" />
          </div>
        </div>

        {/* Floating Glassmorphic Stats Strip */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 mt-3 sm:mt-4">
          <div className="py-2.5 px-3.5 sm:py-3 sm:px-6 rounded-xl sm:rounded-2xl bg-[#0B0B0B]/85 backdrop-blur-xl border border-[#ED0417]/25 shadow-[0_12px_30px_rgba(0,0,0,0.85),0_0_20px_rgba(237,4,23,0.1)]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-center">
              {/* Stat 1: 1,500+ Transformations */}
              <div className="flex items-center gap-2.5 sm:gap-3 px-1 sm:px-2">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#ED0417] shrink-0" strokeWidth={1.8} />
                <div>
                  <div className="font-barlow font-black text-xl sm:text-2xl text-white tracking-tight leading-none">
                    1,500+
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#8E8E93] font-medium tracking-wide mt-0.5">
                    Transformations
                  </div>
                </div>
              </div>

              {/* Stat 2: 10+ Years of Experience */}
              <div className="flex items-center gap-2.5 sm:gap-3 px-1 sm:px-2">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-[#ED0417] shrink-0" strokeWidth={1.8} />
                <div>
                  <div className="font-barlow font-black text-xl sm:text-2xl text-white tracking-tight leading-none">
                    10+
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#8E8E93] font-medium tracking-wide mt-0.5">
                    Years of Experience
                  </div>
                </div>
              </div>

              {/* Stat 3: 95% Client Success Rate */}
              <div className="flex items-center gap-2.5 sm:gap-3 px-1 sm:px-2">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-[#ED0417] shrink-0" strokeWidth={1.8} />
                <div>
                  <div className="font-barlow font-black text-xl sm:text-2xl text-white tracking-tight leading-none">
                    95%
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#8E8E93] font-medium tracking-wide mt-0.5">
                    Client Success Rate
                  </div>
                </div>
              </div>

              {/* Stat 4: 24/7 Coach Support */}
              <div className="flex items-center gap-2.5 sm:gap-3 px-1 sm:px-2">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#ED0417] shrink-0" strokeWidth={1.8} />
                <div>
                  <div className="font-barlow font-black text-xl sm:text-2xl text-white tracking-tight leading-none">
                    24/7
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#8E8E93] font-medium tracking-wide mt-0.5">
                    Coach Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator Chevron Button */}
        <div className="relative z-10 flex justify-center mt-2 sm:mt-2.5">
          <button
            type="button"
            onClick={handleScrollToNext}
            className="w-7 h-7 rounded-full bg-black/60 border border-white/20 hover:border-[#ED0417] flex items-center justify-center text-white/70 hover:text-[#ED0417] transition-all hover:scale-110 shadow-[0_0_15px_rgba(0,0,0,0.8)] cursor-pointer outline-none group"
            aria-label="Scroll to discover"
          >
            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </section>

      {/* Story Video / Documentary Modal */}
      {storyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-3xl rounded-2xl bg-[#0B0B0B] border border-white/15 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_40px_rgba(229,9,36,0.2)]">
            <button
              onClick={() => setStoryModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/[0.06] text-[#A6A6A6] hover:text-white hover:bg-white/[0.12] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#E50924] shadow-[0_0_8px_#E50924]" />
              <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                THE MOULD UP JOURNEY
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-barlow font-bold uppercase tracking-tight text-white mb-4">
              BUILD YOUR BODY. <span className="text-[#ED0417]">SHAPE YOUR MIND.</span>
            </h3>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/10 mb-6 group">
              <img
                src="/mouldhero.png"
                alt="MOULD UP Story"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-t from-black via-black/40 to-transparent">
                <div className="w-16 h-16 rounded-full bg-[#ED0417] text-white flex items-center justify-center shadow-[0_0_30px_rgba(237,4,23,0.6)] mb-3 group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-white ml-1" />
                </div>
                <h4 className="font-barlow font-bold text-xl uppercase tracking-wide text-white">
                  Coach Arjun & The MOULD UP Philosophy
                </h4>
                <p className="text-xs text-[#C5C7CA] max-w-md mt-1">
                  10+ years of biomechanical research, real physique transformations, and elite athlete development.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-white/[0.08]">
              <p className="text-xs text-[#8E8E93] leading-relaxed">
                Ready to take control of your training and nutrition?
              </p>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                  to="/coaching"
                  variant="primary"
                  size="sm"
                  onClick={() => setStoryModalOpen(false)}
                  icon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  Apply For Coaching
                </Button>
                <a
                  href="https://wa.me/916282853207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-barlow font-bold uppercase tracking-wider transition-colors"
                >
                  WhatsApp Coach
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  rel="noopener noreferrer"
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

            {/* Right Column: Calorie Calculator */}
            <div className="lg:col-span-7">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white">
                  Calorie Calculator
                </h3>
                <p className="text-xs text-[#9aa1a9] mt-1">
                  Find your real maintenance calories using your steps, job, training and body fat.
                </p>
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
          SECTION 8.5: STUDENT SPECIAL OFFER TEASER
      ======================================================== */}
      <StudentOfferTeaser />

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
