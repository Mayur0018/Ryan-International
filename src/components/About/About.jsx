import React from 'react';
import { ArrowRight, Users, Globe, Award, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { id: 1, icon: <Users size={24} className="text-[#1E5C96]" strokeWidth={2} />, value: '500+', label: 'Happy Clients' },
  { id: 2, icon: <Globe size={24} className="text-[#1E5C96]" strokeWidth={2} />, value: '25+', label: 'Countries Served' },
  { id: 3, icon: <Award size={24} className="text-[#1E5C96]" strokeWidth={2} />, value: '15+', label: 'Years of Experience' },
  { id: 4, icon: <Package size={24} className="text-[#1E5C96]" strokeWidth={2} />, value: '1000+', label: 'Products' },
];

const About = () => {
  return (
    <section id="about" className="w-full flex flex-col lg:flex-row">
      
      {/* ——— Left: Content (Dark) ——— */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full lg:w-1/2 bg-[#04203B] py-16 md:py-24 px-6 sm:px-12 lg:px-20 xl:px-32 flex flex-col justify-center"
      >
        <div className="flex items-center gap-4 mb-6">
          <span className="text-[13px] font-bold text-[#38BDF8] uppercase tracking-[0.15em]">
            ABOUT US
          </span>
          <div className="w-12 h-[1px] bg-[#38BDF8]" />
        </div>
        
        <h2
          className="font-bold text-white leading-[1.15] mb-8 text-[32px] sm:text-[36px] md:text-[40px] lg:text-[44px]"
        >
          Connecting Businesses <br className="hidden lg:block" />
          <span className="text-[#38BDF8]">Across Global Markets</span>
        </h2>
        
        <p className="text-[#94A3B8] text-[14px] md:text-[15px] leading-[1.7] mb-4 max-w-[500px]">
          RYAN INTERNATIONAL is a professionally managed international trading and logistics company focused on connecting businesses across global markets. We provide reliable solutions for import, export, international trade, shipping, logistics, and customs clearance, helping businesses move goods efficiently and confidently across borders.
        </p>
        <p className="text-[#94A3B8] text-[14px] md:text-[15px] leading-[1.7] mb-10 max-w-[500px]">
          With a strong focus on coordination, documentation, timely execution, and customer service, we work to simplify the complexities of international trade and provide a smooth end-to-end experience.
        </p>

        <button className="flex items-center gap-3 bg-[#F97316] text-white font-bold text-[13px] uppercase tracking-wider py-4 px-8 rounded-md w-fit hover:bg-[#EA580C] hover:shadow-lg transition-all">
          Know More About Us <ArrowRight size={16} strokeWidth={2.5} className="text-white" />
        </button>
      </motion.div>

      {/* ——— Right: Stats (Light) ——— */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="w-full lg:w-1/2 bg-[#F1F5F9] py-16 md:py-24 px-6 sm:px-12 lg:px-20 xl:px-24 flex items-center justify-center border-l border-[rgba(0,0,0,0.05)]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-[600px]">
          {stats.map((stat) => (
            <div 
              key={stat.id} 
              className="bg-white p-8 rounded-xl flex flex-col items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-[#EEF5FB] flex items-center justify-center mb-5 border border-[rgba(0,0,0,0.03)]">
                {stat.icon}
              </div>
              <h3 className="text-[#0A2746] font-bold text-[28px] md:text-[32px] leading-none mb-2">
                {stat.value}
              </h3>
              <p className="text-[#1E5C96] font-medium text-[14px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

    </section>
  );
};

export default About;
