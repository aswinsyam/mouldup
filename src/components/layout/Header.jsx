import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Coach', path: '/coach' },
    { name: 'Coaching', path: '/coaching' },
    { name: 'Transformations', path: '/transformations' },
    { name: 'E-Books', path: '/ebooks' },
    { name: 'BMI Calculator', path: '/bmi-calculator' },
    { name: 'Community', path: '/community' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-white/15 before:to-transparent ${
        scrolled
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.7)]'
          : 'bg-[#050505]/75 backdrop-blur-lg border-b border-white/[0.06]'
      }`}
    >
      <div className="h-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex items-center gap-3 group shrink-0 outline-none focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-white/10 group-hover:ring-[#E50924] transition-all duration-300 bg-[#0B0B0B] flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.8)] group-hover:shadow-[0_0_20px_rgba(229,9,36,0.35)]">
            <img
              src="/mould-up-logo.jpg"
              alt="MOULD UP Logo"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex items-baseline tracking-wider">
            <span className="font-barlow text-2xl md:text-3xl font-extrabold uppercase text-[#E5E2E1] tracking-widest drop-shadow-sm">
              MOULD
            </span>
            <span className="font-barlow text-2xl md:text-3xl font-extrabold uppercase text-[#E50924] ml-1 tracking-widest drop-shadow-[0_0_12px_rgba(229,9,36,0.5)]">
              UP
            </span>
          </div>
        </Link>

        {/* Desktop Glass Navigation */}
        <nav className="hidden xl:flex items-center gap-1.5 2xl:gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-md shadow-inner">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={link.path === '/' ? handleHomeClick : undefined}
              className={({ isActive }) =>
                `relative px-3 py-1.5 rounded-full text-xs 2xl:text-[13px] font-barlow font-bold uppercase tracking-wider transition-all duration-200 outline-none focus:outline-none flex items-center gap-1.5 select-none ${
                  isActive
                    ? 'text-white bg-white/[0.1] border border-white/[0.15] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_0_15px_rgba(229,9,36,0.15)]'
                    : 'text-[#A6A6A6] hover:text-white hover:bg-white/[0.05] border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50924] shadow-[0_0_8px_#E50924] animate-pulse shrink-0" />
                  )}
                  <span>{link.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Header Right Actions: Clean CTA (No Shop, No Login) */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Start Your Journey CTA */}
          <Link
            to="/coaching"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E50924] via-[#DE0822] to-[#B3061A] text-white text-xs font-barlow font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(229,9,36,0.35)] hover:shadow-[0_0_30px_rgba(229,9,36,0.6)] border border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] outline-none focus:outline-none"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-[#C5C7CA] hover:text-white hover:border-[#E50924]/60 hover:bg-white/[0.08] transition-all outline-none focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu - Clean Glassmorphism */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0A0A0A]/95 backdrop-blur-2xl border-b border-white/[0.08] px-6 py-6 shadow-2xl animate-fadeIn max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={link.path === '/' ? handleHomeClick : undefined}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-barlow font-bold uppercase tracking-wider transition-all flex items-center justify-between outline-none ${
                    isActive
                      ? 'bg-white/[0.08] text-white border border-white/[0.12] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]'
                      : 'text-[#C5C7CA] hover:bg-white/[0.04] hover:text-white border border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5">
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E50924] shadow-[0_0_8px_#E50924]" />
                      )}
                      <span>{link.name}</span>
                    </div>
                    <span className={isActive ? 'text-[#E50924]' : 'text-neutral-600'}>→</span>
                  </>
                )}
              </NavLink>
            ))}

            <div className="pt-4 mt-2 border-t border-white/[0.08] flex flex-col gap-3">
              <Link
                to="/coaching"
                className="w-full text-center py-3.5 rounded-full bg-gradient-to-r from-[#E50924] via-[#DE0822] to-[#B3061A] text-white text-sm font-barlow font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(229,9,36,0.35)] border border-white/20"
              >
                Start Your Journey
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
