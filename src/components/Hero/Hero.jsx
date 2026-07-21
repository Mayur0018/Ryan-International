import React from 'react';
import Container from '../Container/Container';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: 'min(88vh, 700px)' }}>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Industrial Manufacturing"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 55%, rgba(0,0,0,0.50) 100%)' }} />
        <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#1B84C6]" />
      </div>

      <Container className="relative z-10 w-full flex items-center" style={{ minHeight: 'min(88vh, 700px)' }}>
        <div className="w-full flex flex-col py-14 sm:py-16 md:py-20">

          {/* Tag */}
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <div className="w-6 sm:w-8 h-[2px] bg-[#1B84C6] flex-shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold text-[#1B84C6] uppercase tracking-[0.18em]">
              Welcome to Ryan International
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-black text-white leading-[1.05] mb-4 sm:mb-6"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(28px, 7vw, 80px)',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
            }}
          >
            YOUR ONE STOP FOR{' '}
            <span style={{ color: '#1A84B8' }}>PREMIUM GLASS</span>
            {' '}&{' '}
            <span className="text-white">INDUSTRIAL TOOLS</span>
          </h1>

          {/* Sub-copy */}
          <p className="text-[#5E6E82] text-[13px] sm:text-[14px] md:text-[15px] font-medium leading-[175%] mb-7 sm:mb-10 max-w-[540px]">
            Discover our premium range of glass products and industrial tools
            crafted for excellence and durability. Bringing innovation and
            quality to your architecture since 2009.
          </p>

          {/* CTA Row */}
          <div className="flex flex-row gap-3 sm:gap-4 mb-10 sm:mb-14">
            <button
              className="btn-primary text-[11px] sm:text-[13px]"
              style={{ padding: '0 16px', height: '40px' }}
              onClick={() => {
                const el = document.getElementById('products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Products <ArrowRight size={14} />
            </button>
            <button
              className="btn-outline-white text-[11px] sm:text-[13px]"
              style={{ padding: '0 16px', height: '40px' }}
              onClick={() => {
                const el = document.getElementById('about');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              About Us
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex flex-row gap-0 border-t border-white/10 pt-6 sm:pt-8">
            {[
              { value: '15+', label: 'Years Exp.' },
              { value: '500+', label: 'Projects' },
              { value: '3', label: 'Certifications' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col pr-4 sm:pr-8 mr-4 sm:mr-8 border-r border-white/15 last:border-0 last:mr-0 last:pr-0"
              >
                <span
                  className="font-black leading-none mb-1"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(24px, 5vw, 40px)', color: '#1A84B8' }}
                >
                  {stat.value}
                </span>
                <span className="text-[9px] sm:text-[11px] text-[#5E6E82] font-medium uppercase tracking-[0.08em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </Container>

      {/* Bottom diagonal slash */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[40px] sm:h-[60px] bg-white"
        style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
      />
    </section>
  );
};

export default Hero;
