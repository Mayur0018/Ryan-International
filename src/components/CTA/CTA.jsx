import React, { useState } from 'react';
import Container from '../Container/Container';
import { Phone, Mail, ArrowRight, MapPin } from 'lucide-react';

const CTA = () => {
  const [email, setEmail] = useState('');

  return (
    <section id="contact" className="relative py-10 sm:py-14 md:py-[70px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Industrial Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#1B84C6]/90" />
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#0B2D4D]/80 hidden lg:block"
          style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}
        />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-16">

          {/* ── Left Text ── */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-6 h-[2px] bg-white" />
              <span className="text-[10px] sm:text-[12px] font-bold text-white uppercase tracking-[0.18em]">
                Get in Touch
              </span>
            </div>
            <h2
              className="font-black text-white leading-tight mb-3 sm:mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(26px, 6vw, 56px)', textTransform: 'uppercase' }}
            >
              Ready to Start Your Project?
            </h2>
            <div className="w-[40px] h-[3px] bg-white mb-4 sm:mb-6" />
            <p className="text-white/80 text-[12px] sm:text-[14px] font-medium leading-[170%] max-w-md mb-5 sm:mb-8">
              Connect with our experts to discuss your project requirements,
              get a tailored quote, or explore our full range of premium
              glass and industrial tools.
            </p>
            <div className="flex flex-col gap-3 sm:gap-4">
              <a href="tel:+919510105435" className="flex items-center gap-3 text-white group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <Phone size={16} className="text-white group-hover:text-[#1B84C6] transition-colors" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[9px] sm:text-[11px] font-bold text-white/60 uppercase tracking-[0.1em]">Call Us</p>
                  <p className="text-[13px] sm:text-[15px] font-bold text-white">+91 9510105435</p>
                </div>
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-3 text-white group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <Mail size={16} className="text-white group-hover:text-[#1B84C6] transition-colors" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[9px] sm:text-[11px] font-bold text-white/60 uppercase tracking-[0.1em]">Email Us</p>
                  <p className="text-[12px] sm:text-[14px] font-bold text-white break-all">theryan0007@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* ── Right Form ── */}
          <div className="w-full lg:w-1/2">
            <div
              className="bg-[#0B2D4D] p-5 sm:p-6 md:p-8 border border-[#2A2A2A] relative"
              style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] sm:h-[4px] bg-[#1B84C6]" />

              <h3
                className="font-black text-white mb-4 sm:mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(20px, 4vw, 26px)', textTransform: 'uppercase' }}
              >
                Send Enquiry
              </h3>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 h-[42px] sm:h-[46px] bg-[#0B2D4D] text-white placeholder:text-[#5E6E82] border border-[#2A2A2A] focus:outline-none focus:border-[#1B84C6] text-[12px] sm:text-[13px] font-medium transition-all"
                  />
                  <button className="btn-primary whitespace-nowrap shrink-0" style={{ fontSize: '11px', height: '42px' }}>
                    Send <ArrowRight size={13} />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-[#0B2D4D]" />
                  <span className="text-[#5E6E82] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em]">or call us</span>
                  <div className="flex-1 h-px bg-[#0B2D4D]" />
                </div>

                <a
                  href="tel:+919510105435"
                  className="w-full h-[42px] sm:h-[46px] bg-[#0B2D4D] border border-[#2A2A2A] text-white font-bold text-[11px] sm:text-[13px] flex items-center justify-center gap-2 sm:gap-3 hover:border-[#1B84C6] hover:bg-[#1B84C6] transition-all uppercase tracking-[0.08em]"
                >
                  <Phone size={14} strokeWidth={2} /> +91 9510105435
                </a>

                <a
                  href="http://www.theryaninternational.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-[#5E6E82] text-[11px] sm:text-[12px] font-medium hover:text-[#1B84C6] transition-colors"
                >
                  www.theryaninternational.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default CTA;
