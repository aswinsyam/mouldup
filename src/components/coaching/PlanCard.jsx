import React from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatINR } from '../../utils/currency';
import { Button } from '../common/Button';

export const PlanCard = ({ plan, onSelect, selected = false }) => {
  return (
    <div
      className={`relative flex flex-col justify-between p-6 sm:p-8 rounded bg-[#111111] border transition-all duration-300 ${
        plan.popular
          ? 'border-[#E50924] shadow-[0_0_30px_rgba(229,9,36,0.22)] ring-1 ring-[#E50924]'
          : 'border-[#292929] hover:border-[#C5C7CA]/40 hover:bg-[#141414]'
      }`}
    >
      {/* Top highlight line */}
      {plan.popular ? (
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#A8071C] via-[#E50924] to-[#ff6b6b] rounded-t"></div>
      ) : (
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5C7CA]/20 to-transparent rounded-t"></div>
      )}

      {/* Popular / Best Value Badge */}
      {plan.badge && (
        <div className="mb-4">
          <span
            className={`inline-block px-3 py-1 rounded text-[11px] font-barlow font-bold uppercase tracking-widest ${
              plan.popular
                ? 'bg-[#E50924] text-white shadow-[0_0_12px_rgba(229,9,36,0.4)]'
                : 'bg-[#171717] border border-[#292929] text-[#C5C7CA]'
            }`}
          >
            {plan.badge}
          </span>
        </div>
      )}

      <div>
        <h3 className="text-2xl font-barlow font-bold uppercase text-white tracking-wide mb-2">
          {plan.name}
        </h3>
        <p className="text-xs text-[#A6A6A6] min-h-[36px] leading-relaxed mb-6">
          {plan.description}
        </p>

        {/* Pricing */}
        <div className="p-4 rounded bg-[#0B0B0B] border border-[#292929] mb-6 flex items-baseline justify-between">
          <div>
            <span className="text-3xl sm:text-4xl font-barlow font-extrabold text-white tracking-tight">
              {formatINR(plan.price)}
            </span>
            <span className="text-xs text-[#A6A6A6] ml-2">/ {plan.duration}</span>
          </div>
          <ShieldCheck className="w-5 h-5 text-[#E50924]" />
        </div>

        {/* Features list */}
        <div className="space-y-3 mb-8">
          <p className="text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA]">
            What's Included:
          </p>
          <ul className="space-y-2.5">
            {plan.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[#E5E2E1] leading-relaxed">
                <span className="p-0.5 rounded-full bg-[#E50924]/20 text-[#E50924] shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 border-t border-[#292929]/70 mt-auto">
        <Button
          onClick={() => onSelect(plan)}
          variant={plan.popular ? 'primary' : 'secondary'}
          className="w-full"
          icon={ArrowRight}
        >
          {selected ? 'Selected Plan' : `Enroll in ${plan.name}`}
        </Button>
      </div>
    </div>
  );
};
