import React, { useState } from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { EbookCard } from '../components/ebooks/EbookCard';
import { ebooksData, ebookCategories } from '../data/ebooks';
import { Search, SlidersHorizontal, BookOpen } from 'lucide-react';

export const Ebooks = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All E-Books');
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'price-low' | 'price-high' | 'rating'

  const filteredEbooks = ebooksData
    .filter((ebook) => {
      const matchesSearch =
        ebook.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ebook.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ebook.tagline.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat =
        selectedCategory === 'All E-Books' || ebook.category === selectedCategory;

      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount;
    });

  return (
    <div className="w-full bg-[#050505]">
      {/* Header Banner */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <BookOpen className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              SELF-PACED MASTERY
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            E-BOOK STORE & <span className="text-[#E50924]">EXECUTION BLUEPRINTS</span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed">
            Science-backed fitness masterclasses, biomechanics manuals, and nutrition periodization spreadsheets designed for immediate, autonomous execution.
          </p>
        </div>
      </section>

      {/* Catalog & Search Filters */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls Bar: Search & Sort */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search masterclasses, biomechanics, diet..."
                className="w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-xs sm:text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#A6A6A6] hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-[#A6A6A6]" />
              <span className="text-xs font-barlow font-bold uppercase text-[#C5C7CA]">
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded bg-[#0B0B0B] border border-[#292929] text-white text-xs font-barlow uppercase font-semibold focus:outline-none focus:border-[#C5C7CA]"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
            {ebookCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded text-xs font-barlow font-bold uppercase tracking-wider transition-all border ${
                  selectedCategory === cat
                    ? 'bg-[#E50924] border-[#E50924] text-white shadow-[0_0_12px_rgba(229,9,36,0.35)]'
                    : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:text-white hover:border-[#C5C7CA]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Ebooks Grid */}
          {filteredEbooks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEbooks.map((ebook) => (
                <EbookCard key={ebook.id} ebook={ebook} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 p-8 rounded bg-[#171717] border border-[#292929]">
              <BookOpen className="w-12 h-12 text-[#A6A6A6] mx-auto mb-3" />
              <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                No Masterclasses Found
              </h3>
              <p className="text-xs text-[#A6A6A6] max-w-md mx-auto mb-6">
                No e-books matched your search criteria "{searchQuery}". Try searching for keywords like "barbell", "hypertrophy", or "fat loss".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All E-Books');
                }}
                className="px-4 py-2 rounded bg-[#E50924] text-white text-xs font-barlow font-bold uppercase"
              >
                Reset Catalog Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
