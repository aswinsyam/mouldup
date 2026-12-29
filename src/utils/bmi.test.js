import { describe, it, expect } from 'vitest';
import { calculateBMI } from './bmi';

describe('calculateBMI', () => {
  it('returns a valid result for cm/kg', () => {
    const r = calculateBMI({ heightValue: 170, heightUnit: 'cm', weightValue: 70, weightUnit: 'kg' });
    expect(r.error).toBeUndefined();
    expect(r.bmi).toBe('24.2');
    expect(r.category).toBe('Healthy weight range');
  });

  it('rejects invalid height', () => {
    expect(calculateBMI({ heightValue: 10, heightUnit: 'cm', weightValue: 70, weightUnit: 'kg' }).error).toMatch(/height/);
  });

  it('rejects invalid weight', () => {
    expect(calculateBMI({ heightValue: 170, heightUnit: 'cm', weightValue: 900, weightUnit: 'kg' }).error).toMatch(/weight/);
  });

  it('rejects invalid feet/inches', () => {
    expect(calculateBMI({ heightUnit: 'ft', feet: 9, inches: 0, weightValue: 70, weightUnit: 'kg' }).error).toMatch(/feet/);
  });

  it('handles feet/lbs and rounds scalePercent to 2 decimals', () => {
    const r = calculateBMI({ heightUnit: 'ft', feet: 5, inches: 9, weightValue: 160, weightUnit: 'lbs' });
    expect(r.error).toBeUndefined();
    expect(r.scalePercent).toBe(43);
  });
});