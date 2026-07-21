import React from 'react';
import { ArrowRight } from 'lucide-react';

const Button = ({ children, variant = 'primary', className = '', showArrow = false, ...props }) => {
  const base = 'inline-flex items-center justify-center font-bold cursor-pointer select-none transition-all duration-220 text-[13px] uppercase tracking-[0.08em] gap-2';

  const variants = {
    primary: 'btn-red',
    secondary: [
      'bg-transparent text-[#111111] border-2 border-[#111111]',
      'hover:bg-[#111111] hover:text-white active:scale-[0.98]',
      'px-6 h-[44px]',
    ].join(' '),
    white: [
      'bg-white text-[#FF675B] border-2 border-white',
      'hover:bg-[#FF675B] hover:text-white hover:border-[#FF675B] active:scale-[0.98]',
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
