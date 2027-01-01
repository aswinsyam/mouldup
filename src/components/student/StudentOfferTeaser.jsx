import React from 'react';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export const StudentOfferTeaser = () => {
  return (
    <section className="py-12 sm:py-16 bg-[#0B0B0B] border-b border-[#292929]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[#E50924]/25 bg-[#111111] p-5 sm:p-6 lg:p-7">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#E50924]/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-[#E50924]/10 border border-[#E50924]/40 flex items-center justify-center text-[#E50924] shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                    Student Exclusive
                  </span>
                  <span className="h-3 w-px bg-[#292929]" />
                  <span className="text-[10px] font-barlow font-bold uppercase tracking-widest text-[#A6A6A6]">
                    WhatsApp Details
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-barlow font-bold uppercase tracking-tight text-white">
                  SPECIAL DEAL FOR <span className="text-[#E50924]">STUDENTS</span>
                </h2>

                <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed mt-1 max-w-2xl">
                  Personalized biomechanical coaching at a special opportunity designed
                  exclusively for students. Message the coaching team for details and
                  eligibility.
                </p>
              </div>
            </div>

            <Button
              to="/coaching#student-offer"
              variant="outline-red"
              size="sm"
              icon={ArrowRight}
              className="shrink-0 md:px-5"
            >
              View Student Offer
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentOfferTeaser;