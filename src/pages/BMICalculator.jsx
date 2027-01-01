import React from 'react';
import { BMICalculatorWidget } from '../components/bmi/BMICalculatorWidget';

export const BMICalculator = () => {
  return (
    <div className="w-full bg-[#050505] min-h-screen text-white py-10 sm:py-16">
      <div className="page-shell">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E50924]">
            Precision Nutrition
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.06]">
            Maintenance Calorie <span className="text-[#E50924]">Calculator</span>
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-[#9A9A9A] leading-relaxed">
            Real-time TDEE built from your body metrics, daily steps, job activity, and training volume.
          </p>
        </div>

        <BMICalculatorWidget />
      </div>
    </div>
  );
};
