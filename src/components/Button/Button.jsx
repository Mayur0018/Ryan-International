import React from 'react';
import { ArrowRight } from 'lucide-react';

const Button = ({ children, variant = 'primary', className = '', showArrow = false, ...props }) => {
  const base = 'inline-flex items-center justify-center font-semibold rounded-[10px] transition-all duration-200 text-[13px] px-5 h-[40px] gap-2 cursor-pointer select-none btn-glow';

  const variants = {
    primary: 'bg-gradient-to-r from-[#0D3B82] to-[#2F80ED] text-white hover:opacity-90 active:scale-[0.98] shadow-[0_2px_12px_rgba(13,59,130,0.28)]',
    secondary: 'bg-white text-[#0D3B82] border-2 border-[#0D3B82] hover:bg-[#EAF4FF] active:scale-[0.98]',
    white: 'bg-white text-[#0D3B82] hover:bg-[#F7F9FC] active:scale-[0.98] shadow-card',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {showArrow && variant === 'primary' && <ArrowRight size={16} strokeWidth={2.5} />}
    </button>
  );
};

export default Button;
