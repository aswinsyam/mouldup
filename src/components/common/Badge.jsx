import React from 'react';

export const Badge = ({
  children,
  variant = 'default', // 'default' | 'red' | 'silver' | 'glow'
  className = '',
  icon: Icon
}) => {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-barlow font-bold uppercase tracking-wider select-none';

  const variants = {
    default: 'bg-[#171717] border border-[#292929] text-[#C5C7CA]',
    red: 'bg-[#E50924]/10 border border-[#E50924]/50 text-[#E50924]',
    glow: 'bg-[#E50924]/20 border border-[#E50924] text-white shadow-[0_0_12px_rgba(229,9,36,0.35)]',
    silver: 'bg-[#292929]/50 border border-[#C5C7CA]/40 text-[#FFFFFF]',
    dark: 'bg-[#0B0B0B] border border-[#292929] text-[#A6A6A6]'
  };

  return (
    <span className={`${base} ${variants[variant] || variants.default} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
};
