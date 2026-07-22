import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

import blade1Img from '../../assets/Cutter Blade/blade-1.png';

const productsList = [
  {
    id: 1,
    title: 'Drilling Tools',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    link: '/products/drilling-tools',
  },
  {
    id: 2,
    title: 'Cutting Tools',
    image: blade1Img,
    link: '/products/cutting-tools',
  },
];

const Products = () => {
  return (
    <section id="products" className="py-16 md:py-24 bg-[#F8FAFC]">
      <Container>
        {/* Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#94A3B8]" />
            <span className="text-[13px] font-bold text-[#1E5C96] uppercase tracking-[0.15em]">
              OUR PRODUCTS
            </span>
            <div className="w-12 h-[1px] bg-[#94A3B8]" />
          </div>
          <h2
            className="font-bold text-[#0F172A] leading-tight text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px]"
          >
            Solutions for Every <span className="text-[#1E5C96]">Industry Need</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {productsList.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              className="h-full"
            >
              <Link
                to={product.link}
                className="group mockup-card p-0 flex flex-col h-full bg-white hover:border-[#1E5C96]/30"
              >
              {/* Image Container */}
              <div className="w-full aspect-[4/3] bg-[#F1F5F9] overflow-hidden p-6 flex items-center justify-center border-b border-[rgba(0,0,0,0.05)]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  {/* Small blue underline decorative element */}
                  <div className="w-6 h-1 bg-[#1E5C96] mb-3" />
                  <h3 className="font-bold text-[#0F172A] text-[16px] group-hover:text-[#1E5C96] transition-colors">
                    {product.title}
                  </h3>
                </div>
                
                {/* Arrow Button */}
                <div className="w-10 h-10 rounded-full bg-[#04203B] text-white flex items-center justify-center group-hover:bg-[#1E5C96] transition-colors flex-shrink-0 shadow-md">
                  <ArrowRight size={18} strokeWidth={2.5} />
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Products;
