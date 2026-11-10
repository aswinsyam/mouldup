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
    { name: 'Transformations', path: '/transformations' },
    { name: 'E-Books', path: '/ebooks' },
    { name: 'BMI Calculator', path: '/bmi-calculator' },
    { name: 'Community', path: '/community' }
  ];

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-2.5 sm:top-4 inset-x-0 z-50 flex flex-col items-center px-3 sm:px-6 pointer-events-none">
      {/* Floating Glassmorphic Capsule */}
      <div
        className={`w-full max-w-6xl rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-3 pointer-events-auto transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/80 backdrop-blur-2xl border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_20px_rgba(237,4,23,0.12)]'
            : 'bg-[#050505]/40 backdrop-blur-2xl border border-white/10 shadow-[0_12px_35px_rgba(0,0,0,0.65),0_0_15px_rgba(237,4,23,0.08)]'
        }`}
      >
        {/* Brand / Logo */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0 outline-none focus:outline-none py-1"
        >
          <img
            src="/log.png"
            alt="MOULD UP"
            className="h-7 sm:h-8 md:h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300 filter drop-shadow-[0_2px_12px_rgba(237,4,23,0.35)]"
          />
          {/* Subtle vertical divider matching reference */}
          <span className="mx-1 sm:mx-2 h-4 w-[1px] bg-red-600/40 hidden lg:inline-block" />
        </Link>

        {/* Desktop Navigation Links (Coaching & Resources removed) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={link.path === '/' ? handleHomeClick : undefined}
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-1.5 rounded-full text-[13px] 2xl:text-sm font-inter font-medium transition-all duration-200 outline-none flex items-center gap-1.5 select-none ${
                  isActive
                    ? 'text-white bg-[#280407]/90 border border-[#ED0417]/75 shadow-[0_0_15px_rgba(237,4,23,0.35)]'
                    : 'text-[#D1D5DB] hover:text-white hover:bg-white/[0.06] border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ED0417] shadow-[0_0_6px_#ED0417]"></span>
                    </span>
                  )}
                  <span>{link.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/coaching"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#ED0417] hover:bg-[#ff1a2b] text-white text-xs sm:text-sm font-inter font-semibold shadow-[0_0_20px_rgba(237,4,23,0.45)] hover:shadow-[0_0_30px_rgba(237,4,23,0.7)] transition-all duration-300 hover:scale-105 active:scale-95 outline-none"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/[0.05] border border-white/10 text-[#C5C7CA] hover:text-white hover:border-[#ED0417]/60 hover:bg-white/[0.1] transition-all outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer Floating Card */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full max-w-6xl mt-2 rounded-2xl bg-[#090909]/95 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-fadeIn pointer-events-auto max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={link.path === '/' ? handleHomeClick : undefined}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-barlow font-bold uppercase tracking-wider transition-all flex items-center justify-between outline-none ${
                    isActive
                      ? 'bg-[#280407] text-white border border-[#ED0417]/70 shadow-[0_0_12px_rgba(237,4,23,0.3)]'
                      : 'text-[#C5C7CA] hover:bg-white/[0.05] hover:text-white border border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5">
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ED0417] shadow-[0_0_8px_#ED0417]" />
                      )}
                      <span>{link.name}</span>
                    </div>
                    <span className={isActive ? 'text-[#ED0417]' : 'text-neutral-600'}>→</span>
                  </>
                )}
              </NavLink>
            ))}

            <div className="pt-3 mt-1 border-t border-white/[0.08]">
              <Link
                to="/coaching"
                className="w-full block text-center py-3 rounded-full bg-[#ED0417] hover:bg-[#ff1a2b] text-white text-xs font-barlow font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(237,4,23,0.4)] transition-all"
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
