import React, { useState } from 'react';
import { EbookCard } from '../components/ebooks/EbookCard';
import { ebooksData } from '../data/ebooks';
import {
  Search,
  SlidersHorizontal,
  BookOpen,
  Zap,
  Download,
  LayoutGrid,
  BarChart2,
  Apple,
  Brain,
  Compass,
  Layers,
} from 'lucide-react';

const CATEGORIES = [
  { name: 'All E-Books', icon: LayoutGrid },
  { name: 'Foundations', icon: Compass },
  { name: 'Hypertrophy', icon: BarChart2 },
  { name: 'Nutrition', icon: Apple },
  { name: 'Mobility & Form', icon: Layers },
  { name: 'Mindset', icon: Brain },
];

export const Ebooks = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All E-Books');
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'rating' | 'price-low' | 'price-high'

  const query = searchQuery.trim().toLowerCase();

  const filteredEbooks = ebooksData
    .filter((ebook) => {
      const matchesSearch =
        ebook.title.toLowerCase().includes(query) ||
        ebook.description.toLowerCase().includes(query) ||
        ebook.tagline.toLowerCase().includes(query);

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
    <div className="w-full bg-[#050505] min-h-screen text-white relative overflow-hidden">
      {/* ========================================================
          HERO BANNER WITH EB.PNG BACKGROUND
      ======================================================== */}
      <section className="relative w-full overflow-hidden min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] flex items-center pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-16 px-4 sm:px-6 lg:px-8">
        {/* Full Hero Backdrop Image (eb.png) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/eb.png"
            alt="Mould Up E-Book Blueprints"
            className="w-full h-full object-cover object-right-top lg:object-[right_top]"
          />
          {/* Subtle top shade behind floating navbar */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050505]/70 to-transparent z-[1]" />
          {/* Left-side gradient giving text deep contrast while leaving the right-side athlete crystal clear */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-[58%] bg-gradient-to-r from-[#050505] via-[#050505]/95 to-transparent z-[1]" />
          {/* Bottom gradient blending seamlessly into the catalog section */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505] to-transparent z-[1]" />
        </div>

        {/* Hero Content */}
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="max-w-2xl">
            {/* Pill: SELF-PACED MASTERY */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111114]/90 border border-[#ED0417]/40 mb-4 backdrop-blur-md">
              <BookOpen className="w-3.5 h-3.5 text-[#ED0417]" />
              <span className="text-[11px] sm:text-xs font-barlow font-bold uppercase tracking-[0.2em] text-[#ED0417]">
                SELF-PACED MASTERY
              </span>
            </div>

            {/* Dominant Title */}
            <h1 className="font-barlow font-black uppercase text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.02] mb-3 sm:mb-4">
              <span className="text-white block">E-BOOK STORE &</span>
              <span className="text-[#ED0417] block drop-shadow-[0_0_30px_rgba(237,4,23,0.45)]">
                EXECUTION BLUEPRINTS
              </span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-xl text-xs sm:text-sm text-[#C5C7CA] font-inter leading-relaxed mb-6">
              Science-backed fitness masterclasses, biomechanics manuals, and nutrition periodization spreadsheets designed for immediate, autonomous execution.
            </p>

            {/* 3 Feature Badges in a Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Feature 1 */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ED0417]/15 border border-[#ED0417]/30 flex items-center justify-center text-[#ED0417] shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-barlow font-bold uppercase text-white leading-tight">
                    Expert-Curated
                  </div>
                  <div className="text-[11px] font-barlow text-[#8E8E93] uppercase leading-tight">
                    Resources
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ED0417]/15 border border-[#ED0417]/30 flex items-center justify-center text-[#ED0417] shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-barlow font-bold uppercase text-white leading-tight">
                    Science-Backed
                  </div>
                  <div className="text-[11px] font-barlow text-[#8E8E93] uppercase leading-tight">
                    Methods
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ED0417]/15 border border-[#ED0417]/30 flex items-center justify-center text-[#ED0417] shrink-0">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-barlow font-bold uppercase text-white leading-tight">
                    Instant
                  </div>
                  <div className="text-[11px] font-barlow text-[#8E8E93] uppercase leading-tight">
                    Download
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CATALOG SECTION WITH CONTROLS & CARDS
      ======================================================== */}
      <section className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 bg-[#050505]">
        {/* Ambient red side beams matching mockup */}
        <div className="absolute top-1/4 -left-24 w-40 h-[600px] bg-gradient-to-tr from-[#ED0417]/20 via-[#ED0417]/5 to-transparent -skew-x-[20deg] blur-2xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-40 h-[600px] bg-gradient-to-bl from-[#ED0417]/20 via-[#ED0417]/5 to-transparent -skew-x-[20deg] blur-2xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Framed Unified Dark Card Container */}
          <div className="rounded-3xl bg-[#09090C]/90 border border-[#1E1E24] p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.95)] backdrop-blur-xl">
            {/* Controls Bar: Search & Sort */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-5">
              {/* Search Input */}
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-[#8E8E93] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search masterclasses, biomechanics, diet..."
                  aria-label="Search e-books"
                  className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#141418] border border-[#26262C] text-xs sm:text-sm text-white placeholder-[#6B6B73] focus:outline-none focus:border-[#ED0417] transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#8E8E93] hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141418] border border-[#26262C] text-xs font-barlow text-white w-full sm:w-auto shrink-0 justify-between sm:justify-start">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#8E8E93]" />
                  <span className="text-[#8E8E93] uppercase font-bold text-[11px] sm:text-xs">
                    Sort By:
                  </span>
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort e-books"
                  className="bg-transparent text-white font-bold uppercase text-[11px] sm:text-xs focus:outline-none cursor-pointer pr-1"
                >
                  <option value="popular" className="bg-[#141418] text-white">Most Popular</option>
                  <option value="rating" className="bg-[#141418] text-white">Highest Rated</option>
                  <option value="price-low" className="bg-[#141418] text-white">Price: Low to High</option>
                  <option value="price-high" className="bg-[#141418] text-white">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    aria-pressed={isActive}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-barlow font-bold uppercase tracking-wider transition-all flex items-center gap-2 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED0417] ${
                      isActive
                        ? 'bg-[#ED0417] border-[#ED0417] text-white shadow-[0_0_15px_rgba(237,4,23,0.35)]'
                        : 'bg-[#141418] border-[#26262C] text-[#C5C7CA] hover:text-white hover:border-[#ED0417]/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Ebooks Grid */}
            {filteredEbooks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredEbooks.map((ebook) => (
                  <EbookCard key={ebook.id} ebook={ebook} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 p-8 rounded-2xl bg-[#141418] border border-[#26262C]">
                <BookOpen className="w-12 h-12 text-[#8E8E93] mx-auto mb-3" />
                <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                  No Masterclasses Found
                </h3>
                <p className="text-xs text-[#8E8E93] max-w-md mx-auto mb-6">
                  No e-books matched your search criteria "{searchQuery}".
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All E-Books');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#ED0417] text-white text-xs font-barlow font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(237,4,23,0.4)]"
                >
                  Reset Catalog Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
