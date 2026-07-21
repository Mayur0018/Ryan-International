import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, ChevronRight, MapPin } from "lucide-react";
import Container from "../Container/Container";

/* ── Instagram SVG icon ── */
const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

/* ── Custom SVG brand icons ── */
const LinkedInIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const WhatsAppIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ];

  const productLinks = [
    { label: "Cutting Tools", href: "/products/cutting-tools" },
    { label: "Drilling Tools", href: "/products/drilling-tools" },
  ];

  const socials = [
    { icon: <InstagramIcon size={16} />, href: "https://www.instagram.com/ryan0007_r/", label: "Instagram" },
    { icon: <FacebookIcon size={16} />, href: "https://www.facebook.com/profile.php?id=61585877746223", label: "Facebook" },
    { icon: <WhatsAppIcon size={16} />, href: "https://wa.me/919510105435", label: "WhatsApp" },
  ];

  return (
    <footer>
      {/* ── Main Footer ── */}
      <div className="bg-[#0D0D0D] pt-[56px] pb-10 border-t border-[#1B84C6]" style={{ borderTopWidth: '4px' }}>
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand block */}
            <div className="sm:col-span-2 lg:col-span-1">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 bg-[#1B84C6] flex items-center justify-center flex-shrink-0"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                >
                  <span className="text-[11px] font-black text-white tracking-wider">RI</span>
                </div>
                <div className="flex flex-col leading-none">
                  <span
                    className="font-black text-white tracking-[0.08em] leading-tight"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px' }}
                  >
                    RYAN <span className="text-[#1B84C6]">INTERNATIONAL</span>
                  </span>
                  <span className="text-[9px] text-[#5E6E82] font-medium tracking-[0.2em] uppercase">Glass & Industrial Tools</span>
                </div>
              </div>

              <p className="text-[#5E6E82] text-[13px] font-medium leading-[170%] mb-6">
                Transforming spaces with premium quality architectural glass and
                industrial tools since 2009.
              </p>

              {/* Social icons */}
              <div className="flex gap-2">
                {socials.map(({ icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 bg-[#0B2D4D] border border-[#2A2A2A] flex items-center justify-center text-[#5E6E82] hover:bg-[#1B84C6] hover:text-white hover:border-[#1B84C6] transition-all"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="font-black text-white text-[14px] uppercase tracking-[0.15em] mb-5 pb-3 border-b border-[#1A1A1A] relative"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Quick Links
                <span className="absolute bottom-0 left-0 w-[30px] h-[2px] bg-[#1B84C6]" />
              </h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-2 text-[#5E6E82] text-[13px] font-medium hover:text-[#1B84C6] transition-colors group"
                    >
                      <ChevronRight
                        size={13}
                        className="text-[#1B84C6] group-hover:translate-x-1 transition-transform"
                      />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4
                className="font-black text-white text-[14px] uppercase tracking-[0.15em] mb-5 pb-3 border-b border-[#1A1A1A] relative"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Products
                <span className="absolute bottom-0 left-0 w-[30px] h-[2px] bg-[#1B84C6]" />
              </h4>
              <ul className="flex flex-col gap-3">
                {productLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-2 text-[#5E6E82] text-[13px] font-medium hover:text-[#1B84C6] transition-colors group"
                    >
                      <ChevronRight
                        size={13}
                        className="text-[#1B84C6] group-hover:translate-x-1 transition-transform"
                      />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div id="contact-footer">
              <h4
                className="font-black text-white text-[14px] uppercase tracking-[0.15em] mb-5 pb-3 border-b border-[#1A1A1A] relative"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Contact
                <span className="absolute bottom-0 left-0 w-[30px] h-[2px] bg-[#1B84C6]" />
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="tel:+919510105435"
                    className="flex items-center gap-3 text-[#5E6E82] text-[13px] font-medium hover:text-[#1B84C6] transition-colors group"
                  >
                    <div className="w-8 h-8 bg-[#0B2D4D] border border-[#2A2A2A] group-hover:bg-[#1B84C6] group-hover:border-[#1B84C6] flex items-center justify-center flex-shrink-0 transition-all">
                      <Phone size={14} className="text-[#1B84C6] group-hover:text-white transition-colors" strokeWidth={2} />
                    </div>
                    +91 9510105435
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:theryan0007@gmail.com"
                    className="flex items-start gap-3 text-[#5E6E82] text-[13px] font-medium hover:text-[#1B84C6] transition-colors break-all group"
                  >
                    <div className="w-8 h-8 bg-[#0B2D4D] border border-[#2A2A2A] group-hover:bg-[#1B84C6] group-hover:border-[#1B84C6] flex items-center justify-center flex-shrink-0 transition-all mt-[1px]">
                      <Mail size={14} className="text-[#1B84C6] group-hover:text-white transition-colors" strokeWidth={2} />
                    </div>
                    theryan0007@gmail.com
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-[#5E6E82] text-[13px] font-medium group">
                    <div className="w-8 h-8 bg-[#0B2D4D] border border-[#2A2A2A] flex items-center justify-center flex-shrink-0 mt-[1px]">
                      <MapPin size={14} className="text-[#1B84C6]" strokeWidth={2} />
                    </div>
                    <a
                      href="https://www.google.com/maps/place/PNTC/@23.0094163,72.5204003,17z"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1B84C6] transition-colors leading-[160%]"
                    >
                      C-1009 PNTC, Times of India Press Road,<br />Prahladnagar, Ahmedabad,<br />Gujarat - 380051
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div className="border-t border-[#1A1A1A] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-[#5E6E82] text-[12px] font-medium">
              © {new Date().getFullYear()} <span className="text-[#1B84C6]">Ryan International</span>. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-[#5E6E82] text-[12px] font-medium hover:text-[#1B84C6] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[#5E6E82] text-[12px] font-medium hover:text-[#1B84C6] transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
