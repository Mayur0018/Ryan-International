import React from 'react';
import { Globe, Layers, Users, Award } from 'lucide-react';
import Container from '../Container/Container';

const FeatureStrip = () => {
  const features = [
    {
      id: 1,
      icon: <Globe size={26} className="text-white" strokeWidth={1.5} />,
      title: "15+",
      description: "Years Experience"
    },
    {
      id: 2,
      icon: <Layers size={26} className="text-white" strokeWidth={1.5} />,
      title: "Premium",
      description: "Imported Products"
    },
    {
      id: 3,
      icon: <Users size={26} className="text-white" strokeWidth={1.5} />,
      title: "Trusted by",
      description: "Builders & Architects"
    },
    {
      id: 4,
      icon: <Award size={26} className="text-white" strokeWidth={1.5} />,
      title: "Wholesale",
      description: "Competitive Pricing"
    }
  ];

  return (
    <div className="relative w-full z-20 bg-[#111111]" style={{ marginTop: '-1px' }}>
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={item.id}
              className={`flex items-center gap-4 px-6 py-6 lg:py-8 border-r border-[#2A2A2A] last:border-r-0 group hover:bg-[#FF675B] transition-all duration-300 cursor-default
                ${index % 2 === 0 ? 'border-b lg:border-b-0 border-[#2A2A2A]' : 'border-b lg:border-b-0 border-[#2A2A2A]'}
              `}
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#FF675B] group-hover:bg-white/20 transition-colors duration-300 flex-shrink-0"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
              >
                {item.icon}
              </div>
              <div className="flex flex-col">
                <span
                  className="font-black text-white leading-none mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '22px' }}
                >
                  {item.title}
                </span>
                <span className="text-[12px] font-medium text-[#AAAAAA] group-hover:text-white/80 transition-colors uppercase tracking-[0.08em]">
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
