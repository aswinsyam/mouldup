import React from 'react';
import { Check, X } from 'lucide-react';
import { coachingPlans, planComparisonFeatures } from '../../data/coachingPlans';
import { formatINR } from '../../utils/currency';
import { Button } from '../common/Button';

export const PlanComparison = ({ onSelectPlan }) => {
  return (
    <div className="w-full overflow-x-auto rounded bg-[#111111] border border-[#292929]">
      <table className="w-full min-w-[760px] text-left border-collapse">
        <thead>
          <tr className="border-b border-[#292929] bg-[#0E0E0E]">
            <th className="p-4 sm:p-5 text-sm font-barlow font-bold uppercase text-[#C5C7CA] w-1/4">
              Feature & Deliverable
            </th>
            {coachingPlans.map((plan) => (
              <th
                key={plan.id}
                className={`p-4 sm:p-5 text-center ${
                  plan.popular ? 'bg-[#E50924]/10 border-x border-[#E50924]/30' : ''
                }`}
              >
                <div className="text-xs font-barlow font-bold uppercase text-[#E50924] mb-1">
                  {plan.badge}
                </div>
                <div className="font-barlow font-bold text-base text-white uppercase">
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
            <tr key={idx} className="hover:bg-[#171717]/50 transition-colors">
              <td className="p-4 text-[#E5E2E1] font-medium">{feat.name}</td>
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
                      </span>
                    ) : val === 'no' ? (
                      <span className="inline-flex p-1 rounded-full bg-[#292929] text-[#A6A6A6]">
                        <X className="w-3.5 h-3.5" />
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
            <td className="p-4 text-xs text-[#A6A6A6] font-barlow uppercase">Action</td>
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
                  className="w-full text-[11px]"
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
