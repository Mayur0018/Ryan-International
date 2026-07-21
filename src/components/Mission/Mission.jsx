import React from 'react';
import { Target, Compass } from 'lucide-react';

const Mission = () => {
  const items = [
    {
      icon: <Target size={20} className="text-white" />,
      title: 'Our Mission',
      body: 'We aim to empower builders, architects, and retailers with innovative materials that enhance modern living spaces. Committed to reliability, transparency, and excellence in every transaction.',
    },
    {
      icon: <Compass size={20} className="text-white" />,
      title: 'Our Vision',
      body: 'To be the industry leader recognized for excellence, innovation, and sustainable practices in the global glass and industrial tools market.',
    },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      {items.map((item) => (
        <div
          key={item.title}
          className="group bg-white p-5 flex gap-4 items-start border-l-4 border-[#FF675B] hover:bg-[#111111] transition-all duration-300"
          style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
        >
          <div className="w-10 h-10 bg-[#FF675B] flex items-center justify-center flex-shrink-0 group-hover:bg-white transition-colors duration-300">
            <span className="group-hover:[&_svg]:text-[#FF675B] transition-colors duration-300">
              {item.icon}
            </span>
          </div>
          <div>
            <h4
              className="font-black text-[#111111] group-hover:text-white mb-2 transition-colors duration-300 uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '18px' }}
            >
              {item.title}
            </h4>
            <p className="text-[#777777] group-hover:text-[#AAAAAA] text-[13px] font-medium leading-[165%] transition-colors duration-300">
              {item.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Mission;
