import React from 'react';

export const PageHero = ({
  eyebrow,
  title,
  highlight,
  description,
  icon: Icon,
  children,
  align = 'center'
}) => {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';

  return (
    <section className="relative py-14 sm:py-20 bg-[#050505] border-b border-white/[0.07]">
      <div className="page-shell relative z-10">
        <div className={`max-w-2xl ${alignment}`}>
          {eyebrow && (
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#E50924] mb-4">
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.06] mb-4">
            {title}{' '}
            {highlight && <span className="text-[#E50924]">{highlight}</span>}
          </h1>

          {description && (
            <p className="text-sm sm:text-base text-[#A6A6A6] font-inter leading-relaxed mb-6">
              {description}
            </p>
          )}

          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
