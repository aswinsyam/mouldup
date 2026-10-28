import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Award, Heart, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-[#080808] border-t border-[#292929] text-[#A6A6A6] relative z-10">
      {/* Top Specular Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C5C7CA]/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 group mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#292929] group-hover:ring-[#E50924] transition-all bg-[#0B0B0B]">
                <img
                  src="/mould-up-logo.jpg"
                  alt="MOULD UP Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-baseline tracking-wider">
                <span className="font-barlow text-3xl font-extrabold uppercase text-[#E5E2E1] tracking-widest">
                  MOULD
                </span>
                <span className="font-barlow text-3xl font-extrabold uppercase text-[#E50924] ml-1 tracking-widest">
                  UP
                </span>
              </div>
            </Link>

            <p className="font-barlow font-bold text-sm tracking-widest text-[#E50924] uppercase mb-3">
              BUILD YOUR BODY. SHAPE YOUR MIND.
            </p>

            <p className="text-sm text-[#A6A6A6] leading-relaxed max-w-sm mb-6">
              Precision online body transformations, progressive overload biomechanics, and dedicated daily accountability. Engineered for serious athletes and working professionals.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded bg-[#111111] border border-[#292929] flex items-center justify-center text-[#C5C7CA] hover:text-white hover:border-[#E50924] transition-colors"
                aria-label="Instagram"
              >
                <span className="text-xs font-bold font-barlow">IG</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded bg-[#111111] border border-[#292929] flex items-center justify-center text-[#C5C7CA] hover:text-white hover:border-[#E50924] transition-colors"
                aria-label="YouTube"
              >
                <span className="text-xs font-bold font-barlow">YT</span>
              </a>
              <a
                href="https://wa.me/916282853207"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded bg-[#111111] border border-[#292929] flex items-center justify-center text-[#C5C7CA] hover:text-emerald-400 hover:border-emerald-500 transition-colors"
                aria-label="WhatsApp (+91 6282 853 207)"
                title="Chat with Coach Arjun on WhatsApp (+91 6282 853 207)"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-4 pt-4 border-t border-[#292929]/80 text-xs">
              <span className="text-white font-barlow font-bold uppercase tracking-wide block">Head Coach Arjun Sivan</span>
              <a
                href="https://wa.me/916282853207"
                target="_blank"
                rel="noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1.5 mt-1"
              >
                <span>WhatsApp: +91 6282 853 207</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-sm font-barlow font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-inter">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About MOULD UP</Link>
              </li>
              <li>
                <Link to="/coach" className="hover:text-white transition-colors">Meet Your Coach</Link>
              </li>
              <li>
                <Link to="/transformations" className="hover:text-white transition-colors">Client Transformations</Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-white transition-colors">Fitness Connections</Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">Scientific Articles</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Contact Coaching Team</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Coaching Plans */}
          <div>
            <h4 className="text-sm font-barlow font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
              Coaching Tiers
            </h4>
            <ul className="space-y-2.5 text-xs font-inter">
              <li>
                <Link to="/coaching" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>2-Week Guidance</span>
                  <span className="text-[#C5C7CA]">₹1,000</span>
                </Link>
              </li>
              <li>
                <Link to="/coaching" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>1-Month Coaching</span>
                  <span className="text-[#C5C7CA]">₹1,599</span>
                </Link>
              </li>
              <li>
                <Link to="/coaching" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>3-Month Transformation</span>
                  <span className="text-[#C5C7CA]">₹4,000</span>
                </Link>
              </li>
              <li>
                <Link to="/coaching" className="hover:text-white transition-colors flex items-center justify-between text-[#E50924] font-semibold">
                  <span>6-Month Elite (Best Value)</span>
                  <span>₹6,000</span>
                </Link>
              </li>
              <li>
                <Link to="/coaching" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>1-Year Mastery</span>
                  <span className="text-[#C5C7CA]">₹10,000</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Tools & Digital Store */}
          <div>
            <h4 className="text-sm font-barlow font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
              Tools & Masterclasses
            </h4>
            <ul className="space-y-2.5 text-xs font-inter">
              <li>
                <Link to="/bmi-calculator" className="hover:text-white transition-colors">
                  Interactive BMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Predefined FAQ Assistant
                </Link>
              </li>
              <li>
                <Link to="/ebooks" className="hover:text-white transition-colors">
                  E-Book Digital Store
                </Link>
              </li>
              <li>
                <Link to="/ebooks/beginner-blueprint" className="hover:text-white transition-colors">
                  Beginner Barbell Blueprint
                </Link>
              </li>
              <li>
                <Link to="/ebooks/hypertrophy-masterclass" className="hover:text-white transition-colors">
                  Hypertrophy Masterclass
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Cart & Digital Checkout
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Fitness & Medical Disclaimer */}
        <div className="mt-12 p-4 rounded bg-[#111111] border border-[#292929] text-[11px] text-[#A6A6A6] leading-relaxed">
          <div className="flex items-center gap-2 text-white font-bold font-barlow uppercase tracking-wider mb-1">
            <Shield className="w-3.5 h-3.5 text-[#E50924]" />
            <span>Health & Fitness Disclaimer</span>
          </div>
          <p>
            The content, training routines, and nutrition guidance provided by MOULD UP are intended solely for educational, physical fitness, and general wellness purposes. They do not constitute formal medical diagnosis, physical therapy, or healthcare prescription. Always consult a qualified physician prior to commencing any strenuous exercise program or aggressive dietary modification.
          </p>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-8 pt-8 border-t border-[#292929] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A6A6A6]">
          <p>© {new Date().getFullYear()} MOULD UP. All rights reserved. Precision Fitness Architecture.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
