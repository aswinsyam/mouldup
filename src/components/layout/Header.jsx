import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Coach', path: '/coach' },
    { name: 'Transformations', path: '/transformations' },
    { name: 'E-Books', path: '/ebooks' },
    { name: 'BMI Calculator', path: '/bmi-calculator' },
    { name: 'Community', path: '/community' }
  ];

  const handleNavigate = (event) => {
    setMobileMenuOpen(false);
    if (event.currentTarget.getAttribute('href') === '/' || event.currentTarget.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.1] bg-[#050505]/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-white/[0.06] bg-[#050505]/70 backdrop-blur-md'
      }`}
    >
      <div className="page-shell">
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <Link
            to="/"
            onClick={handleNavigate}
            className="flex items-center gap-2.5 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] transition-opacity hover:opacity-90"
            aria-label="MOULD UP home"
          >
            <img
              src="/log.png"
              alt="MOULD UP"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative whitespace-nowrap px-2.5 py-2 text-[11px] font-barlow font-bold uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] rounded-sm xl:text-xs ${
                    isActive
                      ? 'text-white after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:bg-[#E50924]'
                      : 'text-[#A6A6A6] hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/coaching"
              className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#F0122A] to-[#C8071E] hover:from-[#FF1E36] hover:to-[#D90820] border border-white/15 px-4 py-2 text-xs font-barlow font-bold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(229,9,36,0.3)] hover:shadow-[0_10px_28px_rgba(229,9,36,0.45)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#C5C7CA] backdrop-blur-sm transition-colors hover:border-[#E50924]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-white/[0.08] bg-[#080808]/95 backdrop-blur-xl animate-fadeIn shadow-2xl"
        >
          <nav className="page-shell py-4" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={handleNavigate}
                  className={({ isActive }) =>
                    `flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm font-barlow font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] ${
                      isActive
                        ? 'bg-[#E50924]/15 text-white border border-[#E50924]/50'
                        : 'text-[#C5C7CA] hover:bg-white/[0.06] hover:text-white border border-transparent'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <ArrowRight className="h-4 w-4 text-[#E50924]" />
                </NavLink>
              ))}
            </div>

            <Link
              to="/coaching"
              onClick={handleNavigate}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#F0122A] to-[#C8071E] hover:from-[#FF1E36] hover:to-[#D90820] border border-white/15 px-5 py-3 text-xs font-barlow font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(229,9,36,0.3)] transition-all"
            >
              Start Your Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
