import React from 'react';
import { Globe, Layers, Users, Award } from 'lucide-react';
import Container from '../Container/Container';

const FeatureStrip = () => {
  const features = [
    {
      id: 1,
      icon: <Globe size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
      title: "15+",
      description: "Years Experience"
    },
    {
      id: 2,
      icon: <Layers size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
      title: "Premium",
      description: "Imported Products"
    },
    {
      id: 3,
      icon: <Users size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
      title: "Trusted by",
      description: "Builders & Architects"
    },
    {
      id: 4,
      icon: <Award size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
      title: "Wholesale",
      description: "Competitive Pricing"
    }
  ];

  return (
    <div className="relative w-full -mt-[44px] z-20 mb-16">
      <Container>
        <div className="bg-white rounded-[16px] shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-[#E6EDF5] px-6 py-6 lg:py-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0">
          {features.map((item, index) => (
            <React.Fragment key={item.id}>
              <div className="flex items-center justify-center lg:justify-start gap-4 w-full lg:w-auto px-2 lg:px-4 group">
                <div className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-[#0D3B82] bg-white text-[#0D3B82] group-hover:bg-[#0D3B82] group-hover:text-white transition-colors shrink-0">
                  {item.icon}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[18px] lg:text-[20px] font-bold text-[#0F172A] leading-tight mb-0.5">
                    {item.title}
                  </span>
                  <span className="text-[14px] font-medium text-[#64748B]">
                    {item.description}
                  </span>
                </div>
              </div>
              
              {/* Divider - Hidden on mobile, visible on lg screens */}
              {index < features.length - 1 && (
                <div className="hidden lg:block w-px h-[50px] bg-[#E6EDF5]" />
              )}
              {/* Horizontal Divider - Visible on mobile, hidden on lg screens */}
              {index < features.length - 1 && (
                <div className="block lg:hidden w-full h-px bg-[#E6EDF5]" />
              )}
            </React.Fragment>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default FeatureStrip;
