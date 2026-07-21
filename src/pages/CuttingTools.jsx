import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';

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
  'https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
];

const CuttingTools = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero Banner ── */}
      <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Cutting Tools Banner"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D3B82]/90 via-[#0D3B82]/70 to-[#0D3B82]/30" />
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

      {/* ── Back Button ── */}
      <div className="bg-[#F7F9FC] border-b border-[#E6EDF5] py-3">
        <Container>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0D3B82] hover:text-[#2F80ED] transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back to Home
          </Link>
        </Container>
      </div>

      {/* ── Main Content ── */}
      <Container>
        <div className="py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* Left: Gallery */}
            <div className="flex flex-col gap-4">
              {/* Main image */}
              <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden shadow-[0_8px_30px_rgba(15,23,42,0.1)] border border-[#E6EDF5]">
                <img
                  src={gallery[0]}
                  alt="Cutting Tools Main"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Thumbnail grid */}
              <div className="grid grid-cols-3 gap-3">
                {gallery.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-[10px] overflow-hidden border border-[#E6EDF5] hover:border-[#0D3B82]/40 transition-colors cursor-pointer"
                  >
                    <img src={img} alt={`Cutting Tool ${i + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Details */}
            <div className="flex flex-col">
              <span className="section-tag w-fit mb-3">Cutting Tools</span>
              <h2 className="text-[24px] md:text-[30px] font-bold text-[#0F172A] mb-2 leading-tight">
                Cutting-Edge Granite & Marble Tools
              </h2>
              <p className="text-[#0D3B82] font-semibold text-[13px] mb-6 uppercase tracking-wide">
                www.theryaninternational.com
              </p>

              {/* Key Features */}
              <div className="bg-[#F7F9FC] rounded-[14px] border border-[#E6EDF5] p-5 mb-6">
                <h3 className="text-[14px] font-bold text-[#0F172A] uppercase tracking-wider mb-4">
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
              <div className="rounded-[14px] border border-[#E6EDF5] overflow-hidden mb-8">
                <table className="w-full text-[13px]">
                  <tbody>
                    {specs.map((spec, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                        <td className="px-4 py-3 font-semibold text-[#0F172A] w-[38%] border-r border-[#E6EDF5]">
                          {spec.label}
                        </td>
                        <td className="px-4 py-3 text-[#64748B] font-medium">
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
              <div className="mt-5 flex flex-wrap items-center gap-4 pt-5 border-t border-[#E6EDF5]">
                <a href="tel:+918799600155" className="flex items-center gap-2 text-[12px] text-[#64748B] hover:text-[#0D3B82] transition-colors font-medium">
                  <Phone size={13} className="text-[#0D3B82]" /> +91 8799600155
                </a>
                <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-2 text-[12px] text-[#64748B] hover:text-[#0D3B82] transition-colors font-medium">
                  <Mail size={13} className="text-[#0D3B82]" /> theryan0007@gmail.com
                </a>
                <a href="http://www.theryaninternational.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] text-[#64748B] hover:text-[#0D3B82] transition-colors font-medium">
                  <Globe size={13} className="text-[#0D3B82]" /> theryaninternational.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* ── Related Products ── */}
      <div className="bg-[#F7F9FC] border-t border-[#E6EDF5] py-10">
        <Container>
          <h3 className="text-[18px] font-bold text-[#0F172A] mb-6">You may also like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              to="/products/drilling-tools"
              className="group bg-white rounded-[14px] border border-[#E6EDF5] overflow-hidden flex gap-4 items-center p-4 hover:border-[#0D3B82]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Drilling Tools"
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D3B82] bg-[#EAF4FF] px-2 py-0.5 rounded-full">Tools</span>
                <h4 className="text-[15px] font-semibold text-[#0F172A] mt-1">Drilling Tools</h4>
                <p className="text-[#64748B] text-[12px] font-medium mt-0.5">6.5mm – 75mm & 2" – 8" Corebits</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#94A3B8] rotate-180 group-hover:text-[#0D3B82] transition-colors shrink-0" />
            </Link>
            <Link
              to="/"
              className="group bg-white rounded-[14px] border border-[#E6EDF5] overflow-hidden flex gap-4 items-center p-4 hover:border-[#0D3B82]/30 hover:shadow-md transition-all"
            >
              <div className="w-[90px] h-[70px] rounded-[10px] overflow-hidden shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Glass Products"
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D3B82] bg-[#EAF4FF] px-2 py-0.5 rounded-full">Glass</span>
                <h4 className="text-[15px] font-semibold text-[#0F172A] mt-1">Premium Glass Products</h4>
                <p className="text-[#64748B] text-[12px] font-medium mt-0.5">Clear, Frosted, Tinted & more</p>
              </div>
              <ArrowLeft size={16} className="ml-auto text-[#94A3B8] rotate-180 group-hover:text-[#0D3B82] transition-colors shrink-0" />
            </Link>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default CuttingTools;
