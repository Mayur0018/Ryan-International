import React from 'react';

const Container = ({ children, className = '' }) => {
  return (
    <div
      className={`max-w-[1920px] mx-auto px-4 sm:px-5 md:px-8 lg:px-12 2xl:px-16 ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
