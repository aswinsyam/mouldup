/**
 * Centralized membership eligibility utility
 *
 * NOTE FOR PRODUCTION:
 * As mandated by security guidelines, client-side flags or local storage
 * states are only for prototype demonstration. Real authorization and
 * connection capabilities must be strictly enforced on a trusted server
 * before exposing protected member data or communication channels.
 */

export const ELIGIBLE_MEMBERSHIP_TIERS = [
  'two-week',
  'one-month',
  'three-month',
  'six-month',
  'one-year',
  'active-member',
  'vip-elite'
];

export const checkMembershipEligibility = (currentUser) => {
  if (!currentUser) return false;
  if (currentUser.isMember || currentUser.membershipTier) {
    return ELIGIBLE_MEMBERSHIP_TIERS.includes(currentUser.membershipTier?.toLowerCase()) || currentUser.isMember === true;
  }
  return false;
};

export const getMembershipStatus = (currentUser) => {
  const eligible = checkMembershipEligibility(currentUser);
  return {
    isEligible: eligible,
    tier: currentUser?.membershipTier || 'Visitor',
    badge: eligible ? 'ACTIVE ATHLETE' : 'PUBLIC VISITOR',
    reason: eligible
      ? 'Access granted to MOULD UP Athlete Connections.'
      : 'Direct connection features require an active coaching plan enrollment. Explore our tiers to unlock 1-on-1 access.',
  };
};
