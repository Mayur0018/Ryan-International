import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import Container from '../components/Container/Container';
import ToolCategoryCard from '../components/ToolCategoryCard/ToolCategoryCard';

import corebit1 from '../assets/Drilling Tools/Corebit/corebit-1.webp';
import corebit2 from '../assets/Drilling Tools/Corebit/corebit-2.webp';
import corebit3 from '../assets/Drilling Tools/Corebit/corebit-3.webp';
import blade1 from '../assets/Cutter Blade/blade-1.webp';

const DrillingTools = () => {
  return (
    <div className="bg-[#0B1F33] min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="w-full bg-[#04203B] py-12 md:py-16 border-b border-white/10">
        <Container>
          <div className="flex items-center gap-2 text-white/50 text-[11px] font-medium mb-5">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/#products" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <span className="text-white">Drilling Tools</span>
          </div>
          <span className="inline-block bg-[#1E5C96]/25 text-[#38BDF8] text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#38BDF8]/30 mb-4">
            Drilling Tools
          </span>
          <h1 className="text-[36px] md:text-[48px] font-bold text-white leading-tight">
            Drilling Tools
          </h1>
          <p className="text-white/65 text-[14px] font-medium mt-3 max-w-md leading-relaxed">
            Industrial-grade corebits built to international standards.
          </p>
        </Container>
      </div>

      {/* ── Back Button ── */}
      <div className="bg-[#263746] border-b border-[rgba(255,255,255,0.1)] py-3">
        <Container>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#D9E1E8] hover:text-white transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back to Home
          </Link>
        </Container>
      </div>

      {/* ── Quick Nav ── */}
      <div className="bg-[#0B1F33] border-b border-[rgba(255,255,255,0.1)] sticky top-0 z-10 shadow-sm">
        <Container>
          <div className="flex items-center gap-1 overflow-x-auto py-3">
            {[
              { id: 'vacuum-brazed-bit', label: 'Vacuum Brazed Bit' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold text-[#D9E1E8] hover:bg-[#F97316] hover:text-white transition-all border border-transparent hover:border-[#F97316]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </Container>
      </div>

      {/* ── Tool Category Sections ── */}
      <Container>
        <div className="py-10 md:py-14 flex flex-col gap-0">

          {/* Vacuum Brazed — Product 1 */}
          <ToolCategoryCard
            id="vacuum-brazed-bit"
            name="Vacuum Brazed Bit"
            headline="Vacuum Brazed Gold Diamond Drill Bit & Hole Saw Set"
            description="Heavy-duty gold-coated vacuum brazed diamond drill bit set designed for high-speed drilling and milling in hard materials. Features high-density diamond grit at the cutting ends and a durable alloy core for fast, precise cuts with minimal chipping."
            images={[corebit1]}
            flip={true}
          />

          <div className="h-px bg-[rgba(255,255,255,0.1)] my-8" />

          {/* Vacuum Brazed — Product 2 */}
          <ToolCategoryCard
            id="vacuum-brazed-bit-2"
            name="Vacuum Brazed Bit"
            headline="Vacuum Brazed Gold Diamond Drill Bit & Hole Saw Set"
            description="Heavy-duty gold-coated vacuum brazed diamond drill bit set designed for high-speed drilling and milling in hard materials. Features high-density diamond grit at the cutting ends and a durable alloy core for fast, precise cuts with minimal chipping."
            images={[corebit2]}
            flip={false}
          />

          <div className="h-px bg-[rgba(255,255,255,0.1)] my-8" />

          {/* Vacuum Brazed — Product 3 */}
          <ToolCategoryCard
            id="vacuum-brazed-bit-3"
            name="Vacuum Brazed Bit"
            headline="Vacuum Brazed Diamond Hole Saw Bit / Tile Drill Bit"
            description="High-performance vacuum brazed diamond hole saw bit engineered for fast, precise, and clean core drilling in hard materials. Designed with high-density diamond grit at the cutting edge and side cooling slots for efficient chip removal and extended tool life."
            images={[corebit3]}
            flip={true}
          />

        </div>
      </Container>

      {/* ── Contact Strip ── */}
      <div className="bg-[#263746] border-t border-[rgba(255,255,255,0.1)] py-6">
        <Container>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <p className="text-[13px] font-semibold text-white">Get in touch for pricing & custom orders:</p>
            <div className="flex min-w-0 w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-5">
              <a href="tel:+918799600155" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
                <Phone size={13} className="text-[#D9E1E8]" /> +91 8799600155
              </a>
              <a href="tel:+919510105435" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
                <Phone size={13} className="text-[#D9E1E8]" /> +91 9510105435
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex min-w-0 items-center gap-2 break-all text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
                <Mail size={13} className="text-[#D9E1E8]" /> theryan0007@gmail.com
              </a>
              <a href="http://www.theryaninternational.com" target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 break-all text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
                <Globe size={13} className="text-[#D9E1E8]" /> theryaninternational.com
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* ── Related Products ── */}
      <div className="bg-[#0B1F33] border-t border-[rgba(255,255,255,0.1)] py-10">
        <Container>
          <h3 className="text-[18px] font-bold text-white mb-6">You may also like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-lg">
            <Link
              to="/products/cutting-tools"
              className="group bg-[#263746] rounded-[14px] border border-[rgba(255,255,255,0.1)] overflow-hidden flex gap-4 items-center p-4 hover:border-[#F47B20]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0 bg-[#0B1F33] flex items-center justify-center p-1">
                <img
                  src={blade1}
                  alt="Cutting Tools"
                  width="90"
                  height="70"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D9E1E8] bg-[rgba(255,255,255,0.1)] px-2 py-0.5 rounded-full">Blades</span>
                <h4 className="text-[15px] font-semibold text-white mt-1">Cutting Tools</h4>
                <p className="text-[#D9E1E8] text-[12px] font-medium mt-0.5">Granite, Marble & Sandstone</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#D9E1E8] rotate-180 group-hover:text-white transition-colors shrink-0" />
            </Link>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default DrillingTools;
