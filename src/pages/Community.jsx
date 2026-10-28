import React, { useState } from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { ProfileCard } from '../components/community/ProfileCard';
import { communityProfiles, communityRoles } from '../data/communityProfiles';
import { useAuth } from '../context/AuthContext';
import { checkMembershipEligibility } from '../utils/membership';
import { Users, Lock, Unlock, ShieldAlert, Sparkles, Filter } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Community = () => {
  const { user, toggleMembershipDemo } = useAuth();
  const isEligible = checkMembershipEligibility(user);
  const [selectedRole, setSelectedRole] = useState('All Connections');

  const filteredProfiles =
    selectedRole === 'All Connections'
      ? communityProfiles
      : communityProfiles.filter((p) => p.type === selectedRole);

  return (
    <div className="w-full bg-[#050505]">
      {/* Header Banner */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <Users className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              ELITE ATHLETE DIRECTORY
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            FITNESS <span className="text-[#E50924]">CONNECTIONS</span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed mb-6">
            Connect directly with verified coaches, physique competitors, trainers, and MOULD UP transformation alumni who have successfully executed the protocols.
          </p>

          {/* Prototype Membership Status & Test Switcher */}
          <div className="max-w-2xl mx-auto p-4 rounded bg-[#111111] border border-[#292929] flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  isEligible
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                }`}
              >
                {isEligible ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-barlow font-bold uppercase text-white">
                    Current Access Tier:
                  </span>
                  <span
                    className={`text-[11px] font-barlow font-bold uppercase px-2 py-0.5 rounded ${
                      isEligible
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {isEligible ? 'VERIFIED ATHLETE (UNLOCKED)' : 'PUBLIC VISITOR (LOCKED)'}
                  </span>
                </div>
                <p className="text-[11px] text-[#A6A6A6] mt-0.5">
                  {isEligible
                    ? 'You have active 1-on-1 messaging permissions across the network.'
                    : 'Direct connection actions require an eligible coaching membership.'}
                </p>
              </div>
            </div>

            {/* Prototype Demo Toggle */}
            <button
              onClick={toggleMembershipDemo}
              className="shrink-0 px-3 py-1.5 rounded bg-[#171717] hover:bg-[#201f1f] border border-[#292929] text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] hover:text-white transition-colors"
              title="Toggle prototype testing state"
            >
              Simulate: {isEligible ? 'Switch to Visitor' : 'Unlock Athlete Access'}
            </button>
          </div>
        </div>
      </section>

      {/* Directory Section */}
      <section className="py-16 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {communityRoles.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`shrink-0 px-4 py-2 rounded text-xs font-barlow font-bold uppercase tracking-wider transition-all border ${
                  selectedRole === role
                    ? 'bg-[#E50924] border-[#E50924] text-white shadow-[0_0_12px_rgba(229,9,36,0.35)]'
                    : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:text-white hover:border-[#C5C7CA]/60'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Profiles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        </div>
      </section>

      {/* Security & Access Notice */}
      <section className="py-12 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-4 rounded bg-[#111111] border border-[#292929] text-xs text-[#A6A6A6] flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#E50924] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-white">Athlete Safety Policy:</strong> MOULD UP strictly guards personal contact details and private mobile numbers. Peer introductions and coach discussions are conducted inside encrypted, verified athlete circles only.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
