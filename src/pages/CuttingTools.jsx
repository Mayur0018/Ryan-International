import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import Container from '../components/Container/Container';
import ToolCategoryCard from '../components/ToolCategoryCard/ToolCategoryCard';

import blade1 from '../assets/Cutter Blade/blade-1.png';
import blade2 from '../assets/Cutter Blade/blade-2.png';
import blade3 from '../assets/Cutter Blade/blade-3.png';
import blade4 from '../assets/Cutter Blade/blade-4.jpeg';
import blade5 from '../assets/Cutter Blade/blade-5.jpeg';
import polishingPadImg from '../assets/Cutter Blade/POLISHING PAD.jpeg';
import corebitSegment1 from '../assets/Drilling Tools/Corebit segment/corebit-segment-1.jpeg';
import coredrillImg from '../assets/Drilling Tools/Coredrill bit/coredrill-bit-1.jpeg';

const CuttingTools = () => {
  return (
    <div className="bg-[#0B1F33] min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden">
        <img
          src={blade3}
          alt="Cutting Tools Banner"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04203B]/90 via-[#04203B]/70 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center">
          <Container>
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
              Cutting-edge diamond tools engineered for precision and long lifespan.
            </p>
          </Container>
        </div>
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
              { id: 'polishing-pad', label: 'Polishing Pad' },
              { id: 'corebit-segments', label: 'Corebit Segments' },
              { id: 'cutter-blade', label: 'Cutter Blade' },
              { id: 'cutting-blade', label: 'Cutting Blade' },
              { id: 'metal-cutting', label: 'Metal Cutting' },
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

      {/* ── Main Content ── */}
      <Container>
        <div className="py-10 md:py-14 flex flex-col gap-0">
          
          {/* Polishing Pad */}
          <ToolCategoryCard
            id="polishing-pad"
            name="Polishing Pad"
            headline="Diamond Polishing Pads – R Series"
            description={`Product Description
Diamond Polishing Pads – R Series
High-quality diamond polishing pads designed for marble, granite, quartz, concrete, and other stone surfaces. The R Series offers multiple grit options for efficient grinding, honing, and polishing, helping achieve a smooth and professional finish.
Available grits: 30, 60, 100, 200, 400, 800, 1500, and 8000
Pad thickness: 3 mm, 5 mm, and 8 mm options
Backing: Velcro backing for quick and easy attachment
Applications: Stone polishing, surface restoration, edge polishing, and finishing
Suitable for both professional stone fabricators and surface-restoration applications.`}
            images={[polishingPadImg]}
            flip={false}
          />

          <div className="h-px bg-[rgba(255,255,255,0.1)] my-12" />

          {/* Corebit Segments */}
          <ToolCategoryCard
            id="corebit-segments"
            name="Corebit Segments"
            headline="Replacement Cutting Teeth"
            description="High-performance replacement diamond saw segments designed for brazing onto circular saw steel cores and gang saws. Formulated with premium industrial synthetic diamonds and metal powder matrix for fast cutting speeds and high wear resistance in heavy-duty stone and masonry cutting."
            images={[corebitSegment1]}
            flip={true}
          />

          <div className="h-px bg-[rgba(255,255,255,0.1)] my-12" />

          {/* Cutter Blade */}
          <ToolCategoryCard
            id="cutter-blade"
            flip={false}
            products={[
              {
                image: blade1,
                name: "Cutter Blade",
                headline: "14 Inch Marble Grenite Cutter",
                description: "Industrial-grade segmented diamond saw blade designed for fast, heavy-duty cutting through tough masonry and stone materials. Featuring 25 high-performance diamond segments laser-welded to a reinforced steel core, this blade provides superior durability, rapid cutting speed, and effective heat dissipation during demanding wet cutting operations."
              },
              {
                image: blade2,
                name: "Cutter Blade",
                headline: "14 Inch Ceramic Cutter",
                description: "Professional-grade ultra-thin continuous rim diamond saw blade engineered for precise, smooth, and chip-free wet cutting of ceramics, tiles, and delicate glass materials. Features a fine-diamond continuous rim that minimizes material waste and prevents surface cracking during high-speed cutting operations."
              }
            ]}
          />

          <div className="h-px bg-[rgba(255,255,255,0.1)] my-12" />

          {/* Cutting Blade */}
          <ToolCategoryCard
            id="cutting-blade"
            name="Cutting Blade"
            headline="Diamond Saw Blade Set (Turbo & Segmented Cutting Discs)"
            description="High-performance circular diamond saw blades designed for fast, clean, and durable cutting across various construction and masonry materials. Available in both segmented and continuous turbo-rim styles, these blades provide exceptional wear resistance and heat dissipation during heavy-duty operations."
            images={[blade4]}
            flip={true}
          />

          <div className="h-px bg-[rgba(255,255,255,0.1)] my-12" />

          {/* Metal Cutting */}
          <ToolCategoryCard
            id="metal-cutting"
            name="Metal Cutting"
            headline="Green Cutting Disc"
            description="High-quality T41 metal cutting disc designed for fast, clean and precise cutting of metal materials. Made with high-grade abrasive grains and a strong resin bond for reliable performance, durability and longer service life."
            images={[blade5]}
            flip={false}
          />

        </div>
      </Container>

      {/* ── Contact Strip ── */}
      <div className="bg-[#263746] border-t border-[rgba(255,255,255,0.1)] py-6">
        <Container>
          <div className="flex flex-wrap items-center gap-6">
            <p className="text-[13px] font-semibold text-white">Get in touch for pricing & custom orders:</p>
            <div className="flex flex-wrap gap-5">
              <a href="tel:+918799600155" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
                <Phone size={13} className="text-[#D9E1E8]" /> +91 8799600155
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
                <Mail size={13} className="text-[#D9E1E8]" /> theryan0007@gmail.com
              </a>
              <a href="http://www.theryaninternational.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] text-[#D9E1E8] hover:text-white transition-colors font-medium">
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
              to="/products/drilling-tools"
              className="group bg-[#263746] rounded-[14px] border border-[rgba(255,255,255,0.1)] overflow-hidden flex gap-4 items-center p-4 hover:border-[#F47B20]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0 bg-[#0B1F33] flex items-center justify-center p-1">
                <img
                  src={coredrillImg}
                  alt="Drilling Tools"
                  className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D9E1E8] bg-[rgba(255,255,255,0.1)] px-2 py-0.5 rounded-full">Tools</span>
                <h4 className="text-[15px] font-semibold text-white mt-1">Drilling Tools</h4>
                <p className="text-[#D9E1E8] text-[12px] font-medium mt-0.5">Corebits & Accessories</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#D9E1E8] rotate-180 group-hover:text-white transition-colors shrink-0" />
            </Link>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default CuttingTools;
