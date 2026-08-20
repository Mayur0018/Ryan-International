import React from 'react';
import Hero from '../components/Hero/Hero';
import FeatureStrip from '../components/FeatureStrip/FeatureStrip';
import Products from '../components/Products/Products';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Founder from '../components/Founder/Founder';
import Certificates from '../components/Certificates/Certificates';
import CTA from '../components/CTA/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <Products />
      <About />
      <Services />
      <Founder />
      <Certificates />
      <CTA />
    </>
  );
};

export default Home;
