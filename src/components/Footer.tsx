'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

const footerLinks = {
  Navigation: ['Home', 'Products', 'Gallery', 'About', 'Contact'],
  Products: ['Infinity Decking', 'Pioneer Decking', 'Apex Plus Decking', 'VistaClad Cladding'],
  Support: ['Installation Guide', 'Maintenance Tips', 'Warranty Info', 'Request a Quote'],
};

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #B5121B, #D91621, #B5121B, transparent)' }} />

      {/* Warm background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #B5121B 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-8 relative z-10">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img src="/images/logo-white.png" alt="EVA LAST Logo" className="h-10 opacity-90 mb-2" />
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-xs">
              Bringing world-class composite decking to Zimbabwe. Premium outdoor living engineered for African climates.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-8">
              {[
                { icon: MapPin, text: 'Harare, Zimbabwe' },
                { icon: Phone, text: '+263 77 123 4567' },
                { icon: Mail, text: 'info@evalast.co.zw' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={14} className="text-bronze flex-shrink-0" />
                  <span className="text-white/40 text-xs">{text}</span>
                </div>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-bronze transition-colors duration-300"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs tracking-[0.3em] uppercase text-bronze mb-6">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const id = link.toLowerCase().replace(/\s+/g, '-');
                        scrollTo(id);
                      }}
                      className="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block transition-transform"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="rounded-xl p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, rgba(181,18,27,0.12) 0%, rgba(139,94,60,0.08) 100%)',
            border: '1px solid rgba(181,18,27,0.2)',
          }}
        >
          <div>
            <h4
              className="text-2xl font-extrabold uppercase tracking-tight text-white mb-1"
              style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
            >
              Ready to transform your outdoor space?
            </h4>
            <p className="text-white/40 text-sm">Get a free consultation and quote today.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('contact')}
            className="px-8 py-3.5 text-xs tracking-widest uppercase font-semibold text-charcoal rounded-sm flex-shrink-0 transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #B5121B, #D91621)' }}
          >
            Get a Free Quote
          </motion.button>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs tracking-wide">
            © {new Date().getFullYear()} EVA LAST Zimbabwe. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
            <p className="text-white/20 text-xs tracking-widest uppercase">Harare, Zimbabwe</p>
          </div>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use'].map((item) => (
              <button key={item} className="text-white/20 hover:text-white/50 text-xs transition-colors duration-300">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
