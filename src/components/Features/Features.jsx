import React from 'react';
import { Globe, Layers, Users, Award } from 'lucide-react';
import Container from '../Container/Container';

const featuresList = [
  {
    id: 1,
    icon: <Globe size={26} className="text-white" strokeWidth={1.5} />,
    title: '15+',
    subtitle: 'Years Experience',
    description: 'Over a decade and a half of excellence in the glass and industrial tools industry.',
  },
  {
    id: 2,
    icon: <Layers size={26} className="text-white" strokeWidth={1.5} />,
    title: 'Premium',
    subtitle: 'Imported Products',
    description: 'Directly sourced from world-class manufacturers ensuring top-tier quality.',
  },
  {
    id: 3,
    icon: <Users size={26} className="text-white" strokeWidth={1.5} />,
    title: 'Trusted by',
    subtitle: 'Builders & Architects',
    description: 'Preferred partner for construction professionals and architectural firms.',
  },
  {
    id: 4,
    icon: <Award size={26} className="text-white" strokeWidth={1.5} />,
    title: 'Wholesale',
    subtitle: 'Competitive Pricing',
    description: 'Best value pricing that never compromises on product quality or service.',
  },
];

const Features = () => {
  return (
    <section id="services" className="py-10 sm:py-14 md:py-[70px] bg-[#0B2D4D] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(255,255,255,0.5) 30px, rgba(255,255,255,0.5) 31px),
            repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(255,255,255,0.5) 30px, rgba(255,255,255,0.5) 31px)`,
        }}
      />

      <Container className="relative z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px] bg-[#1B84C6]" />
            <span className="text-[10px] sm:text-[12px] font-bold text-[#1B84C6] uppercase tracking-[0.18em]">
              Our Features
            </span>
            <div className="w-6 h-[2px] bg-[#1B84C6]" />
          </div>
          <h2
            className="font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(22px, 5vw, 44px)', textTransform: 'uppercase' }}
          >
            Built on Accuracy, Experience & Trust
          </h2>
          <div className="w-[40px] h-[3px] bg-[#1B84C6] mx-auto" />
        </div>

        {/* Grid — 1 col on mobile, 2 on sm, 4 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0B2D4D]">
          {featuresList.map((f) => (
            <div
              key={f.id}
              className="group bg-[#0B2D4D] p-5 sm:p-6 md:p-8 flex flex-col items-start text-left hover:bg-[#1B84C6] transition-all duration-300 cursor-default relative overflow-hidden"
            >
              {/* Watermark number */}
              <span
                className="absolute top-3 right-4 font-black text-white/5 group-hover:text-white/10 transition-colors pointer-events-none"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(44px, 7vw, 70px)', lineHeight: 1 }}
              >
                {f.id.toString().padStart(2, '0')}
              </span>

              {/* Icon */}
              <div
                className="w-11 h-11 sm:w-13 sm:h-13 bg-[#1B84C6] group-hover:bg-white/20 flex items-center justify-center mb-4 sm:mb-6 transition-colors duration-300 flex-shrink-0"
                style={{ clipPath: 'polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))' }}
              >
                {f.icon}
              </div>

              <h3
                className="font-black text-white leading-tight mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(18px, 3vw, 26px)', textTransform: 'uppercase' }}
              >
                {f.title}
              </h3>
              <p className="text-[#1B84C6] group-hover:text-white/80 font-bold text-[10px] sm:text-[12px] uppercase tracking-[0.1em] mb-2 sm:mb-3 transition-colors">
                {f.subtitle}
              </p>
              <p className="text-[#5E6E82] group-hover:text-white/70 text-[12px] sm:text-[13px] font-medium leading-[160%] transition-colors">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;
