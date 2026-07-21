import React from 'react';
import Container from '../Container/Container';
import { FileCheck2 } from 'lucide-react';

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
    description: "Holder of an Importer-Exporter Code — licensed to import the world's finest glass products directly.",
    pdf: iecPdf,
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-10 sm:py-14 md:py-[70px] bg-[#0B2D4D] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 60px)` }}
      />

      <Container className="relative z-10">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px] bg-[#1B84C6]" />
            <span className="text-[10px] sm:text-[12px] font-bold text-[#1B84C6] uppercase tracking-[0.18em]">
              Trusted & Verified
            </span>
            <div className="w-6 h-[2px] bg-[#1B84C6]" />
          </div>
          <h2
            className="font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(22px, 5vw, 44px)', textTransform: 'uppercase' }}
          >
            Our Certifications
          </h2>
          <div className="w-[40px] h-[3px] bg-[#1B84C6] mx-auto mb-3" />
          <p className="text-[#5E6E82] text-[12px] sm:text-[14px] font-medium max-w-xl mx-auto leading-[165%]">
            We operate with the highest levels of compliance and integrity, fully certified by national authorities.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0B2D4D]">
          {certs.map((cert) => (
            <a
              key={cert.id}
              href={cert.pdf}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden flex flex-col bg-[#0B2D4D] hover:bg-[#1B84C6] transition-all duration-300 industrial-card cursor-pointer"
              style={{ borderBottom: 'none', textDecoration: 'none' }}
            >
              <div className="h-[3px] sm:h-[4px] bg-[#1B84C6] group-hover:bg-white/30 transition-colors w-full" />

              <div className="p-5 sm:p-6 md:p-8 flex flex-col items-start flex-grow">
                {/* Icon + Label row */}
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div
                    className="w-11 h-11 sm:w-14 sm:h-14 bg-[#1B84C6] group-hover:bg-white/20 flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))' }}
                  >
                    <FileCheck2 size={22} className="text-white" strokeWidth={1.5} />
                  </div>
                  <span
                    className="font-black text-white leading-none"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px, 5vw, 40px)', letterSpacing: '0.1em' }}
                  >
                    {cert.label}
                  </span>
                </div>

                <h3
                  className="font-black text-white leading-tight mb-2 sm:mb-3"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(17px, 3vw, 22px)', textTransform: 'uppercase' }}
                >
                  {cert.title}
                </h3>
                <p className="text-[#5E6E82] group-hover:text-white/70 text-[12px] sm:text-[13px] font-medium leading-[160%] transition-colors mb-4">
                  {cert.description}
                </p>

                <div className="mt-auto pt-2 flex items-center gap-2 text-[#5E6E82] group-hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider">
                  View Certificate <span className="text-[14px]">→</span>
                </div>
              </div>

              <span
                className="absolute bottom-2 right-4 font-black text-white/5 group-hover:text-white/10 transition-colors pointer-events-none"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(50px, 8vw, 80px)', lineHeight: 1 }}
              >
                {cert.id.toString().padStart(2, '0')}
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Certificates;
