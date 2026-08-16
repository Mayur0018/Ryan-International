import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';

import blade1 from '../assets/Cutter Blade/blade-1.png';
import blade2 from '../assets/Cutter Blade/blade-2.png';
import blade3 from '../assets/Cutter Blade/blade-3.png';
import blade4 from '../assets/Cutter Blade/blade-4.png';
import blade5 from '../assets/Cutter Blade/blade-5.png';
import blade6 from '../assets/Cutter Blade/blade-6.jpeg';
import blade7 from '../assets/Cutter Blade/blade-7.jpeg';
import blade8 from '../assets/Cutter Blade/blade-8.jpeg';
import blade9 from '../assets/Cutter Blade/blade-9.jpeg';
import blade10 from '../assets/Cutter Blade/blade-10.jpeg';
import coredrillImg from '../assets/Drilling Tools/Coredrill bit/coredrill-bit-1.jpeg';

const specs = [
  { label: 'Material', value: 'Premium Diamond Segment' },
  { label: 'Application', value: 'Granite, Marble & Sandstone' },
  { label: 'Operation', value: 'Dry & Wet Cutting' },
  { label: 'Standard', value: 'International Industrial Standards' },
];

const features = [
  'This product is widely used for cutting and non-destructive grooving on marble, granite, ceramic tiles, concrete, decorative material, used on manual cutting machine.',
  'Better cutting sharpness and trimming efficiency.',
  'The blade is good in sharpness and efficiency at the process of cutting, meanwhile it has a long lifespan.',
  'Excellent comprehensive cutting performance.',
  'Application: Granite, Marble & Sandstone.',
];

const gallery = [
  blade1,
  blade2,
  blade3,
  blade4,
  blade5,
  blade6,
  blade7,
  blade8,
  blade9,
  blade10,
];

const CuttingTools = () => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="bg-[#0B1F33] min-h-screen">

      {/* â”€â”€ Hero Banner â”€â”€ */}
      <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden">
        <img
          src={blade3}
          alt="Cutting Tools Banner"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F47B20]/90 via-[#F47B20]/70 to-[#F47B20]/30" />
        <div className="absolute inset-0 flex flex-col justify-center">
          <Container>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/60 text-[12px] font-medium mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link to="/#products" className="hover:text-white transition-colors">Products</Link>
              <span>/</span>
              <span className="text-white">Cutting Tools</span>
            </div>
            <span className="inline-block bg-white/15 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/30 mb-3">
              Blades & Tools
            </span>
            <h1 className="text-[32px] md:text-[44px] font-bold text-white leading-tight">
              Cutting Tools
            </h1>
            <p className="text-white/75 text-[14px] font-medium mt-2 max-w-md">
              Cutting-edge diamond blades engineered for precision and long lifespan.
            </p>
          </Container>
        </div>
      </div>

      {/* â”€â”€ Back Button â”€â”€ */}
      <div className="bg-[#263746] border-b border-[rgba(255,255,255,0.1)] py-3">
        <Container>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F47B20] hover:text-white transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back to Home
          </Link>
        </Container>
      </div>

      {/* â”€â”€ Main Content â”€â”€ */}
      <Container>
        <div className="py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* Left: Gallery */}
            <div className="flex flex-col gap-4">
              {/* Main image */}
              <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] bg-[#263746] flex items-center justify-center p-4">
                <img
                  src={gallery[selectedImage]}
                  alt="Cutting Tools Main"
                  className="w-full h-full object-contain transition-opacity duration-300"
                />
              </div>
              {/* Thumbnail grid */}
              <div className="grid grid-cols-5 gap-3">
                {gallery.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square rounded-[10px] overflow-hidden border bg-[#263746] transition-all duration-300 cursor-pointer ${
                      selectedImage === i 
                        ? 'border-[#F47B20] ring-2 ring-[#F47B20]/20 opacity-100' 
                        : 'border-[rgba(255,255,255,0.1)] hover:border-[#F47B20]/40 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Cutting Tool ${i + 1}`} className="w-full h-full object-contain p-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Details */}
            <div className="flex flex-col">
              <span className="section-tag w-fit mb-3">Cutting Tools</span>
              <h2 className="text-[24px] md:text-[30px] font-bold text-white mb-2 leading-tight">
                Cutting-Edge Granite & Marble Tools
              </h2>
              <p className="text-[#F47B20] font-semibold text-[13px] mb-6 uppercase tracking-wide">
                www.theryaninternational.com
              </p>

              {/* Key Features */}
              <div className="bg-[#263746] rounded-[14px] border border-[rgba(255,255,255,0.1)] p-5 mb-6">
                <h3 className="text-[14px] font-bold text-white uppercase tracking-wider mb-4">
                  Key Features
                </h3>
                <ul className="flex flex-col gap-3">
                  {features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#D9E1E8] text-[13px] font-medium leading-[160%]">
                      <CheckCircle2 size={15} className="text-[#16A34A] shrink-0 mt-[2px]" strokeWidth={2.5} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specs Table */}
              <div className="rounded-[14px] border border-[rgba(255,255,255,0.1)] overflow-hidden mb-8">
                <table className="w-full text-[13px]">
                  <tbody>
                    {specs.map((spec, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-[#0B1F33]' : 'bg-[#263746]'}>
                        <td className="px-4 py-3 font-semibold text-white w-[38%] border-r border-[rgba(255,255,255,0.1)]">
                          {spec.label}
                        </td>
                        <td className="px-4 py-3 text-[#D9E1E8] font-medium">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+918799600155" className="flex-1">
                  <Button variant="primary" showArrow className="w-full">
                    <Phone size={15} strokeWidth={2} /> Enquire Now
                  </Button>
                </a>
                <a href="mailto:theryan0007@gmail.com" className="flex-1">
                  <Button variant="secondary" className="w-full">
                    <Mail size={15} strokeWidth={2} /> Send Email
                  </Button>
                </a>
              </div>

              {/* Contact strip */}
              <div className="mt-5 flex flex-wrap items-center gap-4 pt-5 border-t border-[rgba(255,255,255,0.1)]">
                <a href="tel:+918799600155" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-[#F47B20] transition-colors font-medium">
                  <Phone size={13} className="text-[#F47B20]" /> +91 8799600155
                </a>
                <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-[#F47B20] transition-colors font-medium">
                  <Mail size={13} className="text-[#F47B20]" /> theryan0007@gmail.com
                </a>
                <a href="http://www.theryaninternational.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-[#F47B20] transition-colors font-medium">
                  <Globe size={13} className="text-[#F47B20]" /> theryaninternational.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* â”€â”€ Related Products â”€â”€ */}
      <div className="bg-[#263746] border-t border-[rgba(255,255,255,0.1)] py-10">
        <Container>
          <h3 className="text-[18px] font-bold text-white mb-6">You may also like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-lg">
            <Link
              to="/products/drilling-tools"
              className="group bg-[#0B1F33] rounded-[14px] border border-[rgba(255,255,255,0.1)] overflow-hidden flex gap-4 items-center p-4 hover:border-[#F47B20]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0">
                <img
                  src={coredrillImg}
                  alt="Drilling Tools"
                  className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F47B20] bg-[#F47B20]/10 px-2 py-0.5 rounded-full">Tools</span>
                <h4 className="text-[15px] font-semibold text-white mt-1">Drilling Tools</h4>
                <p className="text-[#D9E1E8] text-[12px] font-medium mt-0.5">6.5mm â€“ 75mm & 2" â€“ 8" Corebits</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#D9E1E8] rotate-180 group-hover:text-[#F47B20] transition-colors shrink-0" />
            </Link>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default CuttingTools;
