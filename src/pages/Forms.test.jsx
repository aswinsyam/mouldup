import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { Login } from './Login';
import { Signup } from './Signup';

describe('Login', () => {
  it('shows validation error for empty submission', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole('button', { name: /Sign In to Portal/i }));
    expect(screen.getAllByText('Email address is required.').length).toBeGreaterThan(0);
  });
});

describe('Signup', () => {
  it('shows validation errors on empty submission', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Signup />
        </AuthProvider>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole('button', { name: /Complete Registration/i }));
    expect(screen.getByText(/Full name is required./i)).toBeInTheDocument();
    expect(screen.getAllByText('Email address is required.').length).toBeGreaterThan(0);
  });
});