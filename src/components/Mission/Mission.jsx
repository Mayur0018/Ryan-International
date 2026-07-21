import React from 'react';
import { Target, Compass } from 'lucide-react';

const Mission = () => {
  const items = [
    {
      icon: <Target size={18} className="text-white" />,
      title: 'Our Mission',
      body: 'We aim to empower builders, architects, and retailers with innovative materials that enhance modern living spaces. Committed to reliability, transparency, and excellence in every transaction.',
    },
    {
      icon: <Compass size={18} className="text-white" />,
      title: 'Our Vision',
      body: 'To be the industry leader recognized for excellence, innovation, and sustainable practices in the global glass and industrial tools market.',
    },
  ];

  return (
    <div className="flex flex-col gap-3 w-full">
      {items.map((item) => (
        <div
          key={item.title}
          className="group bg-white p-4 sm:p-5 flex gap-3 sm:gap-4 items-start border-l-4 border-[#1B84C6] hover:bg-[#0B2D4D] transition-all duration-300"
          style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
        >
          <div className="w-9 h-9 bg-[#1B84C6] flex items-center justify-center flex-shrink-0 group-hover:bg-white transition-colors duration-300">
            <span className="group-hover:[&_svg]:text-[#1B84C6] transition-colors duration-300">
              {item.icon}
            </span>
          </div>
          <div>
            <h4
              className="font-black text-[#0A2239] group-hover:text-white mb-1 transition-colors duration-300 uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(15px, 2.5vw, 18px)' }}
            >
              {item.title}
            </h4>
            <p className="text-[#5E6E82] group-hover:text-[#5E6E82] text-[12px] sm:text-[13px] font-medium leading-[160%] transition-colors duration-300">
              {item.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Mission;
