import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../Container/Container';
import { CheckCircle2, ArrowRight } from 'lucide-react';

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
    <section id="products" className="py-[60px] md:py-[80px] bg-white">
      <Container>
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#FF675B]" />
            <span className="text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.2em]">
              Our Products
            </span>
            <div className="w-8 h-[2px] bg-[#FF675B]" />
          </div>
          <h2
            className="font-black text-[#111111] leading-tight mb-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', textTransform: 'uppercase' }}
          >
            Premium Glass & Industrial Tools
          </h2>
          <div className="w-[50px] h-[3px] bg-[#FF675B] mx-auto mb-4" />
          <p className="text-[#777777] text-[14px] font-medium max-w-lg mx-auto leading-[170%]">
            Top-tier imported materials and professional-grade tools to ensure
            your projects meet the highest standards.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {productsList.map((product) => (
            <div
              key={product.id}
              className="group bg-white overflow-hidden flex flex-col industrial-card border border-[#EEEEEE]"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}
            >
              {/* Image */}
              <div className="relative w-full h-[230px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-600"
                />
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                {/* Tag badge */}
                <span className="absolute top-4 left-0 bg-[#FF675B] text-white text-[10px] font-black uppercase tracking-[0.12em] px-4 py-1.5">
                  {product.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow bg-white">
                <h3
                  className="font-black text-[#111111] mb-4 leading-tight"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '22px', textTransform: 'uppercase' }}
                >
                  {product.title}
                </h3>

                <ul className="flex flex-col gap-3 mb-6 flex-grow">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#555555] text-[13px] font-medium">
                      <div className="w-4 h-4 bg-[#FF675B] flex items-center justify-center flex-shrink-0 mt-[2px]">
                        <CheckCircle2 size={10} className="text-white" strokeWidth={3} />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link to={product.link || '/'} className="w-full block mt-auto">
                  <button className="btn-red w-full justify-center">
                    View Details <ArrowRight size={14} />
                  </button>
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
