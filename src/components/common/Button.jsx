import React from 'react';
import { Link } from 'react-router-dom';

export const Button = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'outline-red'
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  type = 'button',
  disabled = false,
  icon: Icon,
  iconPosition = 'right',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-barlow font-bold uppercase tracking-wider transition-all duration-300 rounded focus:outline-none focus:ring-2 focus:ring-[#E50924]/50 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: 'bg-[#E50924] hover:bg-[#A8071C] text-white hover:shadow-[0_0_20px_rgba(229,9,36,0.35)] active:translate-y-0.5',
    secondary: 'bg-transparent border border-[#292929] text-[#C5C7CA] hover:border-[#C5C7CA] hover:text-white hover:bg-[#171717] active:translate-y-0.5',
    'outline-red': 'bg-transparent border border-[#E50924] text-[#E50924] hover:bg-[#E50924] hover:text-white hover:shadow-[0_0_16px_rgba(229,9,36,0.3)]',
    ghost: 'bg-transparent text-[#A6A6A6] hover:text-white hover:bg-[#171717]/60',
    dark: 'bg-[#171717] border border-[#292929] text-white hover:border-[#E50924]/60 hover:bg-[#201f1f]'
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-6 py-2.5 gap-2',
    lg: 'text-base px-8 py-3.5 gap-2.5'
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  );
};
