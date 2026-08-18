import React, { useState } from 'react';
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
    <div id={id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-14 items-center">

      {/* ── Left / Right: Gallery ── */}
      <div className={`flex flex-col gap-3 w-full ${flip ? 'lg:order-2' : ''}`}>

        {/* Main image viewer */}
        <div
          className="relative w-full rounded-[18px] overflow-hidden
            border border-white/10 bg-white
            shadow-[0_8px_32px_rgba(0,0,0,0.35)]
            flex items-center justify-center"
          style={{ height: 'clamp(220px, 38vw, 350px)' }}
        >
          <div className="absolute inset-0 shadow-[inset_0_0_18px_rgba(0,0,0,0.06)] rounded-[18px] pointer-events-none z-10" />

          <img
            src={allImages[selected]}
            alt={`${badgeLabel} view ${selected + 1}`}
            className="max-w-full max-h-full object-contain p-5"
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
                className={`rounded-[10px] overflow-hidden border-2 bg-white
                  transition-all duration-200 cursor-pointer
                  ${selected === i
                    ? 'border-[#F47B20] shadow-[0_0_0_3px_rgba(244,123,32,0.22)] scale-[1.05]'
                    : 'border-white/10 opacity-50 hover:opacity-85 hover:border-[#F47B20]/40'
                  }`}
                style={{ height: 'clamp(50px, 8vw, 70px)' }}
              >
                <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-contain p-1.5" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Details column ── */}
      <div className={`flex flex-col gap-4 ${flip ? 'lg:order-1' : ''}`}>

        {/* Badge — always shows the fixed `name` prop */}
        <span className="inline-flex items-center
          bg-[#F47B20]/15 text-[#F47B20]
          text-[11px] font-bold uppercase tracking-widest
          px-4 py-1.5 rounded-full border border-[#F47B20]/30 w-fit">
          {badgeLabel}
        </span>

        {/* Headline — changes per selected image in dynamic mode */}
        <h2
          className="text-[20px] md:text-[26px] font-bold text-white leading-tight
            transition-all duration-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(6px)' }}
        >
          {activeHeadline}
        </h2>

        {/* Description — changes per selected image in dynamic mode */}
        <div
          className="text-[#C8D4DE] text-[13px] md:text-[14px] leading-[185%] font-medium
            bg-[#152E44] rounded-[12px] border border-white/10 p-4
            shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
            transition-all duration-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(6px)' }}
        >
          {activeDescription}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <a href="tel:+918799600155" className="flex-1">
            <Button variant="primary" showArrow className="w-full">
              <Phone size={14} strokeWidth={2} /> Enquire Now
            </Button>
          </a>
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
