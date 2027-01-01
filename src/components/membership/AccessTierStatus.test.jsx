import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { AuthProvider } from '../../context/AuthContext';
import { AccessTierStatus } from './AccessTierStatus';

describe('AccessTierStatus', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('shows the current access tier and the developer-only simulation control', () => {
    render(
      <AuthProvider>
        <AccessTierStatus />
      </AuthProvider>
    );

    expect(screen.getByText(/Current Access Tier/i)).toBeInTheDocument();
    expect(screen.getByText(/Public Visitor/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Simulate: Unlock Athlete Access/i })
    ).toBeInTheDocument();
  });

  it('toggles the preview access state from the developer control', () => {
    render(
      <AuthProvider>
        <AccessTierStatus />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Simulate: Unlock Athlete Access/i }));

    expect(screen.getByText(/Verified Athlete/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Simulate: Switch to Visitor/i })
    ).toBeInTheDocument();
  });
});
