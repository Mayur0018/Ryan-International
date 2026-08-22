import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

import home1Img from '../../assets/homeimg/home1.jpeg';
import home2Img from '../../assets/homeimg/home2.jpeg';

const productsList = [
  {
    id: 1,
    title: 'Drilling Tools',
    subtitle: 'Core Bits, Cutters & More',
    image: home1Img,
    link: '/products/drilling-tools',
    tag: 'Industrial Grade',
    tagColor: '#1E5C96',
  },
  {
    id: 2,
    title: 'Cutting Tools',
    subtitle: 'Blades, Polishing Pads & More',
    image: home2Img,
    link: '/products/cutting-tools',
    tag: 'Premium Quality',
    tagColor: '#F97316',
  },
];


const Products = () => {
  return (
    <section id="products" className="py-12 sm:py-16 md:py-24 bg-[#F8FAFC]">
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#94A3B8]" />
            <span className="text-[13px] font-bold text-[#1E5C96] uppercase tracking-[0.15em]">
              OUR PRODUCTS
            </span>
            <div className="w-12 h-[1px] bg-[#94A3B8]" />
          </div>
          <h2 className="font-bold text-[#0F172A] leading-tight text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px]">
            Solutions for Every <span className="text-[#1E5C96]">Industry Need</span>
          </h2>
          <p className="text-[#64748B] text-[15px] mt-4 max-w-xl mx-auto leading-[1.7]">
            Explore our range of precision-engineered tools built for demanding industrial applications.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
          {productsList.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
            >
              <Link
                to={product.link}
                className="group flex min-w-0 flex-col bg-white rounded-xl sm:rounded-2xl border border-[rgba(0,0,0,0.06)] shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Tag */}
                <div className="min-h-[66px] px-4 sm:px-5 py-4 flex items-center justify-between gap-3 bg-white border-b border-[#EEF2F6]">
                  <span
                    className="min-w-0 truncate text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${product.tagColor}15`, color: product.tagColor }}
                  >
                    {product.tag}
                  </span>
                  {/* <div
                    className="w-8 h-8 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: product.tagColor }}
                  >
                    <ArrowRight size={15} strokeWidth={2.5} className="text-white" />
                  </div> */}
                </div>

                {/* Main Image */}
                <div className="w-full aspect-[4/3] sm:aspect-square bg-[#F1F5F9] overflow-hidden flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="px-4 sm:px-5 py-4">
                  <div className="w-8 h-1 rounded-full mb-3" style={{ backgroundColor: product.tagColor }} />
                  <h3 className="font-bold text-[#0F172A] text-[19px] sm:text-[20px] mb-1 group-hover:text-[#1E5C96] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-[#64748B] text-[13px] font-medium mb-4">{product.subtitle}</p>

                </div>

                {/* Footer */}
                <div
                  className="mx-4 sm:mx-5 mb-5 mt-1 flex items-center gap-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] transition-colors duration-300"
                  style={{ color: product.tagColor }}
                >
                  View All Products <ArrowRight size={14} strokeWidth={2.5} />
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

