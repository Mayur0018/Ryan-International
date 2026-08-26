import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, ChevronRight, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import Container from "../Container/Container";
import logoImg from "../../assets/Logo.png";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact Us", href: "#contact" },
  ];

  const productLinks = [
    { label: "Cutting Tools", href: "/products/cutting-tools" },
    { label: "Drilling Tools", href: "/products/drilling-tools" },
  ];

  const socials = [
    { icon: <FaInstagram size={17} />, href: "https://www.instagram.com/ryan0007_r/", label: "Instagram", color: "#E4405F" },
    { icon: <FaLinkedinIn size={17} />, href: "https://www.linkedin.com/in/hemmali-j-2893b1138", label: "LinkedIn", color: "#0A66C2" },
    { icon: <FaFacebookF size={17} />, href: "https://www.facebook.com/profile.php?id=61585877746223", label: "Facebook", color: "#1877F2" },
    { icon: <FaWhatsapp size={17} />, href: "https://wa.me/918799600155", label: "WhatsApp", color: "#25D366" },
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
                {socials.map(({ icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/social flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-[0_4px_12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_18px_rgba(15,23,42,0.14)]"
                    style={{ color, backgroundColor: `${color}15`, borderColor: `${color}55` }}
                  >
                    <span className="transition-transform duration-300 group-hover/social:scale-110">{React.cloneElement(icon, { size: 17 })}</span>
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
