import React from 'react';
import Container from '../Container/Container';
import { ArrowRight, Quote } from 'lucide-react';
import ceoImg from '../../assets/ceo.png';
import { motion } from 'framer-motion';

const Founder = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0B1F33] border-y border-[rgba(255,255,255,0.05)]">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 sm:gap-16 lg:gap-20">

          {/* ——— Left: Image ——— */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-[42%] flex justify-center"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
              <div className="overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.05)] shadow-xl" style={{ aspectRatio: '3/4' }}>
                <img
                  src={ceoImg}
                  alt="Ms. Hemmali â€” Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Experience badge */}
              <div
                className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 bg-[#263746] px-6 py-5 sm:px-8 sm:py-6 rounded-xl border border-[rgba(255,255,255,0.1)]"
                style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.4)' }}
              >
                <p
                  className="font-bold text-white leading-none mb-1 text-center text-[28px] sm:text-[32px] md:text-[36px]"
                >
                  15+
                </p>
                <p className="text-[10px] sm:text-[11px] text-[#D9E1E8] font-bold uppercase tracking-[0.1em]">Years Experience</p>
              </div>
            </div>
          </motion.div>

          {/* ——— Right: Content ——— */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-[58%] flex flex-col items-start mt-10 lg:mt-0 lg:pl-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[13px] font-bold text-[#D9E1E8] uppercase tracking-[0.15em]">
                Meet Our Founder
              </span>
              <div className="w-8 h-[1px] bg-[rgba(255,255,255,0.2)]" />
            </div>
            
            <h2
              className="font-bold text-white leading-tight mb-3 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px]"
            >
              Ms. Hemmali
            </h2>
            
            <p className="text-[#D9E1E8] font-semibold text-[13px] mb-8 uppercase tracking-[0.1em]">
              Founder & Managing Director
            </p>

            {/* Quote block */}
            <div className="relative bg-[#263746] border-l-[3px] border-[#F47B20] p-6 sm:p-8 mb-8 w-full rounded-r-lg">
              <Quote size={24} className="text-[#D9E1E8] mb-4 opacity-40" />
              <p className="text-[#D9E1E8] text-[14px] sm:text-[15px] font-medium leading-[1.8] italic">
                The Founder of the company is Ms. Hemmali who is having 15+ years of
                professional experience in Business Development Strategic to build strong,
                dedicated client relationships and partnerships that are built on trust.
              </p>
            </div>

            <p className="text-[#D9E1E8] text-[14px] sm:text-[15px] font-medium leading-[1.7] mb-5">
              Highly motivated entrepreneurial passion who leads companies to growth and
              market differentiation with a record of generating new business opportunities
              and developing lucrative partnerships.
            </p>
            <p className="text-[#D9E1E8] text-[14px] sm:text-[15px] font-medium leading-[1.7] mb-10">
              Proven track record of implementing the necessary business development strategies
              to accomplish break through sales objectives while creating unique market entry
              strategies, managing business relationships, and establishing immediate rapport with potential clients.
            </p>

            <button className="flex items-center gap-3 bg-[#F47B20] text-white font-bold text-[12px] uppercase tracking-wider py-3.5 px-8 rounded hover:bg-[#E06A17] transition-all">
              Know More <ArrowRight size={16} strokeWidth={2.5} className="text-white" />
            </button>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default Founder;
