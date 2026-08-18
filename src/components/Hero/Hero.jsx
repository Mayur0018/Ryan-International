import React from 'react';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBannerBg from '../../assets/HeroBannerNew.png';

const HeroText = () => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.1 }
      }
    }}
    className="w-full flex flex-col z-10"
  >
    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex items-center gap-3 mb-4 lg:mb-6">
      <span className="text-[12px] font-bold text-[#F97316] uppercase tracking-[0.15em]">
        Welcome to Ryan International
      </span>
    </motion.div>

    <motion.h1
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
      className="font-bold text-[#0F172A] leading-[1.05] mb-4 lg:mb-5 text-[30px] sm:text-[36px] md:text-[36px] lg:text-[38px] xl:text-[42px]"
      style={{ letterSpacing: '-0.02em', textTransform: 'uppercase' }}
    >
      YOUR ONE STOP FOR{' '}
      <br className="hidden md:block" />
      <span className="text-[#1E5C96]">INDUSTRIAL TOOLS</span>
      {' '}&{' '}
      <span>Services</span>
    </motion.h1>

    <motion.div variants={{ hidden: { opacity: 0, width: 0 }, visible: { opacity: 1, width: 48 } }} className="h-[3px] lg:h-1 bg-[#F97316] mb-4 lg:mb-6" />

    <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-[#475569] text-[14px] md:text-[15px] lg:text-[15px] font-medium leading-[1.6] mb-8 lg:mb-8 max-w-[420px]">
      Discover our premium range of industrial tools and services
      crafted for excellence and durability. Bringing innovation and
      quality to your industry since 2009.
    </motion.p>

    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex flex-row items-center gap-4 sm:gap-6 lg:gap-8">
      <button
        className="btn-primary uppercase text-[12px] tracking-wider py-3 px-6 lg:py-[12px] lg:px-[24px]"
        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
      >
        Explore <ArrowRight size={14} strokeWidth={2.5} />
      </button>

      <button
        className="uppercase text-[12px] font-bold text-[#0F172A] hover:text-[#F97316] transition-colors flex items-center gap-2 tracking-wider"
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        Get in Touch <ArrowRight size={14} className="text-[#F97316]" strokeWidth={2.5} />
      </button>
    </motion.div>
  </motion.div>
);

const Hero = () => {
  return (
    <section className="w-full bg-[#F8FAFC]">

      {/* ── Desktop Layout (lg and up) ── */}
      <div className="hidden lg:block relative w-full">
        <img
          src={heroBannerBg}
          alt="Ryan International - Industrial Tools"
          className="w-full h-auto object-contain mix-blend-multiply block"
        />
        <div className="absolute inset-0 w-full h-full flex items-center">
          <Container className="w-full h-full flex flex-col justify-center">
            <div className="w-[45%] lg:w-[42%] xl:w-[38%]">
              <HeroText />
            </div>
          </Container>
        </div>
      </div>

      {/* ── Mobile & Tablet Layout (below lg) ── */}
      <div className="flex flex-col lg:hidden w-full pt-10 overflow-hidden">
        <Container>
          <HeroText />
        </Container>
        <div className="w-full mt-6 flex justify-end">
          <img
            src={heroBannerBg}
            alt="Ryan International - Industrial Tools"
            className="w-[120%] max-w-none h-[220px] sm:h-[300px] md:h-[400px] object-cover object-right mix-blend-multiply block"
          />
        </div>
      </div>

    </section>
  );
};

export default Hero;
