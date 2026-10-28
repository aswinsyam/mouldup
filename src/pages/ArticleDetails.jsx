import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { articlesData } from '../data/resources';
import { ArrowLeft, Clock, User, Tag, ArrowRight, Share2, BookOpen } from 'lucide-react';
import { Button } from '../components/common/Button';

export const ArticleDetails = () => {
  const { slug } = useParams();
  const article = articlesData.find((item) => item.slug === slug);

  if (!article) {
    return <Navigate to="/resources" replace />;
  }

  const relatedArticles = articlesData
    .filter((item) => item.slug !== slug)
    .slice(0, 2);

  return (
    <div className="w-full bg-[#050505]">
      {/* Top Breadcrumb */}
      <section className="py-6 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-xs font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#E50924]" />
            <span>Back to All Resources</span>
          </Link>
          <span className="text-xs font-barlow font-bold uppercase text-[#E50924] px-2.5 py-1 rounded bg-[#171717] border border-[#292929]">
            {article.category}
          </span>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Metadata */}
          <div className="mb-6">
            <h1 className="text-3xl sm:text-5xl font-barlow font-extrabold uppercase text-white leading-tight mb-4">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A6A6A6] font-barlow uppercase pb-6 border-b border-[#292929]">
              <span className="flex items-center gap-1.5 text-white">
                <User className="w-3.5 h-3.5 text-[#E50924]" />
                <span>{article.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#E50924]" />
                <span>{article.readTime}</span>
              </span>
              <span>•</span>
              <span>{article.date}</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/9] rounded overflow-hidden bg-[#111111] border border-[#292929] mb-10 shadow-2xl">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Excerpt Lead */}
          <p className="text-base sm:text-lg text-[#C5C7CA] font-inter italic leading-relaxed mb-8 p-4 rounded bg-[#111111] border-l-2 border-[#E50924]">
            {article.excerpt}
          </p>

          {/* Body Content */}
          <div className="prose prose-invert max-w-none text-sm sm:text-base text-[#C5C7CA] font-inter leading-relaxed space-y-6">
            <div className="whitespace-pre-line leading-loose">
              {article.content}
            </div>
          </div>

          {/* Tags */}
          {article.tags && (
            <div className="mt-12 pt-6 border-t border-[#292929] flex flex-wrap items-center gap-2">
              <span className="text-xs font-barlow font-bold uppercase text-[#A6A6A6] flex items-center gap-1 mr-2">
                <Tag className="w-3.5 h-3.5 text-[#E50924]" />
                <span>Keywords:</span>
              </span>
              {article.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-[#171717] border border-[#292929] text-[11px] text-[#C5C7CA] font-barlow uppercase font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Related Content */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-[#111111]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-6">
              More Research & Protocols
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/resources/${rel.slug}`}
                  className="p-5 rounded bg-[#171717] border border-[#292929] hover:border-[#E50924] transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-barlow font-bold uppercase text-[#E50924] block mb-1">
                      {rel.category} • {rel.readTime}
                    </span>
                    <h4 className="text-base font-barlow font-bold uppercase text-white group-hover:text-[#E50924] transition-colors line-clamp-2">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#292929] text-xs font-barlow font-bold uppercase text-[#C5C7CA] flex items-center justify-between">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
