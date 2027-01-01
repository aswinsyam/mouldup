import React, { useState } from 'react';
import { Check, ArrowRight, ChevronDown } from 'lucide-react';
import { formatINR } from '../../utils/currency';
import { Button } from '../common/Button';

const VISIBLE_FEATURES = 4;

export const PlanCard = ({ plan, onSelect, selected = false }) => {
  const [expanded, setExpanded] = useState(false);
  const features = plan.features || [];
  const hasMore = features.length > VISIBLE_FEATURES;
  const shownFeatures = expanded ? features : features.slice(0, VISIBLE_FEATURES);

  return (
    <div
      className={`flex h-full flex-col justify-between p-5 rounded-xl border transition-colors duration-200 ${
        plan.popular
          ? 'border-[#E50924]/70 bg-[#120b0c]'
          : 'border-white/[0.08] bg-[#0D0D0D] hover:border-white/[0.2]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="text-lg font-semibold tracking-tight text-white">
            {plan.name}
          </h3>
          {plan.badge && (
            <span
              className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                plan.popular
                  ? 'bg-[#E50924] text-white'
                  : 'bg-white/[0.06] text-[#A6A6A6]'
              }`}
            >
              {plan.badge}
            </span>
          )}
        </div>

        <p className="text-xs text-[#8A8A8A] leading-relaxed line-clamp-2 mb-4">
          {plan.description}
        </p>

        <div className="flex items-baseline gap-1.5 pb-4 mb-4 border-b border-white/[0.07]">
          <span className="text-3xl font-semibold tracking-tight text-white tabular-nums">
            {formatINR(plan.price)}
          </span>
          <span className="text-xs text-[#7A7A7A]">/ {plan.duration}</span>
        </div>

        <ul className="space-y-2 mb-4">
          {shownFeatures.map((feat, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs text-[#CFCFCF] leading-snug"
            >
              <Check className="w-3.5 h-3.5 text-[#E50924] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9A9A9A] hover:text-white transition-colors mb-4"
          >
            <span>
              {expanded
                ? 'Show less'
                : `+${features.length - VISIBLE_FEATURES} more features`}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}
      </div>

      <Button
        onClick={() => onSelect(plan)}
        variant={plan.popular ? 'primary' : 'secondary'}
        size="sm"
        className="w-full mt-auto"
        icon={ArrowRight}
      >
        {selected ? 'Selected Plan' : 'Choose Plan'}
      </Button>
    </div>
  );
};
