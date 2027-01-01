import React from 'react';
import { Check, X } from 'lucide-react';
import { coachingPlans, planComparisonFeatures } from '../../data/coachingPlans';
import { formatINR } from '../../utils/currency';
import { Button } from '../common/Button';

export const PlanComparison = ({ onSelectPlan }) => {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[#292929] bg-[#111111]">
      <table
        className="w-full min-w-[760px] text-left border-collapse"
        aria-label="Comparison of all MOULD UP coaching plans"
      >
        <caption className="sr-only">
          Side-by-side comparison of coaching plan features, support levels, and pricing
        </caption>
        <thead>
          <tr className="border-b border-[#292929] bg-[#0E0E0E]">
            <th scope="col" className="p-4 sm:p-5 text-left text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] w-1/4">
              Feature &amp; Deliverable
            </th>
            {coachingPlans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={`p-4 sm:p-5 text-center ${
                  plan.popular ? 'bg-[#E50924]/10 border-x border-[#E50924]/30' : ''
                }`}
              >
                <div className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#E50924] mb-1">
                  {plan.badge}
                </div>
                <div className="font-barlow font-bold text-sm text-white uppercase leading-tight">
                  {plan.name}
                </div>
                <div className="text-lg font-barlow font-extrabold text-[#C5C7CA] mt-1">
                  {formatINR(plan.price)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#292929]/60 text-xs">
          {planComparisonFeatures.map((feat, idx) => (
            <tr key={idx} className="transition-colors hover:bg-[#171717]/50">
              <th scope="row" className="p-4 text-left font-medium text-[#E5E2E1]">
                {feat.name}
              </th>
              {feat.plans.map((val, pIdx) => {
                const isPopular = coachingPlans[pIdx]?.popular;
                return (
                  <td
                    key={pIdx}
                    className={`p-4 text-center ${
                      isPopular ? 'bg-[#E50924]/5 border-x border-[#E50924]/20' : ''
                    }`}
                  >
                    {val === 'yes' ? (
                      <span className="inline-flex p-1 rounded-full bg-[#E50924]/20 text-[#E50924]">
                        <Check className="w-3.5 h-3.5" />
                        <span className="sr-only">Included</span>
                      </span>
                    ) : val === 'no' ? (
                      <span className="inline-flex p-1 rounded-full bg-[#292929] text-[#A6A6A6]">
                        <X className="w-3.5 h-3.5" />
                        <span className="sr-only">Not included</span>
                      </span>
                    ) : (
                      <span className="font-semibold text-white">{val}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
          <tr className="border-t border-[#292929] bg-[#0E0E0E]">
            <th scope="row" className="p-4 text-left font-barlow text-xs uppercase tracking-wider text-[#A6A6A6]">
              Action
            </th>
            {coachingPlans.map((plan) => (
              <td
                key={plan.id}
                className={`p-4 text-center ${
                  plan.popular ? 'bg-[#E50924]/10 border-x border-[#E50924]/30' : ''
                }`}
              >
                <Button
                  onClick={() => onSelectPlan(plan)}
                  variant={plan.popular ? 'primary' : 'secondary'}
                  size="sm"
                  className="w-full"
                >
                  Select Plan
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};
