import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';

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
      <header
        className={`sticky top-0 z-50 bg-white h-[64px] flex items-center transition-all duration-300 ${
          isScrolled ? 'shadow-header' : 'border-b border-[#E6EDF5]'
        }`}
      >
        <Container className="w-full flex justify-between items-center">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-black tracking-[0.18em] text-white bg-gradient-to-br from-[#0D3B82] to-[#2F80ED] rounded-[6px] px-[7px] py-[4px] leading-tight">
              RI
            </span>
            <span className="text-[18px] md:text-[20px] font-bold text-[#0D3B82] tracking-tight leading-none">
              RYAN<span className="text-[#0F172A] font-medium"> INTERNATIONAL</span>
            </span>
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link, index) => (
              link.children ? (
                <div key={index} className="relative group">
                  <a
                    href={link.path}
                    className="relative text-[14px] font-medium text-[#64748B] hover:text-[#0D3B82] transition-colors duration-200 flex items-center gap-1"
                  >
                    {link.name}
                    <ChevronRight size={13} className="rotate-90 transition-transform duration-200 group-hover:rotate-[270deg]" />
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#0D3B82] to-[#2F80ED] rounded-full transition-all duration-300 group-hover:w-full" />
                  </a>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 mt-3 w-[180px] bg-white rounded-[12px] shadow-[0_8px_30px_rgba(15,23,42,0.12)] border border-[#E6EDF5] overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                    {link.children.map((child, ci) => (
                      <a
                        key={ci}
                        href={child.path}
                        className="flex items-center gap-2 px-4 py-3 text-[13px] font-medium text-[#64748B] hover:text-[#0D3B82] hover:bg-[#F7F9FC] transition-colors border-b border-[#F1F5F9] last:border-0"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0D3B82]/40 shrink-0" />
                        {child.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={index}
                  href={link.path}
                  className="relative text-[14px] font-medium text-[#64748B] hover:text-[#0D3B82] transition-colors duration-200 group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#0D3B82] to-[#2F80ED] rounded-full transition-all duration-300 group-hover:w-full" />
                </a>
              )
            ))}
          </nav>

          {/* ── Desktop Right Actions ── */}
          <div className="hidden xl:flex items-center gap-5">
            <div className="flex flex-col gap-[3px] text-[12px] text-[#64748B] border-r border-[#E6EDF5] pr-5">
              <a href="tel:+918799600155" className="flex items-center gap-2 hover:text-[#0D3B82] transition-colors font-medium">
                <Phone size={13} className="text-[#0D3B82]" strokeWidth={2.5} />
                +91 8799600155
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-2 hover:text-[#0D3B82] transition-colors font-medium">
                <Mail size={13} className="text-[#0D3B82]" strokeWidth={2.5} />
                theryan0007@gmail.com
              </a>
            </div>
            <Button variant="primary" showArrow>Enquiry Now</Button>
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-[10px] text-[#0F172A] hover:bg-[#F7F9FC] transition-colors focus:outline-none"
          >
            {isMobileMenuOpen
              ? <X size={24} strokeWidth={2} />
              : <Menu size={24} strokeWidth={2} />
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
          {/* Backdrop */}
          <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]" />

          {/* Drawer */}
          <div
            className="absolute top-[64px] left-0 right-0 bg-white shadow-[0_8px_40px_rgba(15,23,42,0.12)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col">
              {navLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.path}
                    className="flex items-center justify-between px-5 py-3.5 text-[14px] font-semibold text-[#0F172A] border-b border-[#F1F5F9] hover:bg-[#F7F9FC] hover:text-[#0D3B82] transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    <ChevronRight size={16} className="text-[#94A3B8]" />
                  </a>
                  {/* Mobile sub-items for Products */}
                  {link.children && link.children.map((child, ci) => (
                    <a
                      key={ci}
                      href={child.path}
                      className="flex items-center gap-3 pl-10 pr-5 py-3 text-[13px] font-medium text-[#64748B] border-b border-[#F1F5F9] hover:bg-[#F7F9FC] hover:text-[#0D3B82] transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0D3B82]/40 shrink-0" />
                      {child.name}
                    </a>
                  ))}
                </React.Fragment>
              ))}
            </nav>

            {/* Mobile Contact + CTA */}
            <div className="px-5 py-5 bg-[#F7F9FC] flex flex-col gap-3">
              <a href="tel:+918799600155" className="flex items-center gap-3 text-[14px] font-medium text-[#64748B]">
                <span className="w-8 h-8 rounded-full bg-[#EAF4FF] flex items-center justify-center shrink-0">
                  <Phone size={15} className="text-[#0D3B82]" strokeWidth={2.5} />
                </span>
                +91 8799600155
              </a>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-3 text-[14px] font-medium text-[#64748B]">
                <span className="w-8 h-8 rounded-full bg-[#EAF4FF] flex items-center justify-center shrink-0">
                  <Mail size={15} className="text-[#0D3B82]" strokeWidth={2.5} />
                </span>
                theryan0007@gmail.com
              </a>
              <Button variant="primary" showArrow className="w-full mt-2">Enquiry Now</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
