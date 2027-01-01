import React from 'react';
import { GraduationCap, MessageCircle, ArrowRight, Info } from 'lucide-react';
import { Button } from '../common/Button';
import {
  studentOfferWhatsAppUrl,
  studentOfferHighlights
} from '../../data/studentOffer';

export const StudentOfferPromo = ({
  variant = 'compact',
  className = '',
  showDetails = true
}) => {
  const isBanner = variant === 'banner';

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-[#E50924]/35 border-l-[3px] border-l-[#E50924] bg-[#111111] ${
        isBanner ? 'p-5 sm:p-6' : 'p-4 sm:p-5'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 w-40 h-40 bg-[#E50924]/10 rounded-full blur-3xl pointer-events-none"
      />

      <div
        className={`relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
          isBanner ? '' : ''
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-md bg-[#E50924]/10 border border-[#E50924]/40 flex items-center justify-center text-[#E50924] shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-[0.18em] text-[#E50924]">
                Student Exclusive
              </span>
              <span className="h-3 w-px bg-[#292929]" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-[0.18em] text-[#A6A6A6]">
                WhatsApp Details
              </span>
            </div>

            <p className="text-sm sm:text-base font-barlow font-bold uppercase tracking-tight text-white leading-snug">
              Special deal for <span className="text-[#E50924]">students</span>
            </p>
            <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed mt-1 max-w-2xl">
              Personalized biomechanical coaching at a special opportunity designed
              exclusively for students. Message the coaching team for details and
              eligibility.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
          <Button
            href={studentOfferWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            icon={MessageCircle}
            className="w-full sm:w-auto"
          >
            Ask on WhatsApp
          </Button>
          {showDetails && (
            <Button
              to="/coaching#student-offer"
              variant="ghost"
              size="sm"
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              Offer Details
            </Button>
          )}
        </div>
      </div>

      <div className="relative mt-3 flex items-start gap-2 text-[11px] text-[#8E8E93] font-inter leading-relaxed">
        <Info className="w-3.5 h-3.5 text-[#6f7378] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Optional. The offer does not change your selected plan or enrollment. No
          fixed price, code, or validity period is published here; the coaching team
          shares complete details directly.
        </p>
      </div>

      {variant === 'details' && (
        <ul className="relative mt-4 grid gap-2 sm:grid-cols-3">
          {studentOfferHighlights.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-xs text-[#C5C7CA] font-inter leading-relaxed"
            >
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#E50924] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentOfferPromo;
