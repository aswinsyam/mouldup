import React from 'react';
import { BMICalculatorWidget } from '../components/bmi/BMICalculatorWidget';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { Activity, ShieldCheck, Dumbbell, ArrowRight, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BMICalculator = () => {
  return (
    <div className="w-full bg-[#050505]">
      {/* Header Banner */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <Activity className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              DIAGNOSTIC SCREENING
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            BMI <span className="text-[#E50924]">CALCULATOR</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed">
            Calculate your Body Mass Index (BMI) using standard adult physiological formulas to identify your baseline metabolic starting point.
          </p>
        </div>
      </section>

      {/* Main Calculator & Explanation Grid */}
      <section className="py-16 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Widget */}
            <div className="lg:col-span-7">
              <BMICalculatorWidget />
            </div>

            {/* Educational Context & Scientific Nuance */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded bg-[#171717] border border-[#292929]">
                <h3 className="text-xl font-barlow font-bold uppercase text-white mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#E50924]" />
                  <span>Understanding BMI in Resistance Training</span>
                </h3>
                <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed mb-4">
                  The standard BMI formula compares your gross weight to your height squared. While it is an effective broad screening tool, it does not distinguish dense skeletal muscle from adipose fat tissue.
                </p>
                <p className="text-xs text-[#C5C7CA] font-inter leading-relaxed">
                  Many natural bodybuilders and strength athletes with low body fat may register as "Overweight" on the BMI scale due to muscular density. That is why at MOULD UP, we pair BMI with waist-to-hip ratios, skinfold assessments, and weekly progress photos.
                </p>
              </div>

              {/* Reference Categories Box */}
              <div className="p-6 rounded bg-[#171717] border border-[#292929]">
                <h4 className="text-sm font-barlow font-bold uppercase tracking-wider text-white mb-4">
                  Adult Reference Categories
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded bg-[#0B0B0B] border border-[#292929]">
                    <span className="text-amber-400 font-semibold">Underweight</span>
                    <span className="text-[#A6A6A6]">Below 18.5</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-[#0B0B0B] border border-[#292929]">
                    <span className="text-emerald-400 font-semibold">Healthy weight range</span>
                    <span className="text-[#A6A6A6]">18.5 – 24.9</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-[#0B0B0B] border border-[#292929]">
                    <span className="text-orange-400 font-semibold">Overweight</span>
                    <span className="text-[#A6A6A6]">25.0 – 29.9</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-[#0B0B0B] border border-[#292929]">
                    <span className="text-[#E50924] font-semibold">Obesity range</span>
                    <span className="text-[#A6A6A6]">30.0 and above</span>
                  </div>
                </div>
              </div>

              {/* Next Steps CTA */}
              <div className="p-6 rounded bg-[#080808] border border-[#E50924]/40 text-center">
                <Dumbbell className="w-8 h-8 text-[#E50924] mx-auto mb-2" />
                <h4 className="text-lg font-barlow font-bold uppercase text-white mb-1">
                  Want Body Recomposition?
                </h4>
                <p className="text-xs text-[#A6A6A6] mb-4">
                  Transform fat into lean muscle with personalized macronutrient programming.
                </p>
                <Button to="/coaching" variant="primary" size="sm" className="w-full" icon={ArrowRight}>
                  Explore Coaching Plans
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
