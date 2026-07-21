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
    <section id="products" className="py-10 sm:py-14 md:py-[70px] bg-white">
      <Container>
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px] bg-[#FF675B]" />
            <span className="text-[10px] sm:text-[12px] font-bold text-[#FF675B] uppercase tracking-[0.18em]">
              Our Products
            </span>
            <div className="w-6 h-[2px] bg-[#FF675B]" />
          </div>
          <h2
            className="font-black text-[#111111] leading-tight mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(22px, 5vw, 44px)', textTransform: 'uppercase' }}
          >
            Premium Glass & Industrial Tools
          </h2>
          <div className="w-[40px] h-[3px] bg-[#FF675B] mx-auto mb-3" />
          <p className="text-[#777777] text-[13px] font-medium max-w-lg mx-auto leading-[165%]">
            Top-tier imported materials and professional-grade tools to ensure
            your projects meet the highest standards.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {productsList.map((product) => (
            <div
              key={product.id}
              className="group bg-white overflow-hidden flex flex-col industrial-card border border-[#EEEEEE]"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}
            >
              {/* Image */}
              <div className="relative w-full overflow-hidden" style={{ height: 'clamp(170px, 25vw, 230px)' }}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                <span className="absolute top-3 left-0 bg-[#FF675B] text-white text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] px-3 py-1">
                  {product.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
                <h3
                  className="font-black text-[#111111] mb-3 leading-tight"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(17px, 3vw, 22px)', textTransform: 'uppercase' }}
                >
                  {product.title}
                </h3>

                <ul className="flex flex-col gap-2 sm:gap-3 mb-4 sm:mb-5 flex-grow">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 sm:gap-3 text-[#555555] text-[12px] sm:text-[13px] font-medium">
                      <div className="w-4 h-4 bg-[#FF675B] flex items-center justify-center flex-shrink-0 mt-[2px]">
                        <CheckCircle2 size={9} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="leading-[160%]">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link to={product.link || '/'} className="w-full block mt-auto">
                  <button className="btn-red w-full justify-center" style={{ fontSize: '11px', height: '38px' }}>
                    View Details <ArrowRight size={13} />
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
