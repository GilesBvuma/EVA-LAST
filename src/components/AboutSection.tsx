'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

const features = [
  'Engineered for Zimbabwes extreme climate — highveld winters to lowveld heat',
  'Zero maintenance — no sanding, sealing, or painting required',
  'Sustainably sourced materials with 25-year structural warranty',
  'Anti-slip surface for safety around pools and wet areas',
  'Resistant to rot, insects, and fungal growth',
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 px-6 lg:px-12 bg-charcoal relative overflow-hidden"
    >
      {/* Warm glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #B5121B 0%, transparent 70%)', transform: 'translate(30%, -50%)' }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="order-2 lg:order-1"
          >
            <p className="text-bronze text-xs tracking-[0.4em] uppercase mb-5">Our Philosophy</p>
            <h2
              className="text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
            >
              Built for the<br />
              <span className="italic text-wood-light">African Outdoors</span>
            </h2>
            <div className="w-16 h-px bg-bronze mb-8" />
            <p className="text-white/60 text-base leading-relaxed mb-6">
              EVA LAST Zimbabwe brings world-class composite decking technology to the heart of Africa.
              Our boards are engineered to withstand Zimbabwe's unique climate — intense UV, seasonal rains,
              and temperature extremes — while delivering the warmth and texture of natural timber.
            </p>
            <p className="text-white/60 text-base leading-relaxed mb-10">
              We believe your outdoor space should be an extension of your living area — beautiful,
              low-maintenance, and built to last generations.
            </p>

            {/* Feature list */}
            <ul className="space-y-4">
              {features.map((feat, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3 text-white/70 text-sm leading-relaxed"
                >
                  <CheckCircle size={17} className="text-bronze flex-shrink-0 mt-0.5" />
                  {feat}
                </motion.li>
              ))}
            </ul>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex gap-12 mt-12 pt-10 border-t border-white/8"
            >
              {[
                { value: '25+', label: 'Year Warranty' },
                { value: '500+', label: 'Projects Done' },
                { value: '100%', label: 'Eco Friendly' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-4xl font-extrabold uppercase tracking-tight text-bronze mb-1"
                    style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[11px] tracking-widest uppercase text-white/40">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative h-[500px] lg:h-[650px] rounded-xl overflow-hidden">
              <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
                <Image
                  src="/images/image5.jpeg"
                  alt="EVA LAST decking installation Zimbabwe"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-tl from-charcoal/50 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 glass-dark rounded-xl p-6 shadow-2xl"
            >
              <p className="text-xs tracking-widest uppercase text-bronze mb-1">Certified</p>
              <p
                className="text-2xl font-extrabold uppercase tracking-tight text-white"
                style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
              >
                ISO Compliant
              </p>
              <p className="text-white/40 text-xs mt-1">International quality standards</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
