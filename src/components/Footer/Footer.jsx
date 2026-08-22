import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, ChevronRight, MapPin } from "lucide-react";
import Container from "../Container/Container";
import logoImg from "../../assets/Logo.png";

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
    { icon: <LinkedInIcon size={16} />, href: "https://www.linkedin.com/in/hemmali-j-2893b1138", label: "LinkedIn" },
    { icon: <FacebookIcon size={16} />, href: "https://www.facebook.com/profile.php?id=61585877746223", label: "Facebook" },
    { icon: <WhatsAppIcon size={16} />, href: "https://wa.me/918799600155", label: "WhatsApp" },
  ];

  return (
    <footer>
      {/* ── Main Footer ── */}
      <div className="bg-white pt-12 sm:pt-16 pb-8 sm:pb-10 border-t border-[#DCE3EA]">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
            {/* Brand block */}
            <div className="sm:col-span-2 lg:col-span-1">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-3 mb-6">
                <img src={logoImg} alt="Ryan International" className="w-[120px] sm:w-[150px] h-auto object-contain" />
              </Link>

              <p className="text-[#475569] text-[13px] font-medium leading-[1.7] mb-8">
                Industries with premium quality drilling and
                cutting tools since 2009.
              </p>

              {/* Social icons */}
              <div className="flex gap-3">
                {socials.map(({ icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-[#F8FAFC] border border-[#DCE3EA] rounded flex items-center justify-center text-[#475569] hover:bg-[#F97316] hover:text-white hover:border-[#F97316] transition-all duration-300"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-[#0F172A] text-[13px] uppercase tracking-[0.1em] mb-6 pb-2 border-b border-[#DCE3EA]">
                Quick Links
              </h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-2 text-[#475569] text-[13px] font-medium hover:text-[#F97316] transition-colors group"
                    >
                      <ChevronRight
                        size={12}
                        className="text-[#475569] opacity-50 group-hover:opacity-100 group-hover:text-[#F97316] group-hover:translate-x-1 transition-all"
                      />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-bold text-[#0F172A] text-[13px] uppercase tracking-[0.1em] mb-6 pb-2 border-b border-[#DCE3EA]">
                Products
              </h4>
              <ul className="flex flex-col gap-3">
                {productLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-2 text-[#475569] text-[13px] font-medium hover:text-[#F97316] transition-colors group"
                    >
                      <ChevronRight
                        size={12}
                        className="text-[#475569] opacity-50 group-hover:opacity-100 group-hover:text-[#F97316] group-hover:translate-x-1 transition-all"
                      />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div id="contact-footer">
              <h4 className="font-bold text-[#0F172A] text-[13px] uppercase tracking-[0.1em] mb-6 pb-2 border-b border-[#DCE3EA]">
                Contact
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="tel:+918799600155"
                    className="flex items-center gap-3 text-[#475569] text-[13px] font-medium hover:text-[#F97316] transition-colors group"
                  >
                    <div className="w-8 h-8 bg-[#F8FAFC] border border-[#DCE3EA] rounded flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316] group-hover:border-[#F97316] transition-all duration-300">
                      <Phone size={14} className="text-[#475569] group-hover:text-white transition-colors" />
                    </div>
                    +91 8799600155
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919510105435"
                    className="flex items-center gap-3 text-[#475569] text-[13px] font-medium hover:text-[#F97316] transition-colors group"
                  >
                    <div className="w-8 h-8 bg-[#F8FAFC] border border-[#DCE3EA] rounded flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316] group-hover:border-[#F97316] transition-all duration-300">
                      <Phone size={14} className="text-[#475569] group-hover:text-white transition-colors" />
                    </div>
                    +91 9510105435
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:theryan0007@gmail.com"
                    className="flex min-w-0 items-center gap-3 text-[#475569] text-[13px] font-medium hover:text-[#F97316] transition-colors break-all group"
                  >
                    <div className="w-8 h-8 bg-[#F8FAFC] border border-[#DCE3EA] rounded flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316] group-hover:border-[#F97316] transition-all duration-300">
                      <Mail size={14} className="text-[#475569] group-hover:text-white transition-colors" />
                    </div>
                    theryan0007@gmail.com
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-[#475569] text-[13px] font-medium group">
                    <div className="w-8 h-8 bg-[#F8FAFC] border border-[#DCE3EA] rounded flex items-center justify-center flex-shrink-0 mt-1">
                      <MapPin size={14} className="text-[#475569]" />
                    </div>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=D-707,+Titanium+Business+Park,+near+Makarba,+Ahmedabad,+Gujarat+380051"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 break-words hover:text-[#F97316] transition-colors leading-[1.6]"
                    >
                      D - 707, Titanium Business Park,<br />near Makarba, Ahmedabad,<br />Gujarat - 380051
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div className="border-t border-[#DCE3EA] pt-6 pb-2 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-[#5F6B76] text-[12px] font-medium">
              © {new Date().getFullYear()} <span className="text-[#F97316] font-bold">Ryan International</span>. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-[#5F6B76] text-[12px] font-medium hover:text-[#F97316] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[#5F6B76] text-[12px] font-medium hover:text-[#F97316] transition-colors"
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
