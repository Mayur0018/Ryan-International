import React, { useState } from 'react';
import Container from '../Container/Container';
import { Phone, Mail, ArrowRight, MapPin } from 'lucide-react';

const CTA = () => {
  const [email, setEmail] = useState('');

  return (
    <section id="contact" className="relative py-[60px] md:py-[80px] overflow-hidden">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Industrial Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#FF675B]/90" />
        {/* Diagonal overlay on right side */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#111111]/80 hidden lg:block"
          style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}
        />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left Text ── */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-white" />
              <span className="text-[12px] font-bold text-white uppercase tracking-[0.2em]">
                Get in Touch
              </span>
            </div>
            <h2
              className="font-black text-white leading-tight mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(30px, 5vw, 56px)', textTransform: 'uppercase' }}
            >
              Ready to Start Your Project?
            </h2>
            <div className="w-[50px] h-[3px] bg-white mb-6" />
            <p className="text-white/80 text-[14px] font-medium leading-[170%] max-w-md mb-8">
              Connect with our experts to discuss your project requirements,
              get a tailored quote, or explore our full range of premium
              glass and industrial tools.
            </p>
            <div className="flex flex-col gap-4">
              <a href="tel:+918799600155" className="flex items-center gap-3 text-white group">
                <div className="w-10 h-10 bg-white/20 group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <Phone size={18} className="text-white group-hover:text-[#FF675B] transition-colors" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white/60 uppercase tracking-[0.1em]">Call Us</p>
                  <p className="text-[15px] font-bold text-white">+91 8799600155</p>
                </div>
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-3 text-white group">
                <div className="w-10 h-10 bg-white/20 group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <Mail size={18} className="text-white group-hover:text-[#FF675B] transition-colors" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white/60 uppercase tracking-[0.1em]">Email Us</p>
                  <p className="text-[15px] font-bold text-white">theryan0007@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* ── Right Form ── */}
          <div className="w-full lg:w-1/2">
            <div
              className="bg-[#111111] p-8 border border-[#2A2A2A] relative"
              style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
            >
              {/* Red top accent */}
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#FF675B]" />

              <h3
                className="font-black text-white mb-6"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '26px', textTransform: 'uppercase' }}
              >
                Send Enquiry
              </h3>

              <div className="flex flex-col gap-4">
                {/* Email Row */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 h-[46px] bg-[#1A1A1A] text-white placeholder:text-[#555555] border border-[#2A2A2A] focus:outline-none focus:border-[#FF675B] text-[13px] font-medium transition-all"
                  />
                  <button className="btn-red whitespace-nowrap shrink-0">
                    Send <ArrowRight size={15} />
                  </button>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-[#2A2A2A]" />
                  <span className="text-[#555555] text-[11px] font-bold uppercase tracking-[0.1em]">or call us directly</span>
                  <div className="flex-1 h-px bg-[#2A2A2A]" />
                </div>

                {/* Phone CTA */}
                <a
                  href="tel:+918799600155"
                  className="w-full h-[46px] bg-[#1A1A1A] border border-[#2A2A2A] text-white font-bold text-[13px] flex items-center justify-center gap-3 hover:border-[#FF675B] hover:bg-[#FF675B] transition-all uppercase tracking-[0.08em]"
                >
                  <Phone size={16} strokeWidth={2} /> +91 8799600155
                </a>

                {/* Website link */}
                <a
                  href="http://www.theryaninternational.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-[#777777] text-[12px] font-medium hover:text-[#FF675B] transition-colors"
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
