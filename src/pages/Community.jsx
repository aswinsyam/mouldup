import React, { useState } from 'react';
import { ProfileCard } from '../components/community/ProfileCard';
import { communityProfiles, communityRoles } from '../data/communityProfiles';
import { PageHero } from '../components/common/PageHero';
import { AccessTierStatus } from '../components/membership/AccessTierStatus';
import { Trophy, ShieldAlert } from 'lucide-react';

export const Community = () => {
  const [selectedRole, setSelectedRole] = useState('All Connections');

  const filteredProfiles =
    selectedRole === 'All Connections'
      ? communityProfiles
      : communityProfiles.filter((profile) => profile.type === selectedRole);

  return (
    <div className="w-full bg-[#050505]">
      <PageHero
        eyebrow="Elite Athlete Directory"
        title="Fitness"
        highlight="Connections"
        description="Connect directly with verified coaches, physique competitors, trainers, and MOULD UP transformation alumni who have successfully executed the protocols."
        icon={Trophy}
      >
        <AccessTierStatus />
      </PageHero>

      {/* Directory Section */}
      <section className="py-14 sm:py-16 bg-[#111111] border-b border-[#292929]">
        <div className="page-shell">
          {/* Filter Pills */}
          <div
            className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar"
            aria-label="Filter directory by role"
          >
            {communityRoles.map((role) => {
              const isActive = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  aria-pressed={isActive}
                  className={`shrink-0 px-4 py-2 rounded-md text-xs font-barlow font-bold uppercase tracking-wider transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] ${
                    isActive
                      ? 'bg-[#E50924] border-[#E50924] text-white'
                      : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:text-white hover:border-[#C5C7CA]/60'
                  }`}
                >
                  {role}
                </button>
              );
            })}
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
      <section className="py-10 bg-[#080808]">
        <div className="page-shell max-w-4xl">
          <div className="rounded-lg border border-[#292929] bg-[#111111] p-4 text-xs text-[#A6A6A6] flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#E50924] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-white">Athlete Safety Policy:</strong> MOULD UP
              strictly guards personal contact details and private mobile numbers. Peer
              introductions and coach discussions are conducted inside encrypted,
              verified athlete circles only.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;
