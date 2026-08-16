import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, ChevronRight, ChevronDown } from "lucide-react";
import Container from "../Container/Container";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "../../assets/Logo.png";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT US", path: "#about" },
    {
      name: "PRODUCTS",
      path: "#products",
      children: [
        { name: "Cutting Tools", path: "/products/cutting-tools" },
        { name: "Drilling Tools", path: "/products/drilling-tools" },
      ],
    },
    { name: "APPLICATIONS", path: "#applications" },
    { name: "GALLERY", path: "#gallery" },
    { name: "CONTACT US", path: "#contact" },
  ];

  return (
    <>
      {/* ——— Main Header ——— */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#0B1F33] shadow-md" : "bg-[#0B1F33]"
        }`}
        style={{ height: "120px", display: "flex", alignItems: "center" }}
      >
        <Container className="w-full flex justify-between items-center">
          {/* ——— Logo ——— */}
          <Link to="/" className="flex items-center shrink-0 w-[80px] sm:w-[100px] md:w-[140px]">
            <img
              src={logoImg}
              alt="Ryan International"
              className="w-full h-auto object-contain scale-[1.5] md:scale-[1.8] origin-left brightness-0 invert"
            />
          </Link>

          {/* ——— Desktop Navigation ——— */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link, index) =>
              link.children ? (
                <div key={index} className="relative group flex items-center">
                  <a
                    href={link.path}
                    className="flex items-center gap-1 text-[13px] font-bold text-white hover:text-[#F47B20] transition-colors relative py-2"
                  >
                    {link.name}
                  </a>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 mt-0 w-[200px] bg-[#263746] border border-[rgba(255,255,255,0.1)] rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50 shadow-lg">
                    {link.children.map((child, ci) => (
                      <Link
                        key={ci}
                        to={child.path}
                        className="flex items-center gap-2 px-4 py-3 text-[13px] font-semibold text-[#D9E1E8] hover:text-white hover:bg-[#3A4F63] transition-all border-b border-[rgba(255,255,255,0.05)] last:border-0"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={index}
                  href={link.path}
                  className="relative text-[13px] font-bold text-white hover:text-[#F47B20] transition-colors py-2 group"
                >
                  {link.name}
                  {/* Active/Hover Underline mimicking mockup */}
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F47B20] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </a>
              ),
            )}
          </nav>

          {/* â”€â”€ Desktop CTA â”€â”€ */}
          <div className="hidden xl:flex items-center">
            <a
              href="tel:+918799600155"
              className="btn-primary flex items-center gap-2"
              style={{ padding: "10px 20px", borderRadius: "4px" }}
            >
              <Phone size={14} strokeWidth={2.5} />
              +91 8799600155
            </a>
          </div>

          {/* â”€â”€ Mobile Hamburger â”€â”€ */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 text-white hover:bg-[#263746] rounded-md transition-colors"
          >
            {isMobileMenuOpen ? (
              <X size={24} strokeWidth={2} />
            ) : (
              <Menu size={24} strokeWidth={2} />
            )}
          </button>
        </Container>
      </header>

      {/* ——— Mobile Overlay ——— */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            />

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-[120px] left-0 right-0 bg-[#0B1F33] border-t border-[rgba(255,255,255,0.1)] flex flex-col max-h-[calc(100vh-120px)] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col p-4">
              {navLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.path}
                    className="flex items-center justify-between px-4 py-3 mx-2 my-1 text-[14px] font-bold text-white rounded-md hover:bg-[#263746] hover:text-[#F47B20] transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    {link.children ? (
                      <ChevronDown size={16} className="text-[#A0B0BF]" />
                    ) : (
                      <ChevronRight size={16} className="text-[#F47B20]" />
                    )}
                  </a>
                  {link.children && (
                    <div className="ml-4 pl-4 border-l border-[rgba(255,255,255,0.1)] my-1">
                      {link.children.map((child, ci) => (
                        <Link
                          key={ci}
                          to={child.path}
                          className="flex items-center gap-2 px-4 py-2 my-1 text-[13px] font-semibold text-[#D9E1E8] rounded-md hover:text-white hover:bg-[#263746] transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F47B20] shrink-0" />
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="p-6 bg-[#263746] flex flex-col gap-4 mt-2 border-t border-[rgba(255,255,255,0.05)]">
              <a
                href="tel:+918799600155"
                className="btn-primary w-full justify-center text-[14px]"
              >
                <Phone size={16} strokeWidth={2} />
                +91 8799600155
              </a>
            </div>
          </motion.div>
        </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
