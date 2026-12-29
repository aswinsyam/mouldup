import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { App } from './App';

describe('App navigation', () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
  });

  it('renders home then lazy-loads the About route on navigation', async () => {
    render(<App />);

    // Wait for the preloader to clear and the home page to hydrate.
    await screen.findByText(/BUILD YOUR BODY/i, { timeout: 15000 });

    // Navigate via the Header 'About' link (unique nav item).
    const aboutLinks = screen.getAllByRole('link', { name: /^About$/i });
    fireEvent.click(aboutLinks[0]);

    await screen.findByText(/MORE THAN FITNESS/i, { timeout: 15000 });
    expect(screen.queryByText(/Loading protocol/i)).not.toBeInTheDocument();
  });
});