import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { articlesData, articleCategories } from '../data/resources';
import { SectionHeading } from '../components/common/SectionHeading';
import { BookOpen, Search, Clock, ArrowRight, User } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Resources = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Articles');

  const filteredArticles = articlesData.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      selectedCategory === 'All Articles' || article.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const featured = articlesData[0];

  return (
    <div className="w-full bg-[#050505]">
      {/* Header Banner */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <BookOpen className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              SPORTS SCIENCE & EVIDENCE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            FITNESS <span className="text-[#E50924]">RESOURCES</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed">
            In-depth analytical articles, biomechanical breakdowns, and metabolic nutrition periodization guides written by certified coaches.
          </p>
        </div>
      </section>

      {/* Featured Article Showcase */}
      {featured && selectedCategory === 'All Articles' && !search && (
        <section className="py-12 bg-[#0B0B0B] border-b border-[#292929]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-6 sm:p-8 rounded bg-[#111111] border border-[#292929] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] rounded overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#E50924] text-white text-[11px] font-barlow font-bold uppercase tracking-wider">
                  FEATURED PUBLICATION
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 text-xs text-[#A6A6A6] font-barlow uppercase mb-2">
                  <span className="text-[#E50924] font-bold">{featured.category}</span>
                  <span>•</span>
                  <span>{featured.readTime}</span>
                </div>

                <Link to={`/resources/${featured.slug}`}>
                  <h2 className="text-2xl sm:text-4xl font-barlow font-bold uppercase text-white hover:text-[#E50924] transition-colors leading-tight mb-3">
                    {featured.title}
                  </h2>
                </Link>

                <p className="text-sm text-[#A6A6A6] font-inter leading-relaxed mb-6">
                  {featured.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#292929]">
                  <span className="text-xs text-[#C5C7CA] font-barlow uppercase">
                    By {featured.author}
                  </span>
                  <Link
                    to={`/resources/${featured.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase text-[#E50924] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Catalog */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles on overload, diet, sleep..."
                className="w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-xs sm:text-sm focus:outline-none focus:border-[#C5C7CA]"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none">
              {articleCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-3.5 py-1.5 rounded text-xs font-barlow font-bold uppercase tracking-wider border ${
                    selectedCategory === cat
                      ? 'bg-[#E50924] border-[#E50924] text-white'
                      : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="rounded bg-[#171717] border border-[#292929] overflow-hidden flex flex-col justify-between group hover:border-[#C5C7CA]/40 transition-colors"
              >
                <div>
                  <Link to={`/resources/${article.slug}`} className="block relative aspect-[16/10] bg-[#0E0E0E] overflow-hidden">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[10px] font-barlow font-bold uppercase text-[#E50924] border border-[#292929]">
                      {article.category}
                    </div>
                  </Link>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] text-[#A6A6A6] font-barlow uppercase mb-2">
                      <Clock className="w-3 h-3 text-[#E50924]" />
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>

                    <Link to={`/resources/${article.slug}`}>
                      <h3 className="text-lg font-barlow font-bold uppercase text-white hover:text-[#E50924] transition-colors line-clamp-2 mb-2">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-[#A6A6A6] font-inter line-clamp-3 leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to={`/resources/${article.slug}`}
                    className="inline-flex items-center justify-between w-full pt-3 border-t border-[#292929] text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] hover:text-[#E50924]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="p-12 rounded bg-[#171717] border border-[#292929] text-center text-sm text-[#A6A6A6]">
              No articles matched your criteria.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
