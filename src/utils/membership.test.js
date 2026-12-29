import { describe, it, expect } from 'vitest';
import { checkMembershipEligibility } from './membership';

describe('membership', () => {
  it('returns false for null/undefined/non-object inputs', () => {
    expect(checkMembershipEligibility(null)).toBe(false);
    expect(checkMembershipEligibility(undefined)).toBe(false);
    expect(checkMembershipEligibility(42)).toBe(false);
    expect(checkMembershipEligibility('vip')).toBe(false);
    expect(checkMembershipEligibility([])).toBe(false);
  });

  it('returns true when isMember is true', () => {
    expect(checkMembershipEligibility({ isMember: true })).toBe(true);
  });

  it('returns true for an eligible tier string (case-insensitive, trimmed)', () => {
    expect(checkMembershipEligibility({ membershipTier: 'vip-elite' })).toBe(true);
    expect(checkMembershipEligibility({ membershipTier: '  Two-Week ' })).toBe(true);
  });

  it('returns false for an unknown tier', () => {
    expect(checkMembershipEligibility({ isMember: false, membershipTier: 'free' })).toBe(false);
  });

  it('does not throw when membershipTier is not a string (number/object)', () => {
    expect(() => checkMembershipEligibility({ membershipTier: 42 })).not.toThrow();
    expect(() => checkMembershipEligibility({ membershipTier: { name: 'x' } })).not.toThrow();
    expect(checkMembershipEligibility({ membershipTier: 42 })).toBe(false);
    expect(checkMembershipEligibility({ membershipTier: { name: 'x' } })).toBe(false);
  });
});