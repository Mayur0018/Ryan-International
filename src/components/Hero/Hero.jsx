import React from 'react';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white" style={{ minHeight: 'min(85vh, 650px)' }}>

      {/* â”€â”€ Background Shapes â”€â”€ */}
      {/* Sweeping blue background on the right/bottom */}
      <div 
        className="absolute bottom-0 right-0 w-[100%] md:w-[60%] h-[45%] md:h-full bg-gradient-to-br from-[#1E5C96] to-[#04203B] z-0"
        style={{ 
          clipPath: 'polygon(0 100%, 30% 0, 100% 0, 100% 100%)',
          borderTopLeftRadius: '100px' 
        }} 
      />
      
      {/* Light blue accent shape */}
      <div 
        className="absolute bottom-0 right-0 w-[100%] md:w-[62%] h-[47%] md:h-[102%] bg-[#38BDF8] z-0 opacity-20"
        style={{ clipPath: 'polygon(0 100%, 30% 0, 100% 0, 100% 100%)' }} 
      />

      <Container className="relative z-10 w-full h-full flex flex-col md:flex-row items-center py-6 md:py-0" style={{ minHeight: 'min(85vh, 650px)' }}>
        
        {/* ——— Text Content (Left) ——— */}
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
          className="w-full md:w-1/2 flex flex-col pr-0 md:pr-10 pt-2 md:pt-0 z-10"
        >
          {/* Tag */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="flex items-center gap-3 mb-6">
            <span className="text-[12px] font-bold text-[#1E5C96] uppercase tracking-[0.15em]">
              Welcome to Ryan International
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
            className="font-bold text-[#0F172A] leading-[1.05] mb-6 text-[28px] sm:text-[36px] md:text-[44px] lg:text-[48px] xl:text-[52px]"
            style={{
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            YOUR ONE STOP FOR{' '}
            <span className="text-[#1E5C96]">PREMIUM GLASS</span>
            {' '}&{' '}
            <span>INDUSTRIAL TOOLS</span>
          </motion.h1>
          
          {/* Decorative underline */}
          <motion.div variants={{ hidden: { opacity: 0, width: 0 }, visible: { opacity: 1, width: 64, transition: { duration: 0.6, ease: "easeOut" } } }} className="h-1 bg-[#04203B] mb-6" />

          {/* Sub-copy */}
          <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="text-[#475569] text-[15px] md:text-[16px] font-medium leading-[1.6] mb-10 max-w-[480px]">
            Discover our premium range of glass products and industrial tools
            crafted for excellence and durability. Bringing innovation and
            quality to your architecture since 2009.
          </motion.p>

          {/* CTA Row */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="flex flex-row items-center gap-6 sm:gap-8">
            <button
              className="btn-primary uppercase text-[12px] tracking-wider"
              style={{ padding: '0 24px', height: '44px' }}
              onClick={() => {
                const el = document.getElementById('products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Products <ArrowRight size={14} strokeWidth={2.5} />
            </button>
            
            <button
              className="uppercase text-[12px] font-bold text-[#0F172A] hover:text-[#1E5C96] transition-colors flex items-center gap-2 tracking-wider"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get in Touch <ArrowRight size={14} strokeWidth={2.5} className="text-[#38BDF8]" />
            </button>
          </motion.div>
        </motion.div>

        {/* ——— Image (Right) ——— */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-1/2 h-[300px] md:h-[500px] mt-12 md:mt-0 relative z-10"
        >
          <img
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
            alt="Industrial Tools"
            className="w-full h-full object-cover rounded-tl-[80px] rounded-br-[80px] shadow-2xl border-4 border-white/20"
          />
        </motion.div>

      </Container>
    </section>
  );
};

export default Hero;
