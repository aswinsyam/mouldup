import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  MessageCircle
} from 'lucide-react';
import { coachProfile } from '../../data/coach';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="w-full bg-[#060606] border-t border-white/[0.08] text-[#A6A6A6] relative z-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E50924]/50 to-transparent"
      />
      <div className="page-shell py-6 sm:py-7">
        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
          {/* Brand */}
          <div className="flex flex-col items-center gap-1 lg:items-start">
            <Link to="/" className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924]">
              <img
                src="/log.png"
                alt="MOULD UP Logo"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="font-barlow text-[11px] font-bold uppercase tracking-[0.18em] text-[#E50924]">
              Build your body. Shape your mind.
            </p>
          </div>

          {/* Horizontal Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#A6A6A6]" aria-label="Footer navigation">
            <Link to="/about" className="transition-colors hover:text-white">About</Link>
            <Link to="/coach" className="transition-colors hover:text-white">Coach</Link>
            <Link to="/transformations" className="transition-colors hover:text-white">Transformations</Link>
            <Link to="/coaching" className="transition-colors hover:text-white">Coaching</Link>
            <Link to="/ebooks" className="transition-colors hover:text-white">E-Books</Link>
            <Link to="/bmi-calculator" className="transition-colors hover:text-white">BMI</Link>
            <Link to="/community" className="transition-colors hover:text-white">Community</Link>
            <Link to="/faq" className="transition-colors hover:text-white">FAQ</Link>
            <Link to="/contact" className="transition-colors hover:text-white">Contact</Link>
          </nav>

          {/* Social & WhatsApp */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#111111] text-[11px] font-bold font-barlow text-[#C5C7CA] transition-colors hover:border-[#E50924] hover:text-white"
              aria-label="MOULD UP on Instagram"
            >
              IG
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#111111] text-[11px] font-bold font-barlow text-[#C5C7CA] transition-colors hover:border-[#E50924] hover:text-white"
              aria-label="MOULD UP on YouTube"
            >
              YT
            </a>
            <a
              href={coachProfile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#111111] px-2.5 text-[11px] text-emerald-400 transition-colors hover:border-emerald-500/60 hover:text-emerald-300"
              aria-label={`Chat with ${coachProfile.name} on WhatsApp`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{coachProfile.phone}</span>
            </a>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/[0.08] pt-4 text-[11px] text-[#8E8E93] sm:flex-row">
          <p className="flex items-center gap-1.5">
            <Shield className="h-3 w-3 text-[#E50924] shrink-0" />
            <span>© {CURRENT_YEAR} MOULD UP. Educational fitness guidance only.</span>
          </p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="transition-colors hover:text-white">Privacy</Link>
            <Link to="/contact" className="transition-colors hover:text-white">Terms</Link>
            <Link to="/contact" className="transition-colors hover:text-white">Refunds</Link>
            <Link to="/contact" className="transition-colors hover:text-white">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
