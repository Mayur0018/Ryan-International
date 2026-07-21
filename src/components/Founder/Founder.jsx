import React from 'react';
import Container from '../Container/Container';
import { ArrowRight, Quote } from 'lucide-react';

const Founder = () => {
  return (
    <section className="py-10 sm:py-14 md:py-[70px] bg-white">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-16">

          {/* ── Left: Image ── */}
          <div className="w-full lg:w-[42%] flex justify-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
              <div className="overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Ms. Hemmali — Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Red corner TL */}
              <div className="absolute top-0 left-0 w-[40px] sm:w-[50px] h-[40px] sm:h-[50px]">
                <div className="absolute top-0 left-0 w-full h-[3px] sm:h-[4px] bg-[#FF675B]" />
                <div className="absolute top-0 left-0 w-[3px] sm:w-[4px] h-full bg-[#FF675B]" />
              </div>
              {/* Red corner BR */}
              <div className="absolute bottom-0 right-0 w-[40px] sm:w-[50px] h-[40px] sm:h-[50px]">
                <div className="absolute bottom-0 right-0 w-full h-[3px] sm:h-[4px] bg-[#FF675B]" />
                <div className="absolute bottom-0 right-0 w-[3px] sm:w-[4px] h-full bg-[#FF675B]" />
              </div>
              {/* Experience badge */}
              <div
                className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 bg-[#FF675B] px-4 py-3 sm:px-5 sm:py-4"
                style={{ boxShadow: '0 4px 20px rgba(255,103,91,0.4)' }}
              >
                <p
                  className="font-black text-white leading-none mb-0.5"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(22px, 4vw, 30px)' }}
                >
                  15+
                </p>
                <p className="text-[9px] sm:text-[11px] text-white/80 font-bold uppercase tracking-[0.1em]">Years Experience</p>
              </div>
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div className="w-full lg:w-[58%] flex flex-col items-start">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-6 h-[2px] bg-[#FF675B]" />
              <span className="text-[10px] sm:text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.18em]">
                Meet Our Founder
              </span>
            </div>
            <h2
              className="font-black text-[#111111] leading-tight mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(22px, 5vw, 44px)', textTransform: 'uppercase' }}
            >
              Ms. Hemmali
            </h2>
            <div className="w-[40px] h-[3px] bg-[#FF675B] mb-2 sm:mb-3" />
            <p className="text-[#FF675B] font-bold text-[11px] sm:text-[13px] mb-4 sm:mb-6 uppercase tracking-[0.1em]">
              Founder & Managing Director
            </p>

            {/* Quote block */}
            <div className="relative bg-[#F5F5F5] border-l-4 border-[#FF675B] p-4 sm:p-6 mb-4 sm:mb-6 w-full">
              <Quote size={24} className="text-[#FF675B] mb-2 sm:mb-3 opacity-40" />
              <p className="text-[#555555] text-[12px] sm:text-[14px] font-medium leading-[170%] italic">
                The Founder of the company is Ms. Hemmali who is having 15+ years of
                professional experience in Business Development Strategic to build strong,
                dedicated client relationships and partnerships that are built on trust.
              </p>
            </div>

            <p className="text-[#555555] text-[12px] sm:text-[13px] font-medium leading-[170%] mb-3 sm:mb-4">
              Highly motivated entrepreneurial passion who leads companies to growth and
              market differentiation with a record of generating new business opportunities
              and developing lucrative partnerships.
            </p>
            <p className="text-[#555555] text-[12px] sm:text-[13px] font-medium leading-[170%] mb-6 sm:mb-8">
              Proven track record of implementing the necessary business development strategies
              to accomplish break through sales objectives while creating unique market entry
              strategies, managing business relationships, and establishing immediate rapport with potential clients.
            </p>

            <button className="btn-red" style={{ fontSize: '12px', height: '40px' }}>
              Know More <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Founder;
