'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Droplets, Wrench, Leaf, Clock, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'UV Resistant',
    description: 'Advanced UV stabilizers prevent colour fading even under Zimbabwes relentless sun.',
  },
  {
    icon: Droplets,
    title: 'Waterproof',
    description: 'Fully waterproof core with a sealed surface — perfect for pool decks and rainy seasons.',
  },
  {
    icon: Wrench,
    title: 'Low Maintenance',
    description: 'No sanding, sealing, or staining ever. Just occasional cleaning and you\'re done.',
  },
  {
    icon: Leaf,
    title: 'Eco Friendly',
    description: 'Made from recycled wood fibre and plastic. A sustainable choice for a better future.',
  },
  {
    icon: Clock,
    title: 'Long Lifespan',
    description: 'Engineered to last 25+ years with a structural warranty backed by EVA LAST.',
  },
  {
    icon: Sparkles,
    title: 'Premium Finish',
    description: 'Deep embossed wood grain textures that look and feel like real hardwood timber.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-28 px-6 lg:px-12 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #111111 0%, #1a1208 50%, #111111 100%)' }}>
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-5 pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(circle, #B5121B 0%, transparent 70%)' }}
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
          <p className="text-bronze text-xs tracking-[0.4em] uppercase mb-4">Why Choose Us</p>
          <h2
            className="text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white mb-6"
            style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
          >
            Engineered for <span className="italic text-bronze">Excellence</span>
          </h2>
          <div className="w-16 h-px bg-bronze mx-auto" />
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group relative p-8 rounded-xl cursor-default transition-all duration-400"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
                }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at 30% 30%, rgba(181,18,27,0.06) 0%, transparent 70%)' }}
                />

                {/* Icon */}
                <div className="relative mb-5 inline-flex items-center justify-center w-12 h-12 rounded-lg"
                  style={{ background: 'rgba(181,18,27,0.12)', border: '1px solid rgba(181,18,27,0.2)' }}>
                  <Icon size={22} className="text-bronze group-hover:text-bronze-light transition-colors duration-300" />
                </div>

                {/* Accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-bronze/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <h3
                  className="text-xl font-medium text-white mb-3 group-hover:text-bronze-light transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif', fontSize: '1.35rem' }}
                >
                  {feat.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
