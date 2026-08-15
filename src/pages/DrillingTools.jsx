import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';

import corebit1 from '../assets/Drilling Tools/Corebit/corebit-1.jpeg';
import corebit2 from '../assets/Drilling Tools/Corebit/corebit-2.jpeg';
import corebitSegment1 from '../assets/Drilling Tools/Corebit segment/corebit-segment-1.jpeg';
import corebitSegment2 from '../assets/Drilling Tools/Corebit segment/corebit-segment-2.jpeg';
import corebitSegment3 from '../assets/Drilling Tools/Corebit segment/corebit-segment-3.jpeg';
import corebitSegment4 from '../assets/Drilling Tools/Corebit segment/corebit-segment-4.jpeg';
import corebitSegment5 from '../assets/Drilling Tools/Corebit segment/corebit-segment-5.jpeg';
import corebitSegment6 from '../assets/Drilling Tools/Corebit segment/corebit-segment-6.jpeg';
import coredrillBit1 from '../assets/Drilling Tools/Coredrill bit/coredrill-bit-1.jpeg';
import coredrillBit2 from '../assets/Drilling Tools/Coredrill bit/coredrill-bit-2.jpeg';
import coredrillBit3 from '../assets/Drilling Tools/Coredrill bit/coredrill-bit-3.jpeg';
import pdcCutter1 from '../assets/Drilling Tools/Pdc cutters/pdc-cutter-1.jpeg';
import pdcCutter2 from '../assets/Drilling Tools/Pdc cutters/pdc-cutter-2.jpeg';
import blade1 from '../assets/Cutter Blade/blade-1.png';

