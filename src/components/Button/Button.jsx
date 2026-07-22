import React from 'react';
import { ArrowRight } from 'lucide-react';

const Button = ({ children, variant = 'primary', className = '', showArrow = false, ...props }) => {
  const base = 'inline-flex items-center justify-center font-bold cursor-pointer select-none transition-all duration-220 text-[13px] uppercase tracking-[0.08em] gap-2';

  const variants = {
    primary: 'btn-primary',
    secondary: [
      'bg-transparent text-[#071019] border-2 border-[#04203B]',
      'hover:bg-[#04203B] hover:text-white active:scale-[0.98]',
      'px-6 h-[44px]',
    ].join(' '),
    white: [
      'bg-white text-[#1E5C96] border-2 border-white',
      'hover:bg-[#1E5C96] hover:text-white hover:border-[#1E5C96] active:scale-[0.98]',
      'px-6 h-[44px]',
    ].join(' '),
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {showArrow && variant === 'primary' && <ArrowRight size={15} strokeWidth={2.5} />}
    </button>
  );
};

export default Button;
