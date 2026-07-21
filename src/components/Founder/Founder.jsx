import React from 'react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import { Quote } from 'lucide-react';

const Founder = () => {
  return (
    <section className="py-[40px] md:py-[50px] bg-white">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: Image ── */}
          <div className="w-full lg:w-[42%] flex justify-center">
            <div className="relative w-full max-w-[380px]">
              <div className="aspect-[3/4] rounded-[24px] overflow-hidden shadow-premium">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Ms. Hemmali — Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative border frame */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-[24px] border-2 border-[#0D3B82]/20 -z-10" />
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div className="w-full lg:w-[58%] flex flex-col items-start">
            <span className="section-tag w-fit">Meet Our Founder</span>
            <h2 className="text-[20px] md:text-[24px] font-bold text-[#0F172A] mb-1 leading-tight">
              Ms. Hemmali
            </h2>
            <p className="text-[#0D3B82] font-semibold text-[14px] mb-6">Founder &amp; Managing Director</p>

            {/* Quote block */}
            <div className="relative bg-[#F7F9FC] border border-[#E6EDF5] rounded-[18px] p-6 mb-6">
              <Quote size={28} className="text-[#0D3B82] mb-3 opacity-60" />
              <p className="text-[#64748B] text-[14px] font-medium leading-[170%] italic">
                The Founder of the company is Ms. Hemmali who is having 15+ years of
                professional experience in Business Development Strategic to build strong,
                dedicated client relationships and partnerships that are built on trust.
              </p>
            </div>

            <p className="text-[#64748B] text-[14px] font-medium leading-[170%] mb-4">
              Highly motivated entrepreneurial passion who leads companies to growth and
              market differentiation with a record of generating new business opportunities
              and developing lucrative partnerships.
            </p>
            <p className="text-[#64748B] text-[14px] font-medium leading-[170%] mb-8">
              Proven track record of implementing the necessary business development strategies
              to accomplish break through sales objectives while creating unique market entry
              strategies, managing business relationships, business credibility, and establishing
              immediate rapport with potential client.
            </p>

            <Button variant="primary" showArrow>Know More</Button>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Founder;
