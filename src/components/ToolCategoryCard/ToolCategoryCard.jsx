import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../Button/Button';

/**
 * ToolCategoryCard
 *
 * Two usage modes:
 *
 * 1. Static  — pass `name`, `headline`, `description`, `images[]`
 *    The badge, heading and description are all fixed.
 *
 * 2. Dynamic — pass `name` (fixed badge label) + `products[]`
 *    Each product has { image, headline, description }.
 *    Clicking a thumbnail changes ONLY the heading + description.
 *    The badge (name) stays the same at all times.
 */
const ToolCategoryCard = ({
  id,
  name,        // badge label — NEVER changes
  headline,    // used only in static mode
  description, // used only in static mode
  images,      // used only in static mode
  products,    // dynamic mode: [{ image, headline, description }, ...]
  flip,
}) => {
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(true);
  const [showPhones, setShowPhones] = useState(false);
  const phoneMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (phoneMenuRef.current && !phoneMenuRef.current.contains(event.target)) {
        setShowPhones(false);
      }
    };
    
    if (showPhones) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPhones]);

  /* ---------- derived values ---------- */
  const isMulti       = Boolean(products && products.length > 0);
  const allImages     = isMulti ? products.map(p => p.image)       : (images || []);
  const activeHeadline    = isMulti ? products[selected].headline    : headline;
  const activeDescription = isMulti ? products[selected].description : description;
  // badge label is ALWAYS the `name` prop — never from products array
  const badgeLabel    = name;

  /* ---------- switch handler ---------- */
  const switchTo = (i) => {
    if (i === selected) return;
    setVisible(false);
    setTimeout(() => { setSelected(i); setVisible(true); }, 160);
  };

  const prev = () => switchTo((selected - 1 + allImages.length) % allImages.length);
  const next = () => switchTo((selected + 1) % allImages.length);

  /* ---------- render ---------- */
  return (
    <div id={id} className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-6 xl:gap-10 items-center py-2">

      {/* ── Left / Right: Gallery ── */}
      <div className={`flex flex-col gap-3 w-full ${flip ? 'lg:order-2' : ''}`}>

        {/* Main image viewer */}
        <div
            className="relative w-full rounded-[16px] overflow-hidden
            border border-white/10 bg-[#10283D]
            shadow-[0_14px_36px_rgba(0,0,0,0.24)]
            flex items-center justify-center"
          style={{ height: 'clamp(280px, 36vw, 380px)' }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_42%,rgba(0,0,0,0.14))] pointer-events-none" />
          <img
            src={allImages[selected]}
            alt={`${badgeLabel} view ${selected + 1}`}
            className="relative z-[1] w-full h-full object-contain p-3 sm:p-5"
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.18s ease',
            }}
          />

          {/* Arrows */}
          {allImages.length > 1 && (
            <>
              <button onClick={prev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20
                  w-8 h-8 rounded-full flex items-center justify-center
                  bg-[#0B1F33]/65 hover:bg-[#F47B20] border border-white/20
                  backdrop-blur-sm transition-all duration-200 hover:scale-110">
                <ChevronLeft size={16} className="text-white" />
              </button>
              <button onClick={next}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20
                  w-8 h-8 rounded-full flex items-center justify-center
                  bg-[#0B1F33]/65 hover:bg-[#F47B20] border border-white/20
                  backdrop-blur-sm transition-all duration-200 hover:scale-110">
                <ChevronRight size={16} className="text-white" />
              </button>
            </>
          )}

          {/* Counter badge */}
          {allImages.length > 1 && (
            <span className="absolute bottom-2 right-3 z-20
              text-[11px] font-bold text-white
              bg-[#0B1F33]/75 backdrop-blur-sm
              px-2.5 py-0.5 rounded-full border border-white/20">
              {selected + 1} / {allImages.length}
            </span>
          )}
        </div>

        {/* Thumbnail strip */}
        {allImages.length > 1 && (
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${Math.min(allImages.length, 5)}, 1fr)` }}
          >
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => switchTo(i)}
                aria-label={`View image ${i + 1}`}
                className={`rounded-[8px] overflow-hidden border-2 bg-[#0B1F33]
                  transition-all duration-200 cursor-pointer
                  ${selected === i
                    ? 'border-[#F47B20] shadow-[0_0_0_3px_rgba(244,123,32,0.22)] scale-[1.05]'
                    : 'border-white/10 opacity-50 hover:opacity-85 hover:border-[#F47B20]/40'
                  }`}
                style={{ height: 'clamp(56px, 8vw, 72px)' }}
              >
                <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-contain p-1" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Details column ── */}
      <div className={`flex flex-col gap-4 ${flip ? 'lg:order-1' : ''} w-full max-w-[620px]`}>

        {/* Badge — always shows the fixed `name` prop */}
        <span className="inline-flex items-center
          bg-[#F47B20]/15 text-[#F47B20]
          text-[10px] font-bold uppercase tracking-[0.18em]
          px-3.5 py-1.5 rounded-full border border-[#F47B20]/30 w-fit">
          {badgeLabel}
        </span>

        {/* Headline — changes per selected image in dynamic mode */}
        <h2
          className="text-[24px] md:text-[30px] font-bold text-white leading-[1.12]
            transition-all duration-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(6px)' }}
        >
          {activeHeadline}
        </h2>

        {/* Description — changes per selected image in dynamic mode */}
        <div
          className="text-[#C8D4DE] text-[13px] md:text-[14px] leading-[1.8] font-medium
            bg-[#152E44] rounded-[10px] border border-white/10 p-5 md:p-6
            shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
            transition-all duration-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(6px)' }}
        >
          {activeDescription}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <div className="flex-1 relative" ref={phoneMenuRef}>
            <Button variant="primary" showArrow className="w-full" onClick={() => setShowPhones(!showPhones)}>
              <Phone size={14} strokeWidth={2} /> Enquire Now
            </Button>
            {showPhones && (
              <div className="absolute bottom-[calc(100%+8px)] left-0 w-full bg-[#152E44] border border-white/10 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden z-30 flex flex-col">
                <a href="tel:+919510105435" className="flex items-center justify-center gap-2 p-3 text-[13px] font-bold text-white hover:bg-[#F47B20] transition-colors border-b border-white/5">
                  <Phone size={13} strokeWidth={2.5} /> +91 9510105435
                </a>
                <a href="tel:+918799600155" className="flex items-center justify-center gap-2 p-3 text-[13px] font-bold text-white hover:bg-[#F47B20] transition-colors">
                  <Phone size={13} strokeWidth={2.5} /> +91 8799600155
                </a>
              </div>
            )}
          </div>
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

export default ToolCategoryCard;
