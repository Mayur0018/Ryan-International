import React from 'react';
import Container from '../Container/Container';
import Mission from '../Mission/Mission';
import Button from '../Button/Button';
import { Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-[40px] md:py-[50px] bg-[#F7F9FC]">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

          {/* ── Left: Image ── */}
          <div className="w-full lg:w-[45%]">
            <div className="relative rounded-[24px] overflow-hidden shadow-premium aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Ryan International Office"
                className="w-full h-full object-cover"
              />
              {/* Floating badge */}
              <div className="absolute bottom-5 left-5 bg-white rounded-[14px] px-4 py-3 shadow-card flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EAF4FF] flex items-center justify-center shrink-0">
                  <Users size={18} className="text-[#0D3B82]" />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#0F172A] leading-none">15+ Years</p>
                  <p className="text-[12px] text-[#64748B] font-medium mt-[2px]">of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div className="w-full lg:w-[55%] flex flex-col">
            <span className="section-tag w-fit">
              <Users size={11} />
              Who We Are
            </span>
            <h2 className="text-[20px] md:text-[24px] font-bold text-[#0F172A] mb-4 leading-tight">
              About Ryan International
            </h2>
            <p className="text-[#64748B] text-[14px] font-medium leading-[170%] mb-4">
              We import premium-quality glass products and Drilling cutting tools directly from trusted
              manufacturers and supply them at wholesale prices. Our collection includes clear float glass,
              patterned glass, painted glass, and decorative glass in various thicknesses and finishes.
            </p>
            <p className="text-[#64748B] text-[14px] font-medium leading-[170%] mb-7">
              Designed for modern architecture and interiors, our products are ideal for windows,
              doors, partitions, kitchens, and furniture applications. By combining superior quality
              with competitive pricing, we ensure the best value for our clients.
            </p>

            <Button variant="primary" showArrow className="w-fit mb-8">
              Read More
            </Button>

            <Mission />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default About;
