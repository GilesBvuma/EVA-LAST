'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const products = [
  {
    id: 'infinity',
    name: 'Infinity Decking',
    tagline: 'Boundless Elegance',
    description:
      'Our flagship composite board engineered for flawless outdoor spaces. Deep wood grain texture with UV-stabilized finish that resists fading for decades.',
    image: '/images/image1.jpg',
    accent: '#B5121B',
  },
  {
    id: 'pioneer',
    name: 'Pioneer Decking',
    tagline: 'Built to Last',
    description:
      "The hardworking choice for high-traffic outdoor areas. Pioneers reinforced core delivers exceptional load-bearing strength without sacrificing beauty.",
    image: '/images/image2.jpg',
    accent: '#8A0D14',
  },
  {
    id: 'apex',
    name: 'Apex Plus Decking',
    tagline: 'Summit Performance',
    description:
      "Our most advanced co-extruded board with a protective shell on all four sides. Unmatched stain, scratch, and moisture resistance for Zimbabwes climate.",
    image: '/images/image3.jpg',
    accent: '#D91621',
  },
  {
    id: 'vistaclad',
    name: 'VistaClad Wall Cladding',
    tagline: 'Architectural Depth',
    description:
      'Transform any facade with rich composite cladding. VistaClad brings warmth, texture, and permanence to walls, feature walls, and exterior soffits.',
    image: '/images/image4.jpg',
    accent: '#8A0D14',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function ProductsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="products" className="py-28 px-6 lg:px-12 bg-charcoal-800 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #B5121B 0, #B5121B 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-bronze text-xs tracking-[0.4em] uppercase mb-4">Our Collection</p>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white mb-6"
            style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
          >
            Decking <span className="italic text-wood-light">Redefined</span>
          </h2>
          <div className="w-16 h-px bg-bronze mx-auto mb-6" />
          <p className="text-white/50 max-w-xl mx-auto text-base leading-relaxed">
            Each board is engineered to perform beautifully in Zimbabwe's climate — from the highveld to the lowveld.
          </p>
        </motion.div>

        {/* Product Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative bg-charcoal-700 rounded-lg overflow-hidden cursor-pointer border border-white/5 hover:border-bronze/30 transition-colors duration-500"
              style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.4)' }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />
                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800 via-transparent to-transparent" />
                {/* Tagline badge */}
                <div className="absolute top-4 left-4">
                  <span className="glass px-3 py-1 rounded-full text-[10px] tracking-widest text-bronze uppercase">
                    {product.tagline}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-2xl font-extrabold uppercase tracking-tight text-white mb-2 group-hover:text-bronze-light transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
                >
                  {product.name}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{product.description}</p>
                <button className="flex items-center gap-2 text-bronze text-xs tracking-widest uppercase font-medium hover:gap-4 transition-all duration-300 group/btn">
                  Learn More
                  <span className="w-8 h-px bg-bronze group-hover/btn:w-12 transition-all duration-300" />
                </button>
              </div>

              {/* Bottom accent bar */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${product.accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
