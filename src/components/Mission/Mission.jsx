import React from 'react';
import { Target, Compass } from 'lucide-react';

const Mission = () => {
  const items = [
    {
      icon: <Target size={22} className="text-[#0D3B82]" />,
      title: 'Our Mission',
      body: 'we aim to empower builders, architects, and retailers with innovative materials that enhance modern living spaces. We are committed to reliability, transparency, and excellence in every transaction.',
    },
    {
      icon: <Compass size={22} className="text-[#0D3B82]" />,
      title: 'Our Vision',
      body: 'To be the industry leader recognized for excellence, innovation, and sustainable practices in the global glass market.',
    },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      {items.map((item) => (
        <div
          key={item.title}
          className="group bg-white p-5 rounded-[18px] shadow-card border border-[#E6EDF5] flex gap-4 items-start hover:border-[#C3DEFF] transition-colors duration-200"
        >
          <div className="w-10 h-10 flex items-center justify-center bg-[#EAF4FF] rounded-full shrink-0 group-hover:bg-[#0D3B82] transition-colors duration-200">
            <span className="group-hover:[&_svg]:text-white transition-colors duration-200">
              {item.icon}
            </span>
          </div>
          <div>
            <h4 className="text-[14px] font-semibold text-[#0F172A] mb-1">{item.title}</h4>
            <p className="text-[#64748B] text-[14px] font-medium leading-[165%]">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Mission;
