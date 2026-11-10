import React from 'react';
import { BMICalculatorWidget } from '../components/bmi/BMICalculatorWidget';
import {
  Calculator,
  Zap,
  BarChart2,
  Flame,
  Target,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

export const BMICalculator = () => {
  return (
    <div className="w-full bg-[#050505] min-h-screen text-white pt-2 sm:pt-4 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Red Ambient Glows on Outer Edges */}
      <div className="absolute top-1/4 -left-32 w-80 h-96 bg-[#ED0417]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-80 h-96 bg-[#ED0417]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ========================================================
            HERO HEADER WITH ATHLETE ARTWORK IN TOP RIGHT
        ======================================================== */}
        <div className="relative mb-5 sm:mb-6 pt-1 sm:pt-2">
          {/* Athlete Artwork placed in upper right, filling the space near navbar */}
          <div className="hidden lg:block absolute -top-4 right-0 xl:right-4 w-[420px] xl:w-[460px] h-[250px] pointer-events-none z-0">
            <img
              src="/cal-athlete-feathered.png"
              alt="Mould Up Athlete"
              className="w-full h-full object-contain object-right-top filter drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
            />
            {/* Soft gradient edge blends */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl">
            {/* Eyebrow: MOULD UP + Red Line */}
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="font-barlow font-bold uppercase tracking-[0.2em] text-xs text-[#ED0417]">
                MOULD UP
              </span>
              <span className="h-[2px] w-12 bg-gradient-to-r from-[#ED0417] to-transparent rounded-full" />
            </div>

            {/* Dominant Headline */}
            <h1 className="font-barlow font-black uppercase text-3xl sm:text-4xl lg:text-[46px] tracking-tight leading-[1.02] mb-2.5">
              <span className="text-white block">Maintenance Calorie</span>
              <span className="text-[#ED0417] block drop-shadow-[0_0_25px_rgba(237,4,23,0.45)]">
                Calculator
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-[13px] text-[#C5C7CA] font-inter max-w-xl leading-relaxed mb-4">
              Find your real maintenance calories. We use your steps, job, training and body fat, not just age and height.
            </p>

            {/* 3 Feature Badges in a Horizontal Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Badge 1: Personalized & Accurate */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_10px_rgba(237,4,23,0.3)]">
                  <Calculator className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] font-inter font-medium text-white leading-tight">
                  <div>Personalized</div>
                  <div className="text-[#8E8E93]">& Accurate</div>
                </div>
              </div>

              {/* Badge 2: Activity & Training Based */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_10px_rgba(237,4,23,0.3)]">
                  <Zap className="w-3.5 h-3.5 fill-[#ED0417]" />
                </div>
                <div className="text-[11px] font-inter font-medium text-white leading-tight">
                  <div>Activity & Training</div>
                  <div className="text-[#8E8E93]">Based</div>
                </div>
              </div>

              {/* Badge 3: Science-Backed Calculation */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_10px_rgba(237,4,23,0.3)]">
                  <BarChart2 className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] font-inter font-medium text-white leading-tight">
                  <div>Science-Backed</div>
                  <div className="text-[#8E8E93]">Calculation</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            MASTER 3-COLUMN CALCULATOR CARD
        ======================================================== */}
        <BMICalculatorWidget />

        {/* ========================================================
            BOTTOM HIGHLIGHTS ROW (MATCHING USER MOCKUP EXACTLY)
        ======================================================== */}
        <div className="mt-8 pt-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
            {/* Highlight 1: Know Your Maintenance Calories */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#ED0417]/50 bg-[#160406] flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.25)]">
                <Flame className="w-4 h-4" />
              </div>
              <span className="text-xs font-inter font-medium text-[#C5C7CA] leading-snug">
                Know Your<br />Maintenance Calories
              </span>
            </div>

            {/* Highlight 2: Set Better Fat Loss / Muscle Gain Goals */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#ED0417]/50 bg-[#160406] flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.25)]">
                <Target className="w-4 h-4" />
              </div>
              <span className="text-xs font-inter font-medium text-[#C5C7CA] leading-snug">
                Set Better<br />Fat Loss / Muscle Gain Goals
              </span>
            </div>

            {/* Highlight 3: Plan Your Diet & Training */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#ED0417]/50 bg-[#160406] flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.25)]">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-xs font-inter font-medium text-[#C5C7CA] leading-snug">
                Plan Your<br />Diet & Training
              </span>
            </div>

            {/* Highlight 4: Build a Sustainable Routine */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#ED0417]/50 bg-[#160406] flex items-center justify-center text-[#ED0417] shrink-0 shadow-[0_0_12px_rgba(237,4,23,0.25)]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-xs font-inter font-medium text-[#C5C7CA] leading-snug">
                Build a<br />Sustainable Routine
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
