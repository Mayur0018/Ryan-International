import React from 'react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import { Shield, Award, Globe } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Done' },
  { value: '3',   label: 'Certifications' },
];

const Hero = () => {
  return (
    <section className="relative w-full min-h-[680px] md:min-h-[780px] bg-white overflow-hidden flex items-center">

      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Modern Glass Building"
          className="w-full h-full object-cover object-center"
        />
        {/* Left-to-Right fade for desktop / Top-to-Bottom for mobile */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/98 via-white/90 to-white/60 md:bg-gradient-to-r md:from-white/98 md:via-white/88 md:to-white/20" />
        {/* Subtle blue tint on far right for depth */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0D3B82]/10 to-transparent" />
      </div>

      <Container className="relative z-10 w-full py-10 md:py-16">
        <div className="w-full md:w-[58%] lg:w-[52%] flex flex-col">

          {/* Tag */}
          <span className="section-tag w-fit">
            <Shield size={11} />
            Welcome to Ryan International
          </span>

          {/* Headline */}
          <h1 className="text-[28px] md:text-[36px] lg:text-[42px] font-bold font-['Poppins'] text-[#0F172A] leading-[1.2] mb-5">
            Transforming Spaces with{' '}
            <span className="text-gradient">Premium Glass</span>{' '}
            &amp; Industrial Tools
          </h1>

          {/* Sub-copy */}
          <p className="text-[#64748B] text-[14px] font-medium leading-[170%] mb-8 max-w-[480px]">
            Discover our premium range of glass products and industrial tools
            crafted for excellence and durability. We bring innovation to your architecture.
          </p>

          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
            <Button variant="primary" showArrow className="w-full sm:w-auto">
              Explore Products
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto">
              About Us
            </Button>
          </div>



        </div>
      </Container>
    </section>
  );
};

export default Hero;
