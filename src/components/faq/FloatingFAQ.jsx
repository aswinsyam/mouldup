import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, X } from 'lucide-react';
import { FAQAssistant } from './FAQAssistant';

export const FloatingFAQ = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Only the home page hides the assistant until the user scrolls past the hero.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 350);
    if (!isHome) return;
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const visible = !isHome || scrolled;

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fadeIn">
      {/* Floating Flyout Window */}
      {isOpen && (
        <div className="mb-4 w-[92vw] sm:w-[420px] max-w-full shadow-2xl rounded overflow-hidden animate-fadeIn">
          <div className="relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-20 p-1.5 rounded bg-[#171717] border border-[#292929] text-[#A6A6A6] hover:text-white transition-colors"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
            <FAQAssistant />
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#E50924] hover:bg-[#A8071C] text-white font-barlow font-bold uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(229,9,36,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 ml-auto"
        aria-label="Toggle FAQ Assistant"
      >
        <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
        {isOpen ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
        <span className="hidden sm:inline">Ask MOULD UP</span>
      </button>
    </div>
  );
};
