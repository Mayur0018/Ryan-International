import React from 'react';
import { motion } from 'framer-motion';
import { Ship, Globe2, Truck, FileCheck, ClipboardList, ShieldCheck, Clock, Users, Headphones, Anchor } from 'lucide-react';
import Container from '../Container/Container';
import bannerImg from '../../assets/ServiceBanner.png';

const services = [
  {
    id: 1,
    icon: <Globe2 size={32} className="text-[#38BDF8]" strokeWidth={1.5} />,
    title: "Import & Export",
    description: "We facilitate international movement of goods between suppliers, manufacturers, traders, and buyers, with a focus on efficient coordination and compliant trade processes."
  },
  {
    id: 2,
    icon: <Ship size={32} className="text-[#38BDF8]" strokeWidth={1.5} />,
    title: "International Trade",
    description: "We support businesses in managing cross-border trade activities, including supplier coordination, commercial documentation, shipment planning, and trade execution."
  },
  {
    id: 3,
    icon: <Truck size={32} className="text-[#38BDF8]" strokeWidth={1.5} />,
    title: "Shipping & Logistics",
    description: "We coordinate shipping and logistics solutions designed to ensure goods move safely and efficiently from origin to destination."
  },
  {
    id: 4,
    icon: <ShieldCheck size={32} className="text-[#38BDF8]" strokeWidth={1.5} />,
    title: "Customs Clearance",
    description: "We assist with customs-related procedures and documentation to help ensure shipments are processed smoothly and in accordance with applicable regulations."
  },
  {
    id: 5,
    icon: <FileCheck size={32} className="text-[#38BDF8]" strokeWidth={1.5} />,
    title: "Import Documentation",
    description: "We help coordinate essential import and shipping documentation, supporting accurate and organized international trade transactions."
  }
];

const features = [
  "Reliable Trade Coordination",
  "International Shipping Support",
  "Efficient Logistics Management",
  "Customs Clearance Assistance",
  "Professional Documentation Support",
  "Transparent Communication",
  "Customer-Focused Service",
  "End-to-End Trade Coordination"
];

const Services = () => {
  return (
    <section id="services" className="bg-[#F8FAFC] py-20 md:py-28 relative overflow-hidden">
      <Container className="relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#1E5C96]" />
            <span className="text-[13px] font-bold text-[#1E5C96] uppercase tracking-[0.15em]">
              Our Core Services
            </span>
            <div className="w-12 h-[1px] bg-[#1E5C96]" />
          </div>
          <h2 className="font-bold text-[#0F172A] text-[32px] sm:text-[36px] md:text-[40px] leading-[1.2] mb-6">
            Global Trade, <span className="text-[#1E5C96]">Simplified</span>
          </h2>
          <p className="text-[#64748B] text-[15px] leading-[1.7]">
            At RYAN INTERNATIONAL, we believe successful international trade depends on reliability, transparency, communication, and timely execution.
          </p>
        </div>
      </Container>

      {/* Import to Doorstep Banner - FULL WIDTH */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7 }}
        className="w-full overflow-hidden mb-24 shadow-[0_10px_40px_rgba(4,32,59,0.15)]"
      >
        <img
          src={bannerImg}
          alt="Import to Doorstep - We handle it all, you receive with ease"
          className="w-full h-auto object-cover"
        />
      </motion.div>

      <Container className="relative z-10">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-[rgba(0,0,0,0.05)] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              <div className="w-16 h-16 rounded-xl bg-[#04203B] flex items-center justify-center mb-6 group-hover:bg-[#F97316] transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-[#0F172A] font-bold text-[20px] mb-3 group-hover:text-[#1E5C96] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#64748B] text-[14px] leading-[1.7]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>



        {/* Why Choose Us & Approach Layout */}
        <div className="bg-[#04203B] rounded-[24px] overflow-hidden flex flex-col lg:flex-row relative shadow-[0_10px_40px_rgba(4,32,59,0.2)]">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

          <div className="lg:w-1/2 p-10 md:p-16 relative z-10">
            <h3 className="text-[#38BDF8] font-bold text-[13px] uppercase tracking-[0.15em] mb-4">Our Approach</h3>
            <h4 className="text-white font-bold text-[28px] md:text-[32px] leading-[1.2] mb-6">
              Your Trusted Partner in Global Trade & Logistics
            </h4>
            <p className="text-[#94A3B8] text-[15px] leading-[1.7] mb-8">
              We work closely with clients, suppliers, shipping partners, freight forwarders, and customs-related stakeholders to coordinate each stage of the shipment process. We aim to build long-term business relationships by delivering professional coordination, dependable service, and practical solutions for international trade.
            </p>

            <a href="#contact" className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold px-8 py-4 rounded-lg transition-colors uppercase tracking-[0.08em] text-[13px]">
              Discuss Your Project
            </a>
          </div>

          <div className="lg:w-1/2 bg-[#0A2746] p-10 md:p-16 border-t lg:border-t-0 lg:border-l border-white/10 relative z-10">
            <h3 className="text-white font-bold text-[24px] mb-8">Why Choose RYAN INTERNATIONAL?</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#1E5C96]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  </div>
                  <span className="text-[#C8D4DE] text-[14px] font-medium leading-[1.4]">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </Container>
    </section>
  );
};

export default Services;
