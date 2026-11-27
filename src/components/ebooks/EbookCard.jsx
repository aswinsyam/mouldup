import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  ArrowRight,
  Dumbbell,
  Apple,
  Brain,
  Compass,
  Layers,
  BookOpen,
} from 'lucide-react';

const getCategoryIcon = (category) => {
  switch (category?.toLowerCase()) {
    case 'hypertrophy':
      return <Dumbbell className="w-5 h-5 text-[#ED0417]" />;
    case 'nutrition':
      return <Apple className="w-5 h-5 text-[#ED0417]" />;
    case 'mindset':
      return <Brain className="w-5 h-5 text-[#ED0417]" />;
    case 'foundations':
      return <Compass className="w-5 h-5 text-[#ED0417]" />;
    case 'mobility & form':
    case 'mobility':
      return <Layers className="w-5 h-5 text-[#ED0417]" />;
    default:
      return <BookOpen className="w-5 h-5 text-[#ED0417]" />;
  }
};

export const EbookCard = ({ ebook }) => {
  return (
    <Link
      to={`/ebooks/${ebook.slug}`}
      className="group rounded-2xl bg-[#121216] border border-[#222228] overflow-hidden hover:border-[#ED0417]/50 hover:shadow-[0_14px_35px_rgba(0,0,0,0.85),0_0_20px_rgba(237,4,23,0.18)] transition-all duration-300 flex flex-col"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0C]">
        <img
          src={ebook.coverImage}
          alt={ebook.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Category Pill Top Left */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#ED0417] text-white text-[10px] sm:text-[11px] font-barlow font-bold uppercase tracking-wider shadow-md">
          {ebook.category}
        </div>

        {/* Rating Pill Top Right */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-[11px] font-barlow font-bold flex items-center gap-1.5 shadow-md">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>{Number(ebook.rating).toFixed(1)}</span>
        </div>
      </div>

      {/* Body Info Bar */}
      <div className="p-4 sm:p-4.5 bg-[#121216] flex items-center justify-between gap-3 border-t border-[#1C1C22]">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {/* Rounded Red Icon Box */}
          <div className="w-10 h-10 rounded-xl bg-[#ED0417]/15 border border-[#ED0417]/25 flex items-center justify-center shrink-0">
            {getCategoryIcon(ebook.category)}
          </div>

          {/* Title & Subtitle */}
          <div className="min-w-0 flex-1">
            <h3 className="font-barlow font-bold text-sm sm:text-base text-white uppercase tracking-wide group-hover:text-[#ED0417] transition-colors truncate">
              {ebook.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#8E8E93] font-inter line-clamp-2 leading-relaxed mt-0.5">
              {ebook.tagline || ebook.description}
            </p>
          </div>
        </div>

        {/* Circular Arrow Button */}
        <div className="w-9 h-9 rounded-full bg-[#ED0417]/15 border border-[#ED0417]/35 text-[#ED0417] group-hover:bg-[#ED0417] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_12px_rgba(237,4,23,0.15)]">
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
};
