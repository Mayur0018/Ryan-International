import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronRight, ChevronDown } from 'lucide-react';
import Container from '../Container/Container';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home',       path: '/' },
    {
      name: 'Products',   path: '#products',
      children: [
        { name: 'Cutting Tools',  path: '/products/cutting-tools' },
        { name: 'Drilling Tools', path: '/products/drilling-tools' },
      ],
    },
    { name: 'Services',   path: '#services' },
    { name: 'About Us',   path: '#about' },
    { name: 'Contact Us', path: '#contact' },
  ];

  return (
    <>
      {/* ── Top Bar ── */}
      <div className="hidden lg:flex bg-[#0B2D4D] border-b border-[#2A2A2A] h-[38px] items-center">
        <Container className="w-full flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+919510105435" className="flex items-center gap-2 text-[12px] text-[#5E6E82] hover:text-[#1B84C6] transition-colors font-medium">
              <Phone size={12} className="text-[#1B84C6]" strokeWidth={2.5} />
              +91 9510105435
            </a>
            <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-2 text-[12px] text-[#5E6E82] hover:text-[#1B84C6] transition-colors font-medium">
              <Mail size={12} className="text-[#1B84C6]" strokeWidth={2.5} />
              theryan0007@gmail.com
            </a>
          </div>
          <div className="text-[12px] text-[#5E6E82] font-medium">
            Premium Glass & Industrial Tools Since 2009
          </div>
        </Container>
      </div>

      {/* ── Main Header ── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0D0D0D]/97 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.5)]'
            : 'bg-[#0D0D0D]'
        }`}
        style={{ height: '68px', display: 'flex', alignItems: 'center' }}
      >
        <Container className="w-full flex justify-between items-center">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-[#1B84C6] flex items-center justify-center flex-shrink-0"
              style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
            >
              <span className="text-[11px] font-black text-white tracking-wider">RI</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[18px] font-black text-white tracking-[0.08em] leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                RYAN <span className="text-[#1B84C6]">INTERNATIONAL</span>
              </span>
              <span className="text-[9px] text-[#5E6E82] font-medium tracking-[0.2em] uppercase">Glass & Industrial Tools</span>
            </div>
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => (
              link.children ? (
                <div key={index} className="relative group">
                  <a
                    href={link.path}
                    className="flex items-center gap-1 px-4 py-2 text-[13px] font-semibold text-[#5E6E82] hover:text-white hover:bg-[#0B2D4D] transition-all duration-200 uppercase tracking-[0.08em]"
                  >
                    {link.name}
                    <ChevronDown size={12} className="transition-transform duration-200 group-hover:rotate-180" />
                  </a>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 mt-0 w-[190px] bg-[#0B2D4D] border border-[#2A2A2A] overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50 shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
                    {/* Red top border */}
                    <div className="h-[3px] bg-[#1B84C6] w-full" />
                    {link.children.map((child, ci) => (
                      <a
                        key={ci}
                        href={child.path}
                        className="flex items-center gap-2 px-4 py-3 text-[12px] font-semibold text-[#5E6E82] hover:text-white hover:bg-[#1B84C6] transition-all border-b border-[#2A2A2A] last:border-0 uppercase tracking-[0.06em] group/item"
                      >
                        <ChevronRight size={12} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        {child.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={index}
                  href={link.path}
                  className="relative px-4 py-2 text-[13px] font-semibold text-[#5E6E82] hover:text-white hover:bg-[#0B2D4D] transition-all duration-200 uppercase tracking-[0.08em] group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#1B84C6] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              )
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href="tel:+919510105435"
              className="flex items-center gap-2 text-[13px] font-semibold text-[#5E6E82] hover:text-white transition-colors"
            >
              <div className="w-8 h-8 bg-[#1B84C6] flex items-center justify-center flex-shrink-0">
                <Phone size={14} className="text-white" strokeWidth={2.5} />
              </div>
              +91 9510105435
            </a>
            <button
              className="btn-primary ml-2"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Enquiry Now
            </button>
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 text-white hover:bg-[#1B84C6] transition-colors"
          >
            {isMobileMenuOpen
              ? <X size={22} strokeWidth={2} />
              : <Menu size={22} strokeWidth={2} />
            }
          </button>

        </Container>
      </header>

      {/* ── Mobile Overlay ── */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

          <div
            className="absolute top-[68px] left-0 right-0 bg-[#0D0D0D] border-t border-[#2A2A2A] flex flex-col max-h-[calc(100vh-68px)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Red line at top */}
            <div className="h-[3px] bg-[#1B84C6] w-full" />

            <nav className="flex flex-col">
              {navLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.path}
                    className="flex items-center justify-between px-5 py-4 text-[13px] font-bold text-[#5E6E82] border-b border-[#1A1A1A] hover:bg-[#0B2D4D] hover:text-white transition-colors uppercase tracking-[0.1em]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    <ChevronRight size={15} className="text-[#1B84C6]" />
                  </a>
                  {link.children && link.children.map((child, ci) => (
                    <a
                      key={ci}
                      href={child.path}
                      className="flex items-center gap-3 pl-10 pr-5 py-3.5 text-[12px] font-semibold text-[#5E6E82] border-b border-[#1A1A1A] hover:bg-[#1B84C6]/10 hover:text-white transition-colors uppercase tracking-[0.08em]"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1B84C6] shrink-0" />
                      {child.name}
                    </a>
                  ))}
                </React.Fragment>
              ))}
            </nav>

            <div className="px-5 py-5 bg-[#0B2D4D] flex flex-col gap-3">
              <a href="tel:+919510105435" className="flex items-center gap-3 text-[13px] font-medium text-[#5E6E82]">
                <span className="w-8 h-8 bg-[#1B84C6] flex items-center justify-center shrink-0">
                  <Phone size={15} className="text-white" strokeWidth={2.5} />
                </span>
                +91 8799600155
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-3 text-[13px] font-medium text-[#5E6E82]">
                <span className="w-8 h-8 bg-[#1B84C6] flex items-center justify-center shrink-0">
                  <Mail size={15} className="text-white" strokeWidth={2.5} />
                </span>
                theryan0007@gmail.com
              </a>
              <button className="btn-primary w-full mt-1 justify-center">Enquiry Now</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
