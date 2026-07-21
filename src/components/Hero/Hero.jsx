import React from 'react';
import Container from '../Container/Container';
import { ArrowRight, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '88vh' }}>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Industrial Manufacturing"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.45) 100%)' }} />
        {/* Red accent line at top */}
        <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#FF675B]" />
      </div>

      <Container className="relative z-10 w-full flex items-center" style={{ minHeight: '88vh' }}>
        <div className="w-full max-w-[700px] flex flex-col py-20">

          {/* Tag */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#FF675B]" />
            <span className="text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.2em]">
              Welcome to Ryan International
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-black text-white leading-[1.05] mb-6"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(40px, 6vw, 80px)',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
            }}
          >
            YOUR ONE STOP FOR{' '}
            <span style={{ color: '#FF675B' }}>
              PREMIUM GLASS
            </span>
            {' '}&{' '}
            <span className="text-white">INDUSTRIAL TOOLS</span>
          </h1>

          {/* Sub-copy */}
          <p className="text-[#AAAAAA] text-[15px] font-medium leading-[180%] mb-10 max-w-[540px]">
            Discover our premium range of glass products and industrial tools
            crafted for excellence and durability. Bringing innovation and
            quality to your architecture since 2009.
          </p>

          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-14">
            <button
              className="btn-red text-[13px]"
              onClick={() => {
                const el = document.getElementById('products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Products <ArrowRight size={16} />
            </button>
            <button
              className="btn-outline-white text-[13px]"
              onClick={() => {
                const el = document.getElementById('about');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              About Us
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-0 border-t border-white/10 pt-8">
            {[
              { value: '15+', label: 'Years Experience' },
              { value: '500+', label: 'Projects Done' },
              { value: '3', label: 'Certifications' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col pr-8 mr-8 border-r border-white/15 last:border-0 last:mr-0 last:pr-0"
              >
                <span
                  className="font-black text-white leading-none mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '40px', color: '#FF675B' }}
                >
                  {stat.value}
                </span>
                <span className="text-[12px] text-[#AAAAAA] font-medium uppercase tracking-[0.1em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </Container>

      {/* Bottom diagonal slash */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[60px] bg-white"
        style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
      />
    </section>
  );
};

export default Hero;
