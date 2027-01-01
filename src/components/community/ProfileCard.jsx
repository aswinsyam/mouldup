import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, MessageSquare, Award, MapPin, CheckCircle2, ShieldCheck, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { checkMembershipEligibility } from '../../utils/membership';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

export const ProfileCard = ({ profile }) => {
  const { user } = useAuth();
  const isEligible = checkMembershipEligibility(user);
  const [connectModalOpen, setConnectModalOpen] = useState(false);
  const [connectionSent, setConnectionSent] = useState(false);

  const handleConnectClick = () => {
    if (isEligible) {
      setConnectModalOpen(true);
    }
  };

  const handleSendConnection = (e) => {
    e.preventDefault();
    setConnectionSent(true);
    setTimeout(() => {
      setConnectionSent(false);
      setConnectModalOpen(false);
    }, 2000);
  };

  return (
<div className="rounded-xl bg-[#0D0D0D] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between hover:border-white/[0.2] transition-colors duration-200">
      <div>
        {/* Profile Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative w-14 h-14 rounded-full overflow-hidden ring-1 ring-[#292929] shrink-0 bg-[#0E0E0E]">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {profile.type === 'Coach' && (
              <span
                className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#E50924] border-2 border-[#111111] flex items-center justify-center text-white"
                title="Verified Coach"
                aria-label="Verified coach"
              >
                <Check className="w-2.5 h-2.5" />
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-lg font-barlow font-bold uppercase text-white truncate">
                {profile.name}
              </h4>
              <ShieldCheck className="w-3.5 h-3.5 text-[#E50924]" />
            </div>
            <p className="text-xs text-[#E50924] font-barlow font-semibold uppercase tracking-wider">
              {profile.role}
            </p>
            <p className="text-[11px] text-[#A6A6A6] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-[#A6A6A6]" />
              <span>{profile.location}</span>
            </p>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs text-[#C5C7CA] leading-relaxed mb-4 line-clamp-3">
          {profile.bio}
        </p>

        {/* Specializations Tags */}
        <div className="mb-4">
          <span className="text-[10px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] block mb-1.5">
            Specializations
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.specializations.map((spec, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded bg-[#171717] border border-[#292929] text-[10px] text-[#C5C7CA] font-medium"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Verified Achievements */}
        <div className="mb-5 p-3 rounded bg-[#0B0B0B] border border-[#292929]">
          <span className="text-[10px] font-barlow font-bold uppercase tracking-wider text-[#E50924] flex items-center gap-1 mb-1">
            <Award className="w-3 h-3" />
            <span>Verified Milestone</span>
          </span>
          <ul className="text-xs text-[#E5E2E1] space-y-0.5">
            {profile.achievements.map((ach, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#E50924]"></span>
                <span>{ach}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Connection Action Footer */}
      <div className="pt-4 border-t border-[#292929]">
        {isEligible ? (
          <Button
            onClick={handleConnectClick}
            variant="primary"
            size="sm"
            className="w-full text-xs"
            icon={MessageSquare}
          >
            Direct Message / Connect
          </Button>
        ) : (
          <div className="space-y-2">
            <div className="p-2.5 rounded bg-[#171717] border border-[#292929] text-[11px] text-[#A6A6A6] flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#E50924] shrink-0 mt-0.5" />
              <span>
                1-on-1 athlete messaging is reserved for active coaching members.{' '}
                <Link to="/coaching" className="text-[#E50924] hover:underline font-bold">
                  View plans
                </Link>
              </span>
            </div>
            <Link
              to="/coaching"
              className="w-full py-2 px-3 rounded bg-[#171717] border border-[#292929] text-xs font-barlow font-bold uppercase text-[#C5C7CA] hover:border-[#E50924] hover:text-white flex items-center justify-center gap-1.5 transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-[#A6A6A6]" />
              <span>Unlock Athlete Connection</span>
            </Link>
          </div>
        )}
      </div>

      {/* Connected Modal Dialog for Active Member */}
      <Modal
        isOpen={connectModalOpen}
        onClose={() => setConnectModalOpen(false)}
        title={`Message ${profile.name}`}
        subtitle={`Athlete-to-Athlete Connection Protocol • ${profile.role}`}
      >
        {connectionSent ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 text-[#E50924] mx-auto mb-3 animate-bounce" />
            <h4 className="text-xl font-barlow font-bold uppercase text-white mb-1">
              Direct Transmission Dispatched
            </h4>
            <p className="text-xs text-[#A6A6A6]">
              Your introduction was routed to {profile.name} through the private athlete messaging channel.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSendConnection} className="space-y-4">
            <div className="p-3 rounded bg-[#0B0B0B] border border-[#292929] text-xs text-[#A6A6A6]">
              <p>
                As an active MOULD UP athlete, you have verified access to direct peer communication. Please maintain respect and athletic focus.
              </p>
            </div>
            <div>
              <label className="block text-xs font-barlow font-bold uppercase text-[#C5C7CA] mb-1">
                Your Message / Training Question
              </label>
              <textarea
                rows={3}
                required
                placeholder={`Hi ${profile.name}, I noticed your experience in ${profile.specializations[0]}...`}
                className="w-full p-3 rounded bg-[#0B0B0B] border border-[#292929] text-white text-xs focus:outline-none focus:border-[#C5C7CA]"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setConnectModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Send Connection Request
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
