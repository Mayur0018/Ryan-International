import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

import blade1Img from '../../assets/Cutter Blade/blade-1.png';
import coredrillImg from '../../assets/Drilling Tools/Coredrill bit/coredrill-bit-1.jpeg';

const productsList = [
  {
    id: 1,
    title: 'Drilling Tools',
    image: coredrillImg,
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
    <section id="products" className="py-16 md:py-24 bg-[#0B1F33]">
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
            <div className="w-12 h-[1px] bg-[rgba(255,255,255,0.2)]" />
            <span className="text-[13px] font-bold text-[#F47B20] uppercase tracking-[0.15em]">
              OUR PRODUCTS
            </span>
            <div className="w-12 h-[1px] bg-[rgba(255,255,255,0.2)]" />
          </div>
          <h2
            className="font-bold text-white leading-tight text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px]"
          >
            Solutions for Every <span className="text-[#F47B20]">Industry Need</span>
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
                className="group mockup-card p-0 flex flex-col h-full bg-[#263746] hover:border-[#F47B20]/30"
              >
              {/* Image Container */}
              <div className="w-full aspect-[4/3] bg-[#0B1F33] overflow-hidden p-6 flex items-center justify-center border-b border-[rgba(255,255,255,0.05)]">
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
                  <div className="w-6 h-1 bg-[#F47B20] mb-3" />
                  <h3 className="font-bold text-white text-[16px] group-hover:text-[#F47B20] transition-colors">
                    {product.title}
                  </h3>
                </div>
                
                {/* Arrow Button */}
                <div className="w-10 h-10 rounded-full bg-[#F47B20] text-white flex items-center justify-center group-hover:bg-[#E06A17] transition-colors flex-shrink-0 shadow-md">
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
