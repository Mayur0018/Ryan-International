import React from 'react';
import Container from '../Container/Container';
import Mission from '../Mission/Mission';
import { ArrowRight, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-10 sm:py-14 md:py-[70px] bg-[#F5F5F5]">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-16 items-center">

          {/* ── Left: Image ── */}
          <div className="w-full lg:w-[48%]">
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Ryan International — Industrial Workspace"
                className="w-full h-full object-cover"
              />
              {/* Red corner accents */}
              <div className="absolute top-0 left-0 w-[40px] sm:w-[60px] h-[40px] sm:h-[60px]">
                <div className="absolute top-0 left-0 w-full h-[3px] sm:h-[4px] bg-[#FF675B]" />
                <div className="absolute top-0 left-0 w-[3px] sm:w-[4px] h-full bg-[#FF675B]" />
              </div>
              <div className="absolute bottom-0 right-0 w-[40px] sm:w-[60px] h-[40px] sm:h-[60px]">
                <div className="absolute bottom-0 right-0 w-full h-[3px] sm:h-[4px] bg-[#FF675B]" />
                <div className="absolute bottom-0 right-0 w-[3px] sm:w-[4px] h-full bg-[#FF675B]" />
              </div>
              {/* Floating badge */}
              <div
                className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 bg-[#111111] px-3 sm:px-5 py-3 sm:py-4 flex items-center gap-3"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}
              >
                <div className="w-9 h-9 sm:w-12 sm:h-12 bg-[#FF675B] flex items-center justify-center flex-shrink-0">
                  <Users size={16} className="text-white" />
                </div>
                <div>
                  <p
                    className="font-black text-white leading-none mb-0.5"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(16px, 3vw, 22px)' }}
                  >
                    15+ Years
                  </p>
                  <p className="text-[10px] sm:text-[12px] text-[#AAAAAA] font-medium uppercase tracking-[0.1em]">of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div className="w-full lg:w-[52%] flex flex-col">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-6 h-[2px] bg-[#FF675B]" />
              <span className="text-[10px] sm:text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.18em]">
                Who We Are
              </span>
            </div>
            <h2
              className="font-black text-[#111111] leading-tight mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(22px, 5vw, 44px)', textTransform: 'uppercase' }}
            >
              About Ryan International
            </h2>
            <div className="w-[40px] h-[3px] bg-[#FF675B] mb-4 sm:mb-6" />

            <p className="text-[#555555] text-[13px] font-medium leading-[170%] mb-3">
              We import premium-quality glass products and Drilling cutting tools directly from trusted
              manufacturers and supply them at wholesale prices. Our collection includes clear float glass,
              patterned glass, painted glass, and decorative glass in various thicknesses and finishes.
            </p>
            <p className="text-[#555555] text-[13px] font-medium leading-[170%] mb-6 sm:mb-8">
              Designed for modern architecture and interiors, our products are ideal for windows,
              doors, partitions, kitchens, and furniture applications. By combining superior quality
              with competitive pricing, we ensure the best value for our clients.
            </p>

            <button className="btn-red w-fit mb-7 sm:mb-10" style={{ fontSize: '12px', height: '40px' }}>
              Read More <ArrowRight size={14} />
            </button>

            <Mission />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default About;
