import React from 'react';
import { GraduationCap, MessageCircle, Check } from 'lucide-react';
import { Button } from '../common/Button';
import {
  studentOfferWhatsAppUrl,
  studentOfferHighlights
} from '../../data/studentOffer';

export const StudentOfferSection = () => {
  return (
    <section
      id="student-offer"
      className="scroll-mt-24 sm:scroll-mt-28 py-14 sm:py-16 bg-[#0B0B0B] border-b border-[#292929]"
    >
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-lg border border-[#E50924]/30 bg-[#111111]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E50924] to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8 lg:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E50924]/10 border border-[#E50924]/40 text-[#E50924] text-[11px] font-barlow font-bold uppercase tracking-[0.16em] mb-4">
                <GraduationCap className="w-4 h-4" />
                Student Exclusive
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-barlow font-black italic uppercase tracking-tight text-white mb-3 leading-none">
                Special deal for <span className="text-[#E50924]">students</span>
              </h2>

              <p className="text-sm sm:text-base text-[#C5C7CA] font-inter leading-relaxed mb-3 max-w-xl">
                Your fitness journey shouldn&apos;t wait until graduation. Get
                personalized biomechanical fitness coaching at a special opportunity
                designed exclusively for students.
              </p>

              <p className="text-xs sm:text-sm text-[#A6A6A6] font-inter leading-relaxed mb-5 max-w-xl">
                Contact the coaching team on WhatsApp to learn about the special offer,
                eligibility criteria, and next steps.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Button
                  href={studentOfferWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  icon={MessageCircle}
                  className="w-full sm:w-auto"
                >
                  Ask about the student offer
                </Button>
                <span className="inline-flex items-center gap-2 text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6]">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  Details on WhatsApp
                </span>
              </div>

              <p className="mt-3 text-[11px] text-[#8E8E93] font-inter">
                Optional. The offer does not change your selected plan or enrollment.
                No fixed price, code, or validity period is published here; the coaching
                team shares complete details directly.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-md border border-[#292929] bg-[#0B0B0B] p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-md bg-[#E50924]/10 border border-[#E50924]/40 flex items-center justify-center text-[#E50924] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-barlow font-bold uppercase tracking-[0.16em] text-[#E50924]">
                      For Student Enquiries
                    </p>
                    <p className="text-sm font-barlow font-bold uppercase text-white">
                      Ask the Coaching Team
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {studentOfferHighlights.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-xs text-[#C5C7CA] font-inter leading-relaxed"
                    >
                      <span className="p-0.5 rounded-full bg-[#E50924]/20 text-[#E50924] shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-[#292929] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6]">
                    +91 6282 853 207
                  </span>
                  <a
                    href={studentOfferWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 px-3 py-2 text-[11px] font-barlow font-bold uppercase tracking-wider text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentOfferSection;
