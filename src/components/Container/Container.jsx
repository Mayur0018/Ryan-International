import React from 'react';
import { motion } from 'framer-motion';

const Container = ({ children, className = '' }) => {
  return (
    <motion.div
      className={`max-w-[1440px] mx-auto px-3 sm:px-5 md:px-6 lg:px-8 ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default Container;
