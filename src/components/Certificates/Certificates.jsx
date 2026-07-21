import React from 'react';
import Container from '../Container/Container';
import { FileCheck2 } from 'lucide-react';

const certs = [
  {
    id: 1,
    label: 'MSME',
    title: 'MSME Certified',
    description:
      'Recognized by the Ministry of Micro, Small & Medium Enterprises — ensuring adherence to national business standards.',
  },
  {
    id: 2,
    label: 'GST',
    title: 'GST Registered',
    description:
      'Fully compliant with the Goods & Services Tax framework, enabling transparent and legally sound transactions.',
  },
  {
    id: 3,
    label: 'IEC',
    title: 'IEC Licensed',
    description:
      "Holder of an Importer-Exporter Code — licensed to import the world's finest glass products directly.",
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-[60px] md:py-[80px] bg-[#111111] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 60px)`,
        }}
      />

      <Container className="relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#FF675B]" />
            <span className="text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.2em]">
              Trusted & Verified
            </span>
            <div className="w-8 h-[2px] bg-[#FF675B]" />
          </div>
          <h2
            className="font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', textTransform: 'uppercase' }}
          >
            Our Certifications
          </h2>
          <div className="w-[50px] h-[3px] bg-[#FF675B] mx-auto mb-4" />
          <p className="text-[#777777] text-[14px] font-medium max-w-xl mx-auto leading-[165%]">
            We operate with the highest levels of compliance and integrity,
            fully certified by national authorities.
          </p>
        </div>

        {/* Cards */}
        <div className="flex overflow-x-auto hide-scrollbar gap-0 snap-x snap-mandatory pb-4 md:pb-0 md:grid md:grid-cols-3 border border-[#2A2A2A]">
          {certs.map((cert, index) => (
            <div
              key={cert.id}
              className="group relative overflow-hidden min-w-[280px] sm:min-w-[320px] md:min-w-0 flex-1 snap-center flex flex-col bg-[#1A1A1A] border-r border-[#2A2A2A] last:border-r-0 hover:bg-[#FF675B] transition-all duration-400 industrial-card"
              style={{ borderBottom: 'none' }}
            >
              {/* Top accent line */}
              <div className="h-[4px] bg-[#FF675B] group-hover:bg-white/30 transition-colors w-full" />

              {/* Main Content */}
              <div className="p-8 flex flex-col items-start flex-grow">
                {/* Icon + Label */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-[#FF675B] group-hover:bg-white/20 flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                  >
                    <FileCheck2 size={28} className="text-white" strokeWidth={1.5} />
                  </div>
                  <span
                    className="font-black text-white leading-none"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '40px', letterSpacing: '0.1em' }}
                  >
                    {cert.label}
                  </span>
                </div>

                <h3
                  className="font-black text-white leading-tight mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '22px', textTransform: 'uppercase' }}
                >
                  {cert.title}
                </h3>
                <p className="text-[#777777] group-hover:text-white/70 text-[13px] font-medium leading-[165%] transition-colors">
                  {cert.description}
                </p>
              </div>

              {/* Large watermark number */}
              <span
                className="absolute bottom-4 right-5 font-black text-white/5 group-hover:text-white/10 transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '80px', lineHeight: 1 }}
              >
                {cert.id.toString().padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Certificates;
