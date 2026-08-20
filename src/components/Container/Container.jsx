import React from 'react';

const Container = ({ children, className = '' }) => {
  return (
    <div
      className={`max-w-[1440px] mx-auto px-3 sm:px-5 md:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
