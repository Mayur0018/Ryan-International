import React, { useState } from 'react';
import Container from '../Container/Container';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CTA = () => {
  const [email, setEmail] = useState('');


  return (
    <section id="contact" className="relative py-16 md:py-24 overflow-hidden bg-white">
      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 sm:gap-16 lg:gap-20">

          {/* ——— Left Text ——— */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="text-[13px] font-bold text-[#1E5C96] uppercase tracking-[0.15em]">
                Get in Touch
              </span>
              <div className="w-12 h-[1px] bg-[#94A3B8]" />
            </div>
            
            <h2
              className="font-bold text-[#0F172A] leading-[1.1] mb-6 text-[32px] sm:text-[36px] md:text-[40px] lg:text-[48px]"
            >
              Ready to Start <br className="hidden md:block" />
              <span className="text-[#1E5C96]">Your Project?</span>
            </h2>
            
            <p className="text-[#64748B] text-[15px] sm:text-[16px] font-medium leading-[1.7] max-w-md mb-10">
              Connect with our experts to discuss your project requirements,
              get a tailored quote, or explore our full range of premium
              industrial tools and services.
            </p>
            
            <div className="flex flex-col gap-6">
              <a href="tel:+918799600155" className="flex items-center gap-4 group w-fit">
                <div className="w-12 h-12 bg-[#F1F5F9] border border-[rgba(0,0,0,0.05)] rounded-full group-hover:bg-[#1E5C96] flex items-center justify-center flex-shrink-0 transition-all duration-300">
                  <Phone size={18} className="text-[#1E5C96] group-hover:text-white transition-colors" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-[0.15em] mb-1">Call Us</p>
                  <p className="text-[15px] font-bold text-[#0F172A] group-hover:text-[#1E5C96] transition-colors">+91 8799600155</p>
                </div>
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-4 group w-fit">
                <div className="w-12 h-12 bg-[#F1F5F9] border border-[rgba(0,0,0,0.05)] rounded-full group-hover:bg-[#1E5C96] flex items-center justify-center flex-shrink-0 transition-all duration-300">
                  <Mail size={18} className="text-[#1E5C96] group-hover:text-white transition-colors" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-[0.15em] mb-1">Email Us</p>
                  <p className="text-[15px] font-bold text-[#0F172A] group-hover:text-[#1E5C96] transition-colors break-all">theryan0007@gmail.com</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* ——— Right Form ——— */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <div
              className="bg-white p-8 sm:p-10 md:p-12 relative rounded-2xl border border-[rgba(0,0,0,0.05)] shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
            >
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#1E5C96] rounded-t-2xl" />

              <h3
                className="font-bold text-[#0F172A] mb-8 text-[24px] sm:text-[28px] md:text-[32px]"
              >
                Send Enquiry
              </h3>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-5 h-[52px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#94A3B8] border border-[rgba(0,0,0,0.05)] focus:outline-none focus:border-[#1E5C96] focus:bg-white text-[14px] font-medium transition-all rounded"
                  />
                  <button className="flex items-center justify-center gap-2 bg-[#04203B] hover:bg-[#1E5C96] text-white font-bold uppercase tracking-wider px-6 rounded transition-all whitespace-nowrap shrink-0" style={{ fontSize: '12px', height: '52px', minHeight: '52px' }}>
                    Send <ArrowRight size={14} strokeWidth={2.5} className="text-[#38BDF8]" />
                  </button>
                </div>

                <div className="flex items-center gap-4 py-4">
                  <div className="flex-1 h-px bg-[rgba(0,0,0,0.05)]" />
                  <span className="text-[#94A3B8] text-[11px] font-bold uppercase tracking-[0.15em]">or call us</span>
                  <div className="flex-1 h-px bg-[rgba(0,0,0,0.05)]" />
                </div>

                <a
                  href="tel:+918799600155"
                  className="w-full h-[52px] bg-white border border-[rgba(0,0,0,0.1)] text-[#0F172A] font-bold text-[14px] flex items-center justify-center gap-3 hover:border-[#1E5C96] hover:bg-[#F8FAFC] transition-all uppercase tracking-[0.1em] rounded shadow-sm"
                >
                  <Phone size={16} strokeWidth={2.5} className="text-[#1E5C96]" /> +91 8799600155
                </a>

                <a
                  href="http://www.theryaninternational.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-[#1E5C96] text-[13px] font-semibold hover:text-[#04203B] transition-colors mt-4"
                >
                  www.theryaninternational.com
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default CTA;
