import React from 'react';

export const SectionHeading = ({
  badgeText,
  title,
  subtitle,
  centered = true,
  className = '',
  titleHighlight
}) => {
  const alignment = centered ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`mb-8 sm:mb-12 flex flex-col ${alignment} ${className}`}>
      {badgeText && (
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E50924] mb-3">
          {badgeText}
        </span>
      )}

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-white leading-[1.08] mb-3">
        {title}{' '}
        {titleHighlight && (
          <span className="text-[#E50924]">{titleHighlight}</span>
        )}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-[15px] text-[#9A9A9A] max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
