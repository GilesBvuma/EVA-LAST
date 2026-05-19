'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const galleryImages = [
  { src: '/images/pool-deck.jpg',    alt: 'Luxury pool deck installation',    span: 'tall'   },
  { src: '/images/image7.png',       alt: 'Rooftop entertainment deck',       span: 'normal' },
  { src: '/images/terrace-deck.jpg', alt: 'Garden terrace decking',           span: 'normal' },
  { src: '/images/image3.jpg',       alt: 'Modern outdoor living space',      span: 'tall'   },
  { src: '/images/wall-clad.jpg',    alt: 'VistaClad wall feature',           span: 'normal' },
  { src: '/images/image6.jpeg',      alt: 'Premium composite deck',           span: 'normal' },
  { src: '/images/image4.jpg',       alt: 'Outdoor living space',             span: 'normal' },
];

function GalleryCard({
  image,
  index,
}: {
  image: (typeof galleryImages)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? '4%' : '-4%', index % 2 === 0 ? '-4%' : '4%']);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="masonry-item group relative overflow-hidden rounded-xl cursor-pointer"
      style={{
        height: image.span === 'tall' ? '420px' : '280px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
      }}
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </motion.div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Hover text */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
      >
        <p className="text-white/90 text-sm tracking-wide">{image.alt}</p>
        <div className="w-8 h-px bg-bronze mt-2" />
      </motion.div>

      {/* Corner accent */}
      <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-sm" />
      <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-bronze/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-sm" />
    </motion.div>
  );
}

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="py-28 px-6 lg:px-12 bg-charcoal-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-bronze text-xs tracking-[0.4em] uppercase mb-4">Our Work</p>
          <h2
            className="text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white mb-6"
            style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
          >
            Project <span className="italic text-wood-light">Gallery</span>
          </h2>
          <div className="w-16 h-px bg-bronze mx-auto mb-6" />
          <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
            Explore our portfolio of premium decking installations across Zimbabwe.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryImages.map((img, i) => (
            <GalleryCard key={img.src} image={img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
