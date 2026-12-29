export const ELIGIBLE_MEMBERSHIP_TIERS = [
  'two-week',
  'one-month',
  'three-month',
  'six-month',
  'one-year',
  'active-member',
  'vip-elite'
];

const ELIGIBLE_TIER_SET = new Set(ELIGIBLE_MEMBERSHIP_TIERS);

const normalizeTier = (tier) =>
  typeof tier === 'string' ? tier.trim().toLowerCase() : null;

/**
 * Returns true only for a well-formed user object with an explicit membership
 * flag or a recognised tier string. Non-string/object inputs are rejected
 * instead of throwing (e.g. a numeric or object membershipTier from storage).
 */
export const checkMembershipEligibility = (currentUser) => {
  if (!currentUser || typeof currentUser !== 'object') return false;

  if (currentUser.isMember === true) return true;

  const tier = normalizeTier(currentUser.membershipTier);
  return tier !== null && ELIGIBLE_TIER_SET.has(tier);
};