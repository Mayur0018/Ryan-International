import React from 'react';
import Container from '../Container/Container';
import { FileCheck2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

import msmePdf from '../../assets/Udyam Certificate-Ryan.pdf';
import gstPdf from '../../assets/GST Certificate-Ryan.pdf';
import iecPdf from '../../assets/IEC Certificate-Ryan.pdf';

const certs = [
  {
    id: 1,
    label: 'MSME',
    title: 'MSME Certified',
    description: 'Recognized by the Ministry of Micro, Small & Medium Enterprises — ensuring adherence to national business standards.',
    pdf: msmePdf,
  },
  {
    id: 2,
    label: 'GST',
    title: 'GST Registered',
    description: 'Fully compliant with the Goods & Services Tax framework, enabling transparent and legally sound transactions.',
    pdf: gstPdf,
  },
  {

    id: 3,
    label: 'IEC',
    title: 'IEC Licensed',
    description: "Holder of an Importer-Exporter Code â€” licensed to import the world's finest glass products directly.",
    pdf: iecPdf,
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-16 md:py-24 bg-[#0B1F33]">
      <Container>
        {/* Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[rgba(255,255,255,0.2)]" />
            <span className="text-[13px] font-bold text-[#F47B20] uppercase tracking-[0.15em]">
              Trusted & Verified
            </span>
            <div className="w-12 h-[1px] bg-[rgba(255,255,255,0.2)]" />
          </div>
          <h2
            className="font-bold text-white leading-tight mb-4 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px]"
          >
            Our <span className="text-[#F47B20]">Certifications</span>
          </h2>
          <p className="text-[#D9E1E8] text-[14px] sm:text-[15px] font-medium max-w-2xl mx-auto leading-[1.7]">
            We operate with the highest levels of compliance and integrity, fully certified by national authorities to ensure secure and transparent business.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {certs.map((cert, index) => (
            <motion.a
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
              key={cert.id}
              href={cert.pdf}
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col bg-[#263746] border border-[rgba(255,255,255,0.05)] shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:-translate-y-1 rounded-xl p-8 transition-all duration-300"
              style={{ textDecoration: 'none' }}
            >
              <div className="absolute top-0 left-0 w-full h-[4px] bg-[#F47B20] opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Icon + Label row */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-14 h-14 bg-[#0B1F33] group-hover:bg-[#E06A17] flex items-center justify-center flex-shrink-0 transition-colors duration-300 rounded-lg border border-[rgba(255,255,255,0.03)]"
                >
                  <FileCheck2 size={24} className="text-[#F47B20] group-hover:text-white transition-colors" strokeWidth={2.5} />
                </div>
                <span
                  className="font-bold text-white text-[24px] sm:text-[26px] md:text-[28px]"
                >
                  {cert.label}
                </span>
              </div>

              <h3
                className="font-bold text-white leading-tight mb-3 text-[18px] sm:text-[19px] md:text-[20px]"
              >
                {cert.title}
            </h3>
              <p className="text-[#D9E1E8] text-[13px] sm:text-[14px] font-medium leading-[1.6] mb-8 flex-grow">
                {cert.description}
              </p>

              <div className="mt-auto flex items-center gap-2 text-[#F47B20] font-bold text-[12px] uppercase tracking-[0.1em]">
                View Certificate <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Certificates;
