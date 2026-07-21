import React, { useState } from 'react';
import Container from '../Container/Container';
import { Phone, Mail, ArrowRight, Sparkles } from 'lucide-react';

const CTA = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="py-[40px] md:py-[50px] bg-white">
      <Container>
        <div className="relative bg-gradient-to-br from-[#0D3B82] via-[#1a4fa0] to-[#102A43] rounded-[28px] overflow-hidden p-8 md:p-14 lg:p-16 shadow-premium">

          {/* Decorative elements */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-white/5 rounded-full" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 w-96 h-96 bg-[#2F80ED]/10 rounded-full" />
          <div className="pointer-events-none absolute top-1/2 right-1/4 w-40 h-40 bg-white/[0.03] rounded-full" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-14">

            {/* ── Left Text ── */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5">
                <Sparkles size={12} className="text-[#93C5FD]" />
                <span className="text-[12px] font-semibold text-[#93C5FD] tracking-wide uppercase">Get in Touch</span>
              </div>
              <h2 className="text-[20px] md:text-[24px] font-bold text-white leading-[1.2] mb-4" style={{color:'#ffffff'}}>
                Let's Build Something
                <br />
                <span className="text-[#93C5FD]">Extraordinary Together</span>
              </h2>
              <p className="text-white/70 text-[14px] font-medium leading-[165%] max-w-md mx-auto lg:mx-0">
                Connect with our experts to discuss your project requirements,
                get a tailored quote, or explore our full range of premium
                glass and industrial tools.
              </p>
            </div>

            {/* ── Right Actions ── */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
              {/* Email Row */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-5 h-[44px] rounded-[10px] bg-white/10 text-white placeholder:text-white/45 border border-white/20 focus:outline-none focus:border-white/60 focus:bg-white/15 text-[13px] font-medium transition-all"
                />
                <button className="h-[44px] px-5 rounded-[10px] bg-white text-[#0D3B82] font-semibold text-[13px] flex items-center gap-2 hover:bg-[#EAF4FF] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-[0_2px_12px_rgba(0,0,0,0.15)]">
                  Send Email <ArrowRight size={16} />
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-white/15" />
                <span className="text-white/40 text-[12px] font-medium">or call us directly</span>
                <div className="flex-1 h-px bg-white/15" />
              </div>

              {/* Phone CTA */}
              <a
                href="tel:+918799600155"
                className="w-full h-[44px] rounded-[10px] bg-white/10 border border-white/20 text-white font-semibold text-[13px] flex items-center justify-center gap-3 hover:bg-white/18 active:scale-[0.98] transition-all"
              >
                <Phone size={18} strokeWidth={2} /> +91 8799600155
              </a>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTA;
