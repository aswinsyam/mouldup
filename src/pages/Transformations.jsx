import React, { useState } from 'react';
import { TransformationCard } from '../components/transformations/TransformationCard';
import { transformationsData, transformationCategories } from '../data/transformations';
import { Button } from '../components/common/Button';
import { PageHero } from '../components/common/PageHero';
import { ArrowRight, Trophy } from 'lucide-react';

export const Transformations = () => {
  const [activeCategory, setActiveCategory] = useState('All Stories');

  const filteredTransformations =
    activeCategory === 'All Stories'
      ? transformationsData
      : transformationsData.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full bg-[#050505]">
      <PageHero
        eyebrow="Verified Physiological Proof"
        title="Every journey has a story."
        highlight="Every body has a blueprint."
        description="Browse real, verifiable transformation case studies from corporate executives, working mothers, and busy professionals who committed to the MOULD UP system."
        icon={Trophy}
      />

      {/* Filter Tabs & Gallery */}
      <section className="border-b border-[#292929] bg-[#111111] py-14 sm:py-16">
        <div className="page-shell">
          {/* Category Filter Chips */}
          <div
            className="mb-10 flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:justify-center no-scrollbar"
            aria-label="Filter transformations by category"
          >
            {transformationCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-md border px-4 py-2 text-xs font-barlow font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] ${
                    isActive
                      ? 'border-[#E50924] bg-[#E50924] text-white'
                      : 'border-[#292929] bg-[#171717] text-[#C5C7CA] hover:text-white hover:border-[#C5C7CA]/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTransformations.map((item) => (
              <TransformationCard key={item.id} item={item} />
            ))}
          </div>

          {filteredTransformations.length === 0 && (
            <div className="mt-10 rounded-lg border border-[#292929] bg-[#171717] p-8 text-center">
              <p className="font-barlow text-base uppercase text-[#C5C7CA]">
                No transformations currently listed under this category.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All Stories')}
                className="mt-4 text-xs font-barlow font-bold uppercase text-[#E50924] underline"
              >
                View All Stories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#080808] py-16 text-center sm:py-20">
        <div className="page-shell max-w-4xl">
          <p className="mb-2 text-[11px] font-barlow font-bold uppercase tracking-[0.18em] text-[#E50924]">
            Your turn on the board
          </p>
          <h2 className="mb-4 text-3xl font-barlow font-bold uppercase text-white sm:text-5xl">
            Ready to write your own success story?
          </h2>
          <p className="mx-auto mb-8 max-w-xl font-inter text-base leading-relaxed text-[#A6A6A6]">
            Stop cycling through generic gym routines. Lock in bespoke biomechanics,
            ruthless precision, and dedicated accountability.
          </p>
          <Button to="/coaching" variant="primary" size="lg" icon={ArrowRight}>
            Explore Transformation Plans
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Transformations;
