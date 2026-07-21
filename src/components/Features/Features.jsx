import React from 'react';
import { Globe, Layers, Users, Award } from 'lucide-react';
import Container from '../Container/Container';

const featuresList = [
  {
    id: 1,
    icon: <Globe size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
    title: '15+',
    subtitle: 'Years Experience',
  },
  {
    id: 2,
    icon: <Layers size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
    title: 'Premium',
    subtitle: 'Imported Products',
  },
  {
    id: 3,
    icon: <Users size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
    title: 'Trusted by',
    subtitle: 'Builders & Architects',
  },
  {
    id: 4,
    icon: <Award size={28} className="text-[#0D3B82]" strokeWidth={1.5} />,
    title: 'Wholesale',
    subtitle: 'Competitive Pricing',
  },
];

const Features = () => {
  return (
    <section className="py-10 bg-[#F7F9FC] border-b border-[#E6EDF5]">
      <Container>
        {/* Features Header */}
        <div className="text-center mb-10">
          <span className="section-tag mx-auto">Our Features</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {featuresList.map((f) => (
            <div
              key={f.id}
              className="group bg-white rounded-[18px] p-5 md:p-6 shadow-card flex flex-col items-center text-center border border-[#E6EDF5] hover:-translate-y-1 hover:shadow-premium transition-all duration-300"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-[#EAF4FF] rounded-full mb-4 group-hover:bg-[#0D3B82] transition-colors duration-300">
                <span className="group-hover:[&_svg]:text-white transition-colors duration-300">
                  {f.icon}
                </span>
              </div>
              <h3 className="text-[14px] md:text-[17px] font-semibold text-[#0F172A] mb-2">{f.title}</h3>
              <p className="text-[#64748B] text-[12px] md:text-[14px] font-medium leading-[165%]">{f.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;
