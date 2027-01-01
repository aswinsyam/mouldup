import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BMICalculatorWidget } from './BMICalculatorWidget';

describe('BMICalculatorWidget', () => {
  it('renders the live calorie estimate and WhatsApp CTA', () => {
    render(<BMICalculatorWidget />);

    expect(screen.getByText(/Maintenance \(TDEE\)/i)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Get My Macros on WhatsApp/i });
    expect(link.href).toMatch(/^https:\/\/wa\.me\//);
  });
});