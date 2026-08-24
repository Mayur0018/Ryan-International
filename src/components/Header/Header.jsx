import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, ChevronRight, ChevronDown, Search, ArrowUpRight } from "lucide-react";
import Container from "../Container/Container";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "../../assets/Logo.png";
import cuttingToolsImg from "../../assets/Cutter Blade/blade-1.webp";
import polishingPadImg from "../../assets/Cutter Blade/POLISHING PAD.webp";
import corebitSegmentImg from "../../assets/Drilling Tools/Corebit segment/corebit-segment-1.webp";
import drillingToolsImg from "../../assets/Drilling Tools/Corebit/corebit-1.webp";
import cuttingBladeImg from "../../assets/Cutter Blade/blade-4.webp";
import metalCuttingImg from "../../assets/Cutter Blade/blade-5.webp";

const SearchResultImage = ({ src }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && <span aria-hidden="true" className="absolute inset-0 search-image-shimmer" />}
      <img
        src={src}
        alt=""
        width="48"
        height="48"
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsLoaded(true)}
        className={`h-full w-full object-contain p-1 transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
};

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const searchRef = useRef(null);

  const searchItems = [
    { title: "Cutting Tools", detail: "Blades, polishing pads and more", path: "/products/cutting-tools", image: cuttingToolsImg },
    { title: "Drilling Tools", detail: "Corebits and diamond drill bits", path: "/products/drilling-tools", image: drillingToolsImg },
    { title: "Polishing Pad", detail: "Diamond polishing pads - R Series", path: "/products/cutting-tools#polishing-pad", image: polishingPadImg },
    { title: "Corebit Segments", detail: "Replacement diamond cutting teeth", path: "/products/cutting-tools#corebit-segments", image: corebitSegmentImg },
    { title: "Cutter Blade", detail: "Marble, granite and ceramic cutters", path: "/products/cutting-tools#cutter-blade", image: cuttingToolsImg },
    { title: "Cutting Blade", detail: "Turbo and segmented cutting discs", path: "/products/cutting-tools#cutting-blade", image: cuttingBladeImg },
    { title: "Metal Cutting", detail: "Green cutting discs", path: "/products/cutting-tools#metal-cutting", image: metalCuttingImg },
    { title: "Vacuum Brazed Bit", detail: "Gold diamond drill bit and hole saw", path: "/products/drilling-tools#vacuum-brazed-bit", image: drillingToolsImg },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? searchItems.filter((item) => `${item.title} ${item.detail}`.toLowerCase().includes(normalizedQuery))
    : searchItems.slice(0, 4);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = "";
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsProductsOpen(false);
    setIsSearchOpen(false);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsSearchOpen(false);
      event.currentTarget.blur();
    } else if (event.key === "ArrowDown" && searchResults.length) {
      event.preventDefault();
      setActiveSearchIndex((index) => (index + 1) % searchResults.length);
    } else if (event.key === "ArrowUp" && searchResults.length) {
      event.preventDefault();
      setActiveSearchIndex((index) => (index - 1 + searchResults.length) % searchResults.length);
    } else if (event.key === "Enter" && searchResults[activeSearchIndex]) {
      window.location.href = searchResults[activeSearchIndex].path;
    }
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setActiveSearchIndex(0);
    setIsSearchOpen(true);
  };

  const SearchResults = ({ mobile = false }) => (
    <div className={`${mobile ? "relative mt-2" : "absolute top-[calc(100%+8px)] left-0 right-0"} z-[70] overflow-hidden rounded-lg border border-[#DCE3EA] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.14)]`}>
          {searchResults.length ? (
            <div className="py-1.5" role="listbox" aria-label="Product suggestions">
              {searchResults.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onMouseEnter={() => setActiveSearchIndex(index)}
                  onFocus={() => setActiveSearchIndex(index)}
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                    if (mobile) closeMobileMenu();
                  }}
                  role="option"
                  aria-selected={index === activeSearchIndex}
                  className={`group flex min-w-0 items-center gap-3 border-l-2 border-transparent px-3 py-3 transition-colors hover:border-[#F97316] hover:bg-[#FFF7ED] focus-visible:border-[#F97316] focus-visible:bg-[#FFF7ED] focus-visible:outline-none sm:px-6 ${index === activeSearchIndex ? "border-[#F97316] bg-[#FFF7ED]" : ""}`}
                >
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white ring-1 ring-[#E5E7EB] transition-transform duration-200 group-hover:scale-105">
                    <SearchResultImage src={item.image} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-bold text-[#0F172A] transition-colors group-hover:text-[#C2410C]">{item.title}</span>
                    <span className="block truncate text-[11px] font-medium text-[#64748B]">{item.detail}</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-[#94A3B8] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F97316]" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-4 py-4 text-[13px] font-medium text-[#64748B]">No products found.</p>
          )}
    </div>
  );

  const SearchBox = ({ mobile = false }) => (
    <div ref={searchRef} className={`relative ${mobile ? "w-full" : "w-full"}`}>
      {mobile ? (
        <>
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setIsSearchOpen(true)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search products..."
            aria-label="Search products"
            aria-expanded={isSearchOpen}
            className="w-full h-11 pl-10 pr-3 rounded-md border border-[#DCE3EA] bg-[#F8FAFC] text-[13px] font-medium text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#1E5C96] focus:bg-white transition-colors"
          />
          {isSearchOpen && <SearchResults mobile />}
        </>
      ) : (
        <AnimatePresence initial={false}>
          {!isSearchOpen ? (
            <motion.button
              key="search-trigger"
              type="button"
              aria-label="Open product search"
              title="Search products"
              aria-expanded="false"
              onClick={() => setIsSearchOpen(true)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="flex h-10 w-10 items-center justify-center rounded-md text-[#0F172A] hover:bg-[#F1F5F9] hover:text-[#F97316] transition-colors"
            >
              <Search size={20} strokeWidth={2} />
            </motion.button>
          ) : (
            <motion.div
              key="search-panel"
              initial={{ opacity: 0, scaleX: 0.2, transformOrigin: "right" }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, scaleX: 0.2, transformOrigin: "right" }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="fixed left-0 right-0 top-[90px] z-[80] w-full rounded-none border-x-0 border-b border-t border-[#DCE3EA] bg-white p-3 shadow-[0_18px_45px_rgba(15,23,42,0.16)] sm:p-4"
            >
              <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 transition-colors focus-within:border-[#1E5C96] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1E5C96]/10 sm:px-5">
                <Search size={18} className="shrink-0 text-[#1E5C96]" />
                <input
                  autoFocus
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search products..."
                  aria-label="Search products"
                  aria-expanded="true"
                  className="h-11 min-w-0 flex-1 bg-transparent text-[14px] font-medium text-[#0F172A] placeholder:text-[#94A3B8] outline-none"
                />
                <button
                  type="button"
                  aria-label="Close product search"
                  title="Close search"
                  onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#F97316] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="mx-auto w-full max-w-[1440px]">
                <SearchResults />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );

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
    { name: "SERVICES", path: "#services" },
    { name: "CONTACT US", path: "#contact" },
  ];

  return (
    <>
      {/* ——— Main Header ——— */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md border-b border-[#DCE3EA]" : "bg-white border-b border-[#DCE3EA]"
        }`}
        style={{ display: "flex", alignItems: "center" }}
      >
        <Container className="flex h-[78px] w-full items-center justify-between gap-3 sm:h-[90px] lg:justify-normal lg:gap-5 xl:gap-8">
          {/* ——— Logo ——— */}
          <Link to="/" className="flex h-[60px] w-[140px] shrink-0 items-center sm:h-[70px] sm:w-[165px] lg:h-auto lg:w-[195px] xl:w-[220px]">
            <img
              src={logoImg}
              alt="Ryan International"
              className="h-full w-full object-cover object-center"
            />
          </Link>

          {/* ——— Desktop Navigation ——— */}
          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 lg:flex xl:gap-6">
            {navLinks.map((link, index) =>
              link.children ? (
                <div key={index} className="relative group flex items-center">
                  <a
                    href={link.path}
                    className="flex items-center gap-1 text-[13px] font-bold text-[#0F172A] hover:text-[#F97316] transition-colors relative py-2"
                  >
                    {link.name}
                  </a>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 mt-0 w-[200px] bg-white border border-[#DCE3EA] rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50 shadow-lg">
                    {link.children.map((child, ci) => (
                      <Link
                        key={ci}
                        to={child.path}
                        className="flex items-center gap-2 px-4 py-3 text-[13px] font-semibold text-[#475569] hover:text-[#F97316] hover:bg-orange-50 transition-all border-b border-[#DCE3EA] last:border-0"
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
                  className="relative text-[13px] font-bold text-[#0F172A] hover:text-[#F97316] transition-colors py-2 group"
                >
                  {link.name}
                  {/* Hover underline */}
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F97316] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </a>
              ),
            )}
          </nav>

          {/* ── Product Search ── */}
          <div className="hidden shrink-0 lg:flex">
            <SearchBox />
          </div>

          {/* ── Desktop CTA ── */}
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

          {/* ── Mobile Search ── */}
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(true);
              setIsSearchOpen(true);
            }}
            aria-label="Search products"
            title="Search products"
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#0F172A] transition-colors hover:bg-[#F1F5F9] hover:text-[#F97316] lg:hidden"
          >
            <Search size={21} strokeWidth={2} />
          </button>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => {
              if (isMobileMenuOpen) closeMobileMenu();
              else setIsMobileMenuOpen(true);
            }}
            aria-label="Toggle menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#0F172A] transition-colors hover:bg-[#F1F5F9] lg:hidden"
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
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-[78px] flex h-[calc(100dvh-78px)] max-h-[calc(100dvh-78px)] flex-col overflow-hidden border-t border-[#DCE3EA] bg-white shadow-xl sm:top-[90px] sm:h-[calc(100dvh-90px)] sm:max-h-[calc(100dvh-90px)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="px-4 pt-4">
                  <SearchBox mobile />
                </div>
                <nav className="flex flex-col p-4">
                  {navLinks.map((link, index) => (
                    <React.Fragment key={index}>
                      <div className="group mx-2 my-1 flex items-center rounded-md hover:bg-orange-50">
                        <a
                          href={link.path}
                          className="flex-1 px-2 py-3 text-[14px] font-bold text-[#0F172A] transition-colors group-hover:text-[#F97316]"
                          onClick={closeMobileMenu}
                        >
                          {link.name}
                        </a>
                        {link.children ? (
                          <button
                            type="button"
                            aria-label={`${isProductsOpen ? "Collapse" : "Expand"} products menu`}
                            aria-expanded={isProductsOpen}
                            onClick={() => setIsProductsOpen((isOpen) => !isOpen)}
                            className="flex h-10 w-10 items-center justify-center text-[#5F6B76] hover:text-[#F97316]"
                          >
                            <ChevronDown
                              size={16}
                              className={`transition-transform ${isProductsOpen ? "rotate-180" : ""}`}
                            />
                          </button>
                        ) : (
                          <ChevronRight size={16} className="mr-2 text-[#5B9BD5]" />
                        )}
                      </div>
                      {link.children && isProductsOpen && (
                        <div className="my-1 ml-4 border-l border-[#DCE3EA] pl-4">
                          {link.children.map((child, ci) => (
                            <Link
                              key={ci}
                              to={child.path}
                              className="my-1 flex items-center gap-2 rounded-md px-4 py-2 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-orange-50 hover:text-[#F97316]"
                              onClick={closeMobileMenu}
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </nav>
              </div>

              <div className="shrink-0 border-t border-[#DCE3EA] bg-[#F8FAFC] p-4 sm:p-6">
                <a
                  href="tel:+918799600155"
                  className="btn-primary w-full justify-center text-[14px]"
                  onClick={closeMobileMenu}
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
