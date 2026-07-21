import React from 'react';
import Container from '../Container/Container';
import { ArrowRight, Quote } from 'lucide-react';

const Founder = () => {
  return (
    <section className="py-[60px] md:py-[80px] bg-white">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: Image ── */}
          <div className="w-full lg:w-[42%] flex justify-center">
            <div className="relative w-full max-w-[380px]">
              {/* Main image */}
              <div className="overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Ms. Hemmali — Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Red corner accent TL */}
              <div className="absolute top-0 left-0 w-[50px] h-[50px]">
                <div className="absolute top-0 left-0 w-full h-[4px] bg-[#FF675B]" />
                <div className="absolute top-0 left-0 w-[4px] h-full bg-[#FF675B]" />
              </div>
              {/* Red corner accent BR */}
              <div className="absolute bottom-0 right-0 w-[50px] h-[50px]">
                <div className="absolute bottom-0 right-0 w-full h-[4px] bg-[#FF675B]" />
                <div className="absolute bottom-0 right-0 w-[4px] h-full bg-[#FF675B]" />
              </div>
              {/* Experience badge */}
              <div
                className="absolute -bottom-4 -left-4 bg-[#FF675B] px-5 py-4"
                style={{ boxShadow: '0 4px 20px rgba(232,33,39,0.4)' }}
              >
                <p
                  className="font-black text-white leading-none mb-0.5"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '30px' }}
                >
                  15+
                </p>
                <p className="text-[11px] text-white/80 font-bold uppercase tracking-[0.1em]">Years Experience</p>
              </div>
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div className="w-full lg:w-[58%] flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#FF675B]" />
              <span className="text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.2em]">
                Meet Our Founder
              </span>
            </div>
            <h2
              className="font-black text-[#111111] leading-tight mb-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', textTransform: 'uppercase' }}
            >
              Ms. Hemmali
            </h2>
            <div className="w-[50px] h-[3px] bg-[#FF675B] mb-3" />
            <p className="text-[#FF675B] font-bold text-[13px] mb-6 uppercase tracking-[0.1em]">Founder & Managing Director</p>

            {/* Quote block */}
            <div
              className="relative bg-[#F5F5F5] border-l-4 border-[#FF675B] p-6 mb-6 w-full"
            >
              <Quote size={32} className="text-[#FF675B] mb-3 opacity-40" />
              <p className="text-[#555555] text-[14px] font-medium leading-[175%] italic">
                The Founder of the company is Ms. Hemmali who is having 15+ years of
                professional experience in Business Development Strategic to build strong,
                dedicated client relationships and partnerships that are built on trust.
              </p>
            </div>

            <p className="text-[#555555] text-[14px] font-medium leading-[175%] mb-4">
              Highly motivated entrepreneurial passion who leads companies to growth and
              market differentiation with a record of generating new business opportunities
              and developing lucrative partnerships.
            </p>
            <p className="text-[#555555] text-[14px] font-medium leading-[175%] mb-8">
              Proven track record of implementing the necessary business development strategies
              to accomplish break through sales objectives while creating unique market entry
              strategies, managing business relationships, and establishing immediate rapport with potential clients.
            </p>

            <button className="btn-red">
              Know More <ArrowRight size={15} />
            </button>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Founder;
