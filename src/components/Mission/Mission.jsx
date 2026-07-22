import React from 'react';
import { Target, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

const Mission = () => {
  const items = [
    {
      icon: <Target size={20} className="text-white" strokeWidth={2} />,
      title: 'Our Mission',
      body: 'we aim to empower builders, architects, and retailers with innovative materials that enhance modern living spaces. We are committed to reliability, transparency, and excellence in every transaction.',
    },
    {
      icon: <Compass size={20} className="text-white" strokeWidth={2} />,
      title: 'Good Quality',
      body: 'We source glass and drilling cutting tools from trusted global manufacturers to ensure clarity, strength, and durability. We take pride in offering glass products that meet the highest international standards of clarity, strength, and durability Whether for residential interiors or large-scale commercial projects, our products deliver unmatched performance and aesthetic appeal.',
    },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
          className="group premium-card p-5 sm:p-6 flex gap-4 items-start border-l-4 border-l-[#38BDF8] hover:bg-[rgba(255,255,255,0.02)] transition-all duration-300 rounded-lg shadow-md"
        >
          <div className="w-10 h-10 bg-[rgba(56,189,248,0.2)] flex items-center justify-center flex-shrink-0 group-hover:bg-[#38BDF8] rounded-md transition-colors duration-300">
            <span className="group-hover:[&_svg]:text-[#081B2E] transition-colors duration-300 text-[#38BDF8]">
              {item.icon}
            </span>
          </div>
          <div>
            <h4
              className="font-bold text-white group-hover:text-[#38BDF8] mb-1.5 transition-colors duration-300 uppercase text-[16px] sm:text-[18px] md:text-[20px]"
            >
              {item.title}
            </h4>
            <p className="text-[#9FB3C8] group-hover:text-[#D6E4F0] text-[13px] sm:text-[14px] font-medium leading-[1.6] transition-colors duration-300">
              {item.body}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Mission;
