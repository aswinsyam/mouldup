import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { StudentOfferPromo } from './StudentOfferPromo';
import { studentOfferWhatsAppUrl, studentOfferMessage } from '../../data/studentOffer';

const renderPromo = () =>
  render(
    <MemoryRouter>
      <StudentOfferPromo />
    </MemoryRouter>
  );

afterEach(() => {
  cleanup();
});

describe('StudentOfferPromo', () => {
  it('links to WhatsApp with the existing student offer message', () => {
    renderPromo();

    const link = screen.getByRole('link', { name: /Ask on WhatsApp/i });
    expect(link).toHaveAttribute('href', studentOfferWhatsAppUrl);
    expect(studentOfferWhatsAppUrl).toContain(encodeURIComponent(studentOfferMessage));
  });

  it('presents the offer as optional without changing plan selection', () => {
    renderPromo();

    expect(
      screen.getByText(/Optional\. The offer does not change your selected plan or enrollment\./i)
    ).toBeInTheDocument();
  });
});
