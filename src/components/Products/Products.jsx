import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../Container/Container';
import Button from '../Button/Button';
import { CheckCircle2 } from 'lucide-react';

const productsList = [
  {
    id: 1,
    tag: 'Glass',
    title: 'Premium Glass Products',
    features: [
      'Clear, Frosted, Tinted, Reflective, Laminated Glass',
      'Meets highest international standards of clarity & strength',
      'Available in 3mm, 5mm, 8mm, 10mm, 12mm thicknesses',
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/#products',
  },
  {
    id: 2,
    tag: 'Tools',
    title: 'Drilling Tools',
    features: [
      'Made as per international industrial standards',
      'Perfect high working performance without breaking',
      'Sizes available: 6.5mm-75mm (small) & 2"-8" (big)',
    ],
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/products/drilling-tools',
  },
  {
    id: 3,
    tag: 'Blades',
    title: 'Cutting Tools',
    features: [
      'Cutting-edge tools for Granite, Marble & Sandstone',
      'Better cutting sharpness and trimming efficiency',
      'Excellent comprehensive performance and long lifespan',
    ],
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/products/cutting-tools',
  },
];

const Products = () => {
  return (
    <section id="products" className="py-[40px] md:py-[50px] bg-white">
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="section-tag mx-auto">Our Products</span>
          <h2 className="text-[20px] md:text-[24px] font-bold text-[#0F172A] mb-4 leading-tight">
            Premium Glass &amp; Industrial Tools
          </h2>
          <p className="text-[#64748B] text-[14px] font-medium max-w-xl mx-auto leading-[165%]">
            Top-tier imported materials and professional-grade tools to ensure
            your projects meet the highest standards.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {productsList.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-[20px] shadow-card border border-[#E6EDF5] overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-premium transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-[220px] md:h-[240px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                {/* Tag badge */}
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#0D3B82] text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-[#C3DEFF]">
                  {product.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="text-[18px] font-semibold text-[#0F172A] mb-4">{product.title}</h3>

                <ul className="flex flex-col gap-3 mb-6 flex-grow">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#64748B] text-[14px] font-medium">
                      <CheckCircle2 size={17} className="text-[#16A34A] shrink-0 mt-[2px]" strokeWidth={2.5} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link to={product.link || '/'} className="w-full block">
                  <Button variant="secondary" className="w-full text-[13px] h-[40px]">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Products;
