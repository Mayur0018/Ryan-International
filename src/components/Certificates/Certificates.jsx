import React from 'react';
import Container from '../Container/Container';
import { FileCheck2, BadgeCheck } from 'lucide-react';

const certs = [
  {
    id: 1,
    label: 'MSME',
    title: 'MSME Certified',
    description:
      'Recognized by the Ministry of Micro, Small & Medium Enterprises — ensuring adherence to national business standards.',
    gradient: 'from-[#0D3B82] to-[#1F5FAF]',
    accent: '#1F5FAF',
  },
  {
    id: 2,
    label: 'GST',
    title: 'GST Registered',
    description:
      'Fully compliant with the Goods & Services Tax framework, enabling transparent and legally sound transactions.',
    gradient: 'from-[#1F5FAF] to-[#2F80ED]',
    accent: '#2F80ED',
  },
  {
    id: 3,
    label: 'IEC',
    title: 'IEC Licensed',
    description:
      "Holder of an Importer-Exporter Code — licensed to import the world's finest glass products directly.",
    gradient: 'from-[#102A43] to-[#0D3B82]',
    accent: '#0D3B82',
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-[40px] md:py-[50px] bg-[#F7F9FC]">
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="section-tag mx-auto">
            <BadgeCheck size={11} />
            Trusted &amp; Verified
          </span>
          <h2 className="text-[20px] md:text-[24px] font-bold text-[#0F172A] mb-4 leading-tight">
            Our Certifications
          </h2>
          <p className="text-[#64748B] text-[14px] font-medium max-w-xl mx-auto leading-[165%]">
            We operate with the highest levels of compliance and integrity,
            fully certified by national authorities.
          </p>
        </div>

        {/* Cards */}
        <div className="flex overflow-x-auto hide-scrollbar gap-5 snap-x snap-mandatory pb-4 md:pb-0 md:grid md:grid-cols-3">
          {certs.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-[20px] shadow-card border border-[#E6EDF5] overflow-hidden min-w-[280px] sm:min-w-[320px] md:min-w-0 flex-1 snap-center flex flex-col hover:-translate-y-1 hover:shadow-premium transition-all duration-300"
            >
              {/* Gradient Banner */}
              <div className={`bg-gradient-to-br ${cert.gradient} h-[150px] flex flex-col items-center justify-center gap-3 relative overflow-hidden`}>
                {/* subtle circle decorations */}
                <div className="absolute -top-8 -right-8 w-28 h-28 bg-white/10 rounded-full" />
                <div className="absolute -bottom-10 -left-6 w-24 h-24 bg-white/5 rounded-full" />
                <FileCheck2 size={42} className="text-white opacity-90 relative z-10" strokeWidth={1.5} />
                <span className="text-white font-black text-[30px] tracking-[0.15em] relative z-10">
                  {cert.label}
                </span>
              </div>

              {/* Text */}
              <div className="p-6 flex flex-col flex-grow text-center">
                <h3 className="text-[18px] font-semibold text-[#0F172A] mb-3">{cert.title}</h3>
                <p className="text-[#64748B] text-[14px] font-medium leading-[165%]">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Certificates;
