import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';

const specs = [
  { label: 'Small Corebit', value: '6.5mm to 75mm' },
  { label: 'Big Corebit',   value: '2 inch to 8 inch' },
  { label: 'Standard',      value: 'International Industrial Standards' },
  { label: 'Performance',   value: 'High working performance without breaking' },
];

const features = [
  'Made as per international industrial standards and customer requirements.',
  'Perfect high working performance without breaking while drilling.',
  'Drilling tools are used to bore holes of different sizes in various materials, ranging from earth and wood to metal and concrete.',
  'Available Sizes for small corebit: 6.5mm to 75mm, and in big corebit: 2 inch to 8 inch.',
];

const gallery = [
  'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
];

const DrillingTools = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* â”€â”€ Hero Banner â”€â”€ */}
      <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Drilling Tools Banner"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E5C96]/90 via-[#1E5C96]/70 to-[#1E5C96]/30" />
        <div className="absolute inset-0 flex flex-col justify-center">
          <Container>
            {/* Breadcrumb */}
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
              Industrial-grade corebits built to international standards for all drilling needs.
            </p>
          </Container>
        </div>
      </div>

      {/* â”€â”€ Back Button â”€â”€ */}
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

      {/* â”€â”€ Main Content â”€â”€ */}
      <Container>
        <div className="py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* Left: Gallery */}
            <div className="flex flex-col gap-4">
              {/* Main image */}
              <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgba(15,23,42,0.1)] border border-[#DCE3EA]">
                <img
                  src={gallery[0]}
                  alt="Drilling Tools Main"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Thumbnail grid */}
              <div className="grid grid-cols-3 gap-3">
                {gallery.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-[10px] overflow-hidden border border-[#DCE3EA] hover:border-[#1E5C96]/40 transition-colors cursor-pointer"
                  >
                    <img src={img} alt={`Drilling Tool ${i + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Details */}
            <div className="flex flex-col">
              <span className="section-tag w-fit mb-3">Drilling Tools</span>
              <h2 className="text-[24px] md:text-[30px] font-bold text-[#071019] mb-2 leading-tight">
                Industrial Grade Drilling Tools & Corebits
              </h2>
              <p className="text-[#1E5C96] font-semibold text-[13px] mb-6 uppercase tracking-wide">
                www.theryaninternational.com
              </p>

              {/* Key Features */}
              <div className="bg-[#F7F8FA] rounded-[14px] border border-[#DCE3EA] p-5 mb-6">
                <h3 className="text-[14px] font-bold text-[#071019] uppercase tracking-wider mb-4">
                  Key Features
                </h3>
                <ul className="flex flex-col gap-3">
                  {features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#475569] text-[13px] font-medium leading-[160%]">
                      <CheckCircle2 size={15} className="text-[#16A34A] shrink-0 mt-[2px]" strokeWidth={2.5} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specs Table */}
              <div className="rounded-[14px] border border-[#DCE3EA] overflow-hidden mb-8">
                <table className="w-full text-[13px]">
                  <tbody>
                    {specs.map((spec, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F8FA]'}>
                        <td className="px-4 py-3 font-semibold text-[#071019] w-[38%] border-r border-[#DCE3EA]">
                          {spec.label}
                        </td>
                        <td className="px-4 py-3 text-[#5F6B76] font-medium">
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
              <div className="mt-5 flex flex-wrap items-center gap-4 pt-5 border-t border-[#DCE3EA]">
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
          </div>
        </div>
      </Container>

      {/* â”€â”€ Related Products â”€â”€ */}
      <div className="bg-[#F7F8FA] border-t border-[#DCE3EA] py-10">
        <Container>
          <h3 className="text-[18px] font-bold text-[#071019] mb-6">You may also like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              to="/products/cutting-tools"
              className="group bg-white rounded-[14px] border border-[#DCE3EA] overflow-hidden flex gap-4 items-center p-4 hover:border-[#1E5C96]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Cutting Tools"
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1E5C96] bg-[#EEF5FB] px-2 py-0.5 rounded-full">Blades</span>
                <h4 className="text-[15px] font-semibold text-[#071019] mt-1">Cutting Tools</h4>
                <p className="text-[#5F6B76] text-[12px] font-medium mt-0.5">Granite, Marble & Sandstone</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#5F6B76] rotate-180 group-hover:text-[#1E5C96] transition-colors shrink-0" />
            </Link>
            <Link
              to="/"
              className="group bg-white rounded-[14px] border border-[#DCE3EA] overflow-hidden flex gap-4 items-center p-4 hover:border-[#1E5C96]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Glass Products"
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1E5C96] bg-[#EEF5FB] px-2 py-0.5 rounded-full">Glass</span>
                <h4 className="text-[15px] font-semibold text-[#071019] mt-1">Premium Glass Products</h4>
                <p className="text-[#5F6B76] text-[12px] font-medium mt-0.5">Clear, Frosted, Tinted & more</p>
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
