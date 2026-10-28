import React from 'react';

export const SectionHeading = ({
  badgeText,
  title,
  subtitle,
  centered = true,
  className = '',
  titleHighlight,
}) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'} ${className}`}>
      {badgeText && (
        <div className={`inline-flex items-center gap-2 mb-3.5`}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50924] animate-pulse"></span>
          <span className="text-xs font-barlow font-bold uppercase tracking-[0.2em] text-[#E50924]">
            {badgeText}
          </span>
        </div>
      )}
      <h2 className="text-3xl md:text-5xl lg:text-5xl font-barlow font-bold uppercase tracking-tight text-white mb-4">
        {title}{' '}
        {titleHighlight && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50924] to-[#ff6b6b]">
            {titleHighlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg text-[#A6A6A6] font-inter max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-4 flex items-center gap-1.5 ${centered ? 'justify-center' : 'justify-start'}`}>
        <div className="w-8 h-[2px] bg-[#E50924]"></div>
        <div className="w-2 h-[2px] bg-[#C5C7CA]"></div>
        <div className="w-1 h-[2px] bg-[#292929]"></div>
      </div>
    </div>
  );
};
