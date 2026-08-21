import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Cutting Tools images
import blade1Img from '../../assets/Cutter Blade/blade-1.jpeg';
import blade2Img from '../../assets/Cutter Blade/blade-2.jpeg';
import blade4Img from '../../assets/Cutter Blade/blade-4.jpeg';
import polishingPadImg from '../../assets/Cutter Blade/POLISHING PAD.jpeg';

// Drilling Tools images
import corebit1Img from '../../assets/Drilling Tools/Corebit/corebit-1.jpeg';
import corebit2Img from '../../assets/Drilling Tools/Corebit/corebit-2.jpeg';
import corebitJpeg1 from '../../assets/Drilling Tools/Corebit/corebit-1.jpeg';

const productsList = [
  {
    id: 1,
    title: 'Drilling Tools',
    subtitle: 'Core Bits, Cutters & More',
    image: corebit1Img,
    gallery: [corebit1Img, corebit2Img, corebitJpeg1],
    link: '/products/drilling-tools',
    tag: 'Industrial Grade',
    tagColor: '#1E5C96',
  },
  {
    id: 2,
    title: 'Cutting Tools',
    subtitle: 'Blades, Polishing Pads & More',
    image: blade1Img,
    gallery: [blade1Img, blade2Img, blade4Img, polishingPadImg],
    link: '/products/cutting-tools',
    tag: 'Premium Quality',
    tagColor: '#F97316',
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
          <h2 className="font-bold text-[#0F172A] leading-tight text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px]">
            Solutions for Every <span className="text-[#1E5C96]">Industry Need</span>
          </h2>
          <p className="text-[#64748B] text-[15px] mt-4 max-w-xl mx-auto leading-[1.7]">
            Explore our range of precision-engineered tools built for demanding industrial applications.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
                className="group flex flex-col bg-white rounded-2xl border border-[rgba(0,0,0,0.06)] shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Tag */}
                <div className="px-6 pt-5 flex items-center justify-between">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${product.tagColor}15`, color: product.tagColor }}
                  >
                    {product.tag}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: product.tagColor }}
                  >
                    <ArrowRight size={15} strokeWidth={2.5} className="text-white" />
                  </div>
                </div>

                {/* Main Image */}
                <div className="w-full aspect-[4/3] bg-[#F1F5F9] overflow-hidden px-8 pt-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="px-6 py-5">
                  <div className="w-8 h-1 rounded-full mb-3" style={{ backgroundColor: product.tagColor }} />
                  <h3 className="font-bold text-[#0F172A] text-[20px] mb-1 group-hover:text-[#1E5C96] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-[#64748B] text-[13px] font-medium mb-4">{product.subtitle}</p>

                  {/* Thumbnail Gallery */}
                  <div className="flex gap-2">
                    {product.gallery.slice(0, 4).map((img, i) => (
                      <div
                        key={i}
                        className="w-12 h-12 rounded-lg bg-[#F8FAFC] border border-[rgba(0,0,0,0.07)] overflow-hidden flex items-center justify-center flex-shrink-0"
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {product.gallery.length > 4 && (
                      <div className="w-12 h-12 rounded-lg bg-[#F1F5F9] border border-[rgba(0,0,0,0.07)] flex items-center justify-center flex-shrink-0">
                        <span className="text-[11px] font-bold text-[#64748B]">+{product.gallery.length - 4}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div
                  className="mx-6 mb-6 mt-2 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] transition-colors duration-300"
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

