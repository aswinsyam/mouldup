import React, { useState } from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { TransformationCard } from '../components/transformations/TransformationCard';
import { transformationsData, transformationCategories } from '../data/transformations';
import { Button } from '../components/common/Button';
import { ArrowRight, ShieldCheck, Trophy, Sparkles } from 'lucide-react';

export const Transformations = () => {
  const [activeCategory, setActiveCategory] = useState('All Stories');

  const filteredTransformations =
    activeCategory === 'All Stories'
      ? transformationsData
      : transformationsData.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full bg-[#050505]">
      {/* Header Banner */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <Trophy className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              VERIFIED PHYSIOLOGICAL PROOF
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            EVERY JOURNEY HAS A STORY.{' '}
            <span className="text-[#E50924]">EVERY BODY HAS A BLUEPRINT.</span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed">
            Browse real, verifiable transformation case studies from corporate executives, working mothers, and busy professionals who committed to the MOULD UP system.
          </p>
        </div>
      </section>

      {/* Filter Tabs & Gallery */}
      <section className="py-16 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Chips */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {transformationCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded text-xs font-barlow font-bold uppercase tracking-wider transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-[#E50924] border-[#E50924] text-white shadow-[0_0_12px_rgba(229,9,36,0.35)]'
                    : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:text-white hover:border-[#C5C7CA]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTransformations.map((item) => (
              <TransformationCard key={item.id} item={item} />
            ))}
          </div>

          {filteredTransformations.length === 0 && (
            <div className="text-center py-16 p-8 rounded bg-[#171717] border border-[#292929]">
              <p className="text-base text-[#C5C7CA] font-barlow uppercase">
                No transformations currently listed under this category.
              </p>
              <button
                onClick={() => setActiveCategory('All Stories')}
                className="mt-4 text-xs text-[#E50924] font-bold uppercase underline"
              >
                View All Stories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#080808] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-2">
            YOUR TURN ON THE BOARD
          </span>
          <h2 className="text-3xl sm:text-5xl font-barlow font-bold uppercase text-white mb-4">
            READY TO WRITE YOUR OWN SUCCESS STORY?
          </h2>
          <p className="text-base text-[#A6A6A6] font-inter max-w-xl mx-auto mb-8">
            Stop cycling through generic gym routines. Lock in bespoke biomechanics, ruthless precision, and dedicated accountability.
          </p>
          <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
            Explore Transformation Plans
          </Button>
        </div>
      </section>
    </div>
  );
};
