import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingDown, Award } from 'lucide-react';
import { Badge } from '../common/Badge';

export const TransformationCard = ({ item }) => {
  const [viewState, setViewState] = useState('both'); // 'both' | 'before' | 'after'

  return (
    <div className="flex flex-col justify-between rounded bg-[#111111] border border-[#292929] overflow-hidden group hover:border-[#C5C7CA]/40 transition-all duration-300">
      {/* Top Specular Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E50924] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

      {/* Before / After Image View */}
      <div className="relative bg-[#0E0E0E] p-4">
        {/* Toggle Controls */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#E50924]"></span>
            <span className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#C5C7CA]">
              {item.duration} Protocol
            </span>
          </div>
          <Badge variant="red">{item.category}</Badge>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-2 gap-2 relative rounded overflow-hidden">
          {/* Before */}
          <div className="relative aspect-[3/4] bg-[#171717] rounded overflow-hidden">
            <img
              src={item.beforeImage}
              alt={`${item.name} Before`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[10px] font-barlow font-bold uppercase text-[#C5C7CA]">
              Week 1
            </div>
          </div>

          {/* After */}
          <div className="relative aspect-[3/4] bg-[#171717] rounded overflow-hidden ring-1 ring-[#E50924]/40">
            <img
              src={item.afterImage}
              alt={`${item.name} After`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#E50924] text-[10px] font-barlow font-bold uppercase text-white shadow-md">
              {item.duration}
            </div>
          </div>
        </div>
      </div>

      {/* Content & Metrics */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-1">
            <h4 className="text-xl font-barlow font-bold uppercase text-white tracking-wide">
              {item.name}
            </h4>
            <span className="text-xs text-[#A6A6A6]">{item.profession}</span>
          </div>

          {/* Primary Delta Stat */}
          <div className="my-3 grid grid-cols-2 gap-2 p-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-center">
            <div>
              <span className="block text-[10px] text-[#A6A6A6] uppercase font-barlow">
                Net Weight Delta
              </span>
              <span className="font-barlow font-bold text-base text-[#E50924]">
                {item.stats.weightDelta}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-[#A6A6A6] uppercase font-barlow">
                Body Fat
              </span>
              <span className="font-barlow font-bold text-base text-white">
                {item.stats.bodyFatDelta}
              </span>
            </div>
          </div>

          {/* Short Quote */}
          <p className="text-xs text-[#A6A6A6] line-clamp-2 italic leading-relaxed mb-4">
            "{item.quote}"
          </p>
        </div>

        {/* View Story Action */}
        <Link
          to={`/transformations/${item.id}`}
          className="inline-flex items-center justify-between w-full pt-3 border-t border-[#292929] text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] hover:text-[#E50924] transition-colors"
        >
          <span>Read Roadmap & Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
