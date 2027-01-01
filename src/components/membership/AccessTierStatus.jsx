import React from 'react';
import { Lock, Unlock, MessageCircle, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { checkMembershipEligibility } from '../../utils/membership';

export const AccessTierStatus = () => {
  const { user, toggleMembershipDemo } = useAuth();
  const isEligible = checkMembershipEligibility(user);
  const showDevDemo = import.meta.env.DEV;

  return (
    <div className="w-full max-w-3xl mx-auto rounded-lg border border-[#292929] bg-[#111111] p-4 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
              isEligible
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/40'
            }`}
          >
            {isEligible ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-barlow font-bold uppercase tracking-wider text-white">
                Current Access Tier
              </span>
              <span
                className={`text-[10px] sm:text-[11px] font-barlow font-bold uppercase px-2 py-0.5 rounded ${
                  isEligible
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                }`}
              >
                {isEligible ? 'Verified Athlete' : 'Public Visitor'}
              </span>
            </div>
            <p className="text-xs text-[#A6A6A6] leading-relaxed mt-1">
              {isEligible
                ? 'Direct connection actions are enabled for this preview session.'
                : 'Direct connection actions are locked until a membership is active.'}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <p className="text-[10px] font-barlow font-bold uppercase tracking-wider text-[#8E8E93]">
            Messaging access
          </p>
          <p className="text-sm text-[#C5C7CA] mt-0.5">
            {isEligible ? 'Enabled' : 'Locked'}
          </p>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-[#292929] flex items-start gap-2 text-[11px] text-[#8E8E93] font-inter leading-relaxed">
        <ShieldAlert className="w-3.5 h-3.5 text-[#6f7378] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Access is evaluated in the browser for this preview. This is not a completed
          payment or subscription, and it does not by itself verify eligibility.
        </p>
      </div>

      {showDevDemo && (
        <div className="mt-3 rounded-md border border-dashed border-[#292929] bg-[#0B0B0B] p-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-2">
              <MessageCircle className="w-4 h-4 text-[#E50924] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[11px] text-[#8E8E93] font-inter leading-relaxed">
                <span className="text-[#C5C7CA] font-barlow font-bold uppercase tracking-wider">
                  Developer preview
                </span>{' '}
                Use this control only to test the locked and unlocked states. It is not a
                payment or subscription flow.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleMembershipDemo}
              className="shrink-0 rounded-md border border-[#292929] bg-[#171717] px-3 py-2 text-[11px] font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] transition-colors hover:border-[#E50924]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924]"
            >
              Simulate: {isEligible ? 'Switch to Visitor' : 'Unlock Athlete Access'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessTierStatus;
