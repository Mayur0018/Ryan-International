import React from 'react';
import { Globe, Layers, Users, Award } from 'lucide-react';
import Container from '../Container/Container';

const featuresList = [
  {
    id: 1,
    icon: <Globe size={32} className="text-white" strokeWidth={1.5} />,
    title: '15+',
    subtitle: 'Years Experience',
    description: 'Over a decade and a half of excellence in the glass and industrial tools industry.',
  },
  {
    id: 2,
    icon: <Layers size={32} className="text-white" strokeWidth={1.5} />,
    title: 'Premium',
    subtitle: 'Imported Products',
    description: 'Directly sourced from world-class manufacturers ensuring top-tier quality.',
  },
  {
    id: 3,
    icon: <Users size={32} className="text-white" strokeWidth={1.5} />,
    title: 'Trusted by',
    subtitle: 'Builders & Architects',
    description: 'Preferred partner for construction professionals and architectural firms.',
  },
  {
    id: 4,
    icon: <Award size={32} className="text-white" strokeWidth={1.5} />,
    title: 'Wholesale',
    subtitle: 'Competitive Pricing',
    description: 'Best value pricing that never compromises on product quality or service.',
  },
];

const Features = () => {
  return (
    <section id="services" className="py-[60px] md:py-[80px] bg-[#111111] relative overflow-hidden">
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
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#FF675B]" />
            <span className="text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.2em]">
              Our Features
            </span>
            <div className="w-8 h-[2px] bg-[#FF675B]" />
          </div>
          <h2
            className="font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', textTransform: 'uppercase' }}
          >
            Built on Accuracy, Experience & Trust
          </h2>
          <div className="w-[50px] h-[3px] bg-[#FF675B] mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#2A2A2A]">
          {featuresList.map((f) => (
            <div
              key={f.id}
              className="group bg-[#1A1A1A] p-8 flex flex-col items-start text-left hover:bg-[#FF675B] transition-all duration-400 cursor-default relative overflow-hidden"
            >
              {/* Large number watermark */}
              <span
                className="absolute top-4 right-4 font-black text-white/5 group-hover:text-white/10 transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '70px', lineHeight: 1 }}
              >
                {f.id.toString().padStart(2, '0')}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 bg-[#FF675B] group-hover:bg-white/20 flex items-center justify-center mb-6 transition-colors duration-300 flex-shrink-0"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
              >
                {f.icon}
              </div>

              <h3
                className="font-black text-white leading-tight mb-1"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '26px', textTransform: 'uppercase' }}
              >
                {f.title}
              </h3>
              <p className="text-[#FF675B] group-hover:text-white/80 font-bold text-[12px] uppercase tracking-[0.12em] mb-3 transition-colors">
                {f.subtitle}
              </p>
              <p className="text-[#777777] group-hover:text-white/70 text-[13px] font-medium leading-[165%] transition-colors">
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
