import React from 'react';
import { Link } from 'react-router-dom';

export const Button = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  icon: Icon,
  iconPosition = 'right',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium tracking-[0.02em] rounded-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:opacity-50 disabled:cursor-not-allowed select-none leading-none';

  const variants = {
    primary: 'bg-[#E50924] hover:bg-[#c8071e] text-white',
    secondary:
      'bg-transparent border border-white/[0.14] text-[#E5E2E1] hover:border-white/[0.3] hover:text-white hover:bg-white/[0.04]',
    'outline-red':
      'bg-transparent border border-[#E50924]/60 text-[#E50924] hover:bg-[#E50924] hover:text-white',
    ghost: 'bg-transparent text-[#A6A6A6] hover:text-white hover:bg-white/[0.05]',
    dark: 'bg-[#121212] border border-white/[0.09] text-white hover:border-white/[0.22] hover:bg-[#181818]'
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[2.25rem]',
    md: 'text-sm px-5 py-2.5 gap-2 min-h-[2.75rem]',
    lg: 'text-base px-6 py-3.5 gap-2.5 min-h-[3.25rem]'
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

export default Button;
