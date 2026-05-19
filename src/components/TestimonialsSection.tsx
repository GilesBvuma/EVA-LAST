'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Tendai Moyo',
    role: 'Homeowner, Borrowdale Harare',
    quote:
      'Our pool deck was transformed completely. The Infinity boards look incredible and have held up perfectly through two rainy seasons. Zero maintenance — exactly as promised.',
    rating: 5,
    initial: 'T',
  },
  {
    name: 'Rudo Chikwanda',
    role: 'Property Developer, Bulawayo',
    quote:
      'We used EVA LAST on four luxury townhouses. The finish quality is exceptional, clients are blown away every time. The team was professional from quote to installation.',
    rating: 5,
    initial: 'R',
  },
  {
    name: 'James Thornton',
    role: 'Resort Manager, Victoria Falls',
    quote:
      'Operating in a high-humidity environment near the Falls, we needed something bulletproof. EVA LAST delivered. The VistaClad cladding looks stunning and has never warped.',
    rating: 5,
    initial: 'J',
  },
  {
    name: 'Farai Mutasa',
    role: 'Architect, Harare',
    quote:
      'I specify EVA LAST on every outdoor project now. The design flexibility, colour range, and quality consistency make it the obvious choice for premium residential work.',
    rating: 5,
    initial: 'F',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-28 px-6 lg:px-12 bg-charcoal relative overflow-hidden">
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #B5121B 0, #B5121B 1px, transparent 0, transparent 60px), repeating-linear-gradient(90deg, #B5121B 0, #B5121B 1px, transparent 0, transparent 60px)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-bronze text-xs tracking-[0.4em] uppercase mb-4">Client Stories</p>
          <h2
            className="text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white mb-6"
            style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
          >
            What Our Clients <span className="italic text-bronze">Say</span>
          </h2>
          <div className="w-16 h-px bg-bronze mx-auto" />
        </motion.div>

        {/* Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="relative p-8 rounded-xl group cursor-default"
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 4px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote size={48} className="text-bronze" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star
                    key={si}
                    size={14}
                    className="text-bronze fill-bronze"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/70 text-base leading-relaxed mb-8 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-charcoal font-bold text-sm flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #B5121B, #D91621)' }}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-bronze/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
