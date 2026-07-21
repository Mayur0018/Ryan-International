import React from 'react';
import { Globe, Layers, Users, Award } from 'lucide-react';
import Container from '../Container/Container';

const FeatureStrip = () => {
  const features = [
    { id: 1, icon: <Globe size={22} className="text-white" strokeWidth={1.5} />, title: "15+", description: "Years Experience" },
    { id: 2, icon: <Layers size={22} className="text-white" strokeWidth={1.5} />, title: "Premium", description: "Imported Products" },
    { id: 3, icon: <Users size={22} className="text-white" strokeWidth={1.5} />, title: "Trusted by", description: "Builders & Architects" },
    { id: 4, icon: <Award size={22} className="text-white" strokeWidth={1.5} />, title: "Wholesale", description: "Competitive Pricing" },
  ];

  return (
    <div className="relative w-full z-20 bg-[#0B2D4D]">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-7 border-r border-[#2A2A2A] group hover:bg-[#1B84C6] transition-all duration-300 cursor-default
                ${index < 2 ? 'border-b lg:border-b-0 border-[#2A2A2A]' : ''}
                ${(index + 1) % 2 === 0 ? 'lg:border-r border-r-0' : ''}
                ${index === features.length - 1 ? 'border-r-0' : ''}
              `}
            >
              <div
                className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center bg-[#1B84C6] group-hover:bg-white/20 transition-colors duration-300 flex-shrink-0"
                style={{ clipPath: 'polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))' }}
              >
                {item.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span
                  className="font-black text-white leading-none mb-0.5 truncate"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(15px, 2.5vw, 22px)' }}
                >
                  {item.title}
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium text-[#5E6E82] group-hover:text-white/80 transition-colors uppercase tracking-[0.06em] leading-tight">
                  {item.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default FeatureStrip;