// ── Reusable Tool Category Card ──
const ToolCategoryCard = ({ id, name, headline, description, specs, features, images, flip }) => {
  const [selected, setSelected] = useState(0);
  return (
    <div id={id} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      {/* Gallery */}
      <div className={`flex flex-col gap-4 ${flip ? 'lg:order-2' : ''}`}>
        <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-[#DCE3EA] bg-[#F7F8FA] flex items-center justify-center p-4">
          <img
            src={images[selected]}
            alt={`${name} main`}
            className="w-full h-full object-contain transition-opacity duration-300"
          />
        </div>
        {images.length > 1 && (
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(images.length, 5)}, 1fr)` }}>
            {images.map((img, i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                className={`aspect-square rounded-[10px] overflow-hidden border bg-[#F7F8FA] transition-all duration-300 cursor-pointer ${
                  selected === i
                    ? 'border-[#1E5C96] ring-2 ring-[#1E5C96]/20 opacity-100'
                    : 'border-[#DCE3EA] hover:border-[#1E5C96]/40 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${name} ${i + 1}`} className="w-full h-full object-contain p-2" />
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Details */}
      <div className={`flex flex-col ${flip ? 'lg:order-1' : ''}`}>
        <span className="inline-flex items-center bg-[#EEF5FB] text-[#1E5C96] text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#1E5C96]/20 w-fit mb-3">
          {name}
        </span>
        <h2 className="text-[20px] md:text-[26px] font-bold text-[#071019] mb-2 leading-tight">
          {headline}
        </h2>
        <p className="text-[#5F6B76] text-[13px] leading-[170%] mb-6 font-medium">
          {description}
        </p>
        <div className="bg-[#F7F8FA] rounded-[14px] border border-[#DCE3EA] p-5 mb-5">
          <h3 className="text-[12px] font-bold text-[#071019] uppercase tracking-wider mb-3">Key Features</h3>
          <ul className="flex flex-col gap-2.5">
            {features.map((feat, i) => (
              <li key={i} className="flex items-start gap-3 text-[#475569] text-[13px] font-medium leading-[155%]">
                <CheckCircle2 size={14} className="text-[#16A34A] shrink-0 mt-[2px]" strokeWidth={2.5} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[14px] border border-[#DCE3EA] overflow-hidden mb-6">
          <table className="w-full text-[13px]">
            <tbody>
              {specs.map((spec, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F8FA]'}>
                  <td className="px-4 py-3 font-semibold text-[#071019] w-[42%] border-r border-[#DCE3EA]">{spec.label}</td>
                  <td className="px-4 py-3 text-[#5F6B76] font-medium">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href="tel:+918799600155" className="flex-1">
            <Button variant="primary" showArrow className="w-full">
              <Phone size={14} strokeWidth={2} /> Enquire Now
            </Button>
          </a>
          <a href="mailto:theryan0007@gmail.com" className="flex-1">
            <Button variant="secondary" className="w-full">
              <Mail size={14} strokeWidth={2} /> Send Email
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

const DrillingTools = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero Banner ── */}
      <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden">
        <img
          src={corebitSegment1}
          alt="Drilling Tools Banner"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E5C96]/90 via-[#1E5C96]/70 to-[#1E5C96]/30" />
        <div className="absolute inset-0 flex flex-col justify-center">
          <Container>
            <div className="flex items-center gap-2 text-white/60 text-[12px] font-medium mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link to="/#products" className="hover:text-white transition-colors">Products</Link>
              <span>/</span>
              <span className="text-white">Drilling Tools</span>
            </div>
            <span className="inline-block bg-white/15 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/30 mb-3">
              Drilling Tools
            </span>
            <h1 className="text-[32px] md:text-[44px] font-bold text-white leading-tight">
              Drilling Tools
            </h1>
            <p className="text-white/75 text-[14px] font-medium mt-2 max-w-md">
              Industrial-grade corebits, segments & PDC cutters built to international standards.
            </p>
          </Container>
        </div>
      </div>

      {/* ── Back Button ── */}
      <div className="bg-[#F7F8FA] border-b border-[#DCE3EA] py-3">
        <Container>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1E5C96] hover:text-[#5B9BD5] transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back to Home
          </Link>
        </Container>
      </div>

      {/* ── Quick Nav ── */}
      <div className="bg-white border-b border-[#DCE3EA] sticky top-0 z-10 shadow-sm">
        <Container>
          <div className="flex items-center gap-1 overflow-x-auto py-3">
            {[
              { id: 'corebit', label: 'Corebit' },
              { id: 'corebit-segment', label: 'Corebit Segment' },
              { id: 'coredrill-bit', label: 'Coredrill Bit' },
              { id: 'pdc-cutters', label: 'PDC Cutters' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold text-[#5F6B76] hover:bg-[#EEF5FB] hover:text-[#1E5C96] transition-all border border-transparent hover:border-[#1E5C96]/20"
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

          {/* Corebit */}
          <ToolCategoryCard
            id="corebit"
            name="Corebit"
            headline="Industrial Grade Corebit"
            description="High-performance corebits for precision drilling in concrete, granite, marble and masonry. Available in small (6.5mm to 75mm) and big (2 inch to 8 inch) sizes."
            specs={[
              { label: 'Small Size', value: '6.5mm to 75mm' },
              { label: 'Big Size', value: '2 inch to 8 inch' },
              { label: 'Standard', value: 'International Industrial Standards' },
              { label: 'Performance', value: 'High performance without breaking' },
            ]}
            features={[
              'Available in small sizes: 6.5mm to 75mm.',
              'Available in big sizes: 2 inch to 8 inch.',
              'Made as per international industrial standards.',
              'High working performance without breaking while drilling.',
            ]}
            images={[corebit1, corebit2]}
            flip={false}
          />

          <div className="h-px bg-[#DCE3EA] my-12" />

          {/* Corebit Segment */}
          <ToolCategoryCard
            id="corebit-segment"
            name="Corebit Segment"
            headline="Premium Diamond Corebit Segments"
            description="High-quality diamond corebit segments for maximum cutting efficiency and extended tool life across all types of hard materials."
            specs={[
              { label: 'Type', value: 'Diamond Segment' },
              { label: 'Application', value: 'Concrete, Granite, Marble' },
              { label: 'Operation', value: 'Dry & Wet Drilling' },
              { label: 'Standard', value: 'International Industrial Standards' },
            ]}
            features={[
              'Superior diamond concentration for longer lifespan.',
              'Designed for dry and wet drilling operations.',
              'Excellent heat dissipation for continuous use.',
              'Custom sizes available as per customer requirements.',
              'Compatible with all standard corebit shanks.',
            ]}
            images={[corebitSegment1, corebitSegment2, corebitSegment3, corebitSegment4, corebitSegment5, corebitSegment6]}
            flip={true}
          />

          <div className="h-px bg-[#DCE3EA] my-12" />

          {/* Coredrill Bit */}
          <ToolCategoryCard
            id="coredrill-bit"
            name="Coredrill Bit"
            headline="Heavy-Duty Coredrill Bits"
            description="Professional coredrill bits built for heavy-duty applications in construction and mining. Suitable for boring holes through the toughest materials with precision."
            specs={[
              { label: 'Type', value: 'Core Drill Bit' },
              { label: 'Application', value: 'Concrete, Stone, Earth' },
              { label: 'Operation', value: 'Wet & Dry Drilling' },
              { label: 'Standard', value: 'International Industrial Standards' },
            ]}
            features={[
              'Used to bore holes in various materials from earth to metal.',
              'High torque resistance for heavy-duty applications.',
              'Precision-machined body for accurate drilling.',
              'Durable construction for extended tool life.',
            ]}
            images={[coredrillBit1, coredrillBit2, coredrillBit3]}
            flip={false}
          />

          <div className="h-px bg-[#DCE3EA] my-12" />

          {/* PDC Cutters */}
          <ToolCategoryCard
            id="pdc-cutters"
            name="PDC Cutters"
            headline="Polycrystalline Diamond Compact (PDC) Cutters"
            description="State-of-the-art PDC cutters offering exceptional hardness and wear resistance for oil, gas and geothermal drilling applications."
            specs={[
              { label: 'Material', value: 'Polycrystalline Diamond Compact' },
              { label: 'Application', value: 'Oil, Gas & Geothermal Drilling' },
              { label: 'Hardness', value: 'Exceeds Tungsten Carbide' },
              { label: 'Standard', value: 'International Industrial Standards' },
            ]}
            features={[
              'Exceptional hardness — harder than conventional carbide cutters.',
              'Superior wear resistance for extended field life.',
              'Ideal for oil, gas and geothermal drilling.',
              'High thermal stability under extreme downhole conditions.',
            ]}
            images={[pdcCutter1, pdcCutter2]}
            flip={true}
          />
        </div>
      </Container>

      {/* ── Contact Strip ── */}
      <div className="bg-[#F7F8FA] border-t border-[#DCE3EA] py-6">
        <Container>
          <div className="flex flex-wrap items-center gap-6">
            <p className="text-[13px] font-semibold text-[#071019]">Get in touch for pricing & custom orders:</p>
            <div className="flex flex-wrap gap-5">
              <a href="tel:+918799600155" className="flex items-center gap-2 text-[12px] text-[#5F6B76] hover:text-[#1E5C96] transition-colors font-medium">
                <Phone size={13} className="text-[#1E5C96]" /> +91 8799600155
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-2 text-[12px] text-[#5F6B76] hover:text-[#1E5C96] transition-colors font-medium">
                <Mail size={13} className="text-[#1E5C96]" /> theryan0007@gmail.com
              </a>
              <a href="http://www.theryaninternational.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] text-[#5F6B76] hover:text-[#1E5C96] transition-colors font-medium">
                <Globe size={13} className="text-[#1E5C96]" /> theryaninternational.com
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* ── Related Products ── */}
      <div className="bg-white border-t border-[#DCE3EA] py-10">
        <Container>
          <h3 className="text-[18px] font-bold text-[#071019] mb-6">You may also like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-lg">
            <Link
              to="/products/cutting-tools"
              className="group bg-white rounded-[14px] border border-[#DCE3EA] overflow-hidden flex gap-4 items-center p-4 hover:border-[#1E5C96]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0 bg-[#F7F8FA] flex items-center justify-center p-1">
                <img
                  src={blade1}
                  alt="Cutting Tools"
                  className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1E5C96] bg-[#EEF5FB] px-2 py-0.5 rounded-full">Blades</span>
                <h4 className="text-[15px] font-semibold text-[#071019] mt-1">Cutting Tools</h4>
                <p className="text-[#5F6B76] text-[12px] font-medium mt-0.5">Granite, Marble & Sandstone</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#5F6B76] rotate-180 group-hover:text-[#1E5C96] transition-colors shrink-0" />
            </Link>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default DrillingTools;
