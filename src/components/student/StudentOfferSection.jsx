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
      className="scroll-mt-24 sm:scroll-mt-28 py-16 sm:py-20 bg-[#0B0B0B] border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#E50924]/30 bg-[#111111] p-6 sm:p-10 lg:p-14">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#E50924]/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#E50924]/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E50924]/10 border border-[#E50924]/40 text-[#E50924] text-[11px] font-barlow font-bold uppercase tracking-widest mb-5">
                <GraduationCap className="w-4 h-4" />
                Student Exclusive
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-barlow font-black italic uppercase tracking-tight text-white mb-4">
                SPECIAL DEAL FOR <span className="text-[#E50924]">STUDENTS</span>
              </h2>

              <p className="text-sm sm:text-base text-[#C5C7CA] font-inter leading-relaxed mb-4 max-w-xl">
                Your fitness journey shouldn&apos;t wait until graduation. Get personalized
                biomechanical fitness coaching at a special opportunity designed exclusively
                for students.
              </p>

              <p className="text-xs sm:text-sm text-[#A6A6A6] font-inter leading-relaxed mb-7 max-w-xl">
                Contact the coaching team on WhatsApp to learn about the special offer,
                eligibility criteria, and next steps.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <Button
                  href={studentOfferWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  icon={MessageCircle}
                  className="w-full sm:w-auto"
                >
                  CLAIM STUDENT OFFER
                </Button>
                <span className="inline-flex items-center gap-2 text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6]">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  Details on WhatsApp
                </span>
              </div>

              <p className="mt-4 text-[11px] text-[#6f7378] font-inter">
                No fixed price, code, or validity period is published here. The coaching
                team will share the complete offer details directly.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#292929] bg-[#0B0B0B] p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-[#E50924]/10 border border-[#E50924]/40 flex items-center justify-center text-[#E50924] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                      For Student Enquiries
                    </p>
                    <p className="text-sm font-barlow font-bold uppercase text-white">
                      Ask the Coaching Team
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {studentOfferHighlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-[#C5C7CA] font-inter leading-relaxed"
                    >
                      <span className="p-0.5 rounded-full bg-[#E50924]/20 text-[#E50924] shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-[#292929] flex items-center justify-between gap-3">
                  <span className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6]">
                    +91 6282 853 207
                  </span>
                  <a
                    href={studentOfferWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-barlow font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300"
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