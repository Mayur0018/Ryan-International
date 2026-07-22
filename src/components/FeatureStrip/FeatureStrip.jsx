import React from 'react';
import { ShieldCheck, Target, Globe, Headphones } from 'lucide-react';
import Container from '../Container/Container';
import { motion } from 'framer-motion';

const FeatureStrip = () => {
  const features = [
    { 
      id: 1, 
      icon: <ShieldCheck size={28} className="text-white" strokeWidth={1.5} />, 
      title: "Premium Quality", 
      description: "High-grade materials for long-lasting performance." 
    },
    { 
      id: 2, 
      icon: <Target size={28} className="text-white" strokeWidth={1.5} />, 
      title: "Precision Engineered", 
      description: "Advanced technology for accurate results." 
    },
    { 
      id: 3, 
      icon: <Globe size={28} className="text-white" strokeWidth={1.5} />, 
      title: "Trusted Worldwide", 
      description: "Delivering excellence across the globe." 
    },
    { 
      id: 4, 
      icon: <Headphones size={28} className="text-white" strokeWidth={1.5} />, 
      title: "Expert Support", 
      description: "We are here to help you at every step." 
    },
  ];

  return (
    <div className="relative w-full z-20 bg-[#04203B] border-y border-[rgba(255,255,255,0.05)]">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
              className={`flex items-start gap-4 px-6 sm:px-8 py-8 lg:py-10 border-[rgba(255,255,255,0.1)] group hover:bg-[rgba(255,255,255,0.03)] transition-all duration-300
                ${index < 2 ? 'border-b lg:border-b-0' : ''}
                ${index === 0 || index === 2 ? 'sm:border-r' : ''}
                ${index !== 3 ? 'lg:border-r' : ''}
              `}
            >
              <div
                className="w-12 h-12 flex flex-col items-center justify-center bg-transparent rounded-full border border-[rgba(255,255,255,0.2)] flex-shrink-0"
              >
                {item.icon}
              </div>
              <div className="flex flex-col min-w-0 mt-1">
                <span
                  className="font-bold text-white text-[15px] mb-2 leading-tight"
                >
                  {item.title}
                </span>
                <span className="text-[13px] font-medium text-[#94A3B8] leading-[1.5]">
                  {item.description}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default FeatureStrip;
