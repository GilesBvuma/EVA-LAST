'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-28 px-6 lg:px-12 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a1a1a 0%, #0f0a05 100%)' }}
    >
      {/* Warm glow background */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(181,18,27,0.12) 0%, transparent 70%)' }}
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
          <p className="text-bronze text-xs tracking-[0.4em] uppercase mb-4">Get In Touch</p>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white mb-6"
            style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
          >
            Transform Your{' '}
            <span className="italic text-bronze">Outdoor Space</span>
          </h2>
          <div className="w-16 h-px bg-bronze mx-auto mb-6" />
          <p className="text-white/50 max-w-lg mx-auto text-base leading-relaxed">
            Ready to elevate your outdoor living? Our team of decking specialists is here to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-10"
          >
            <div>
              <h3
                className="text-2xl font-extrabold uppercase tracking-tight text-white mb-6"
                style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
              >
                Contact Information
              </h3>
              <div className="space-y-6">
                {[
                  { icon: MapPin, label: 'Location', value: 'Harare, Zimbabwe' },
                  { icon: Phone, label: 'Phone', value: '+263 77 123 4567' },
                  { icon: Mail, label: 'Email', value: 'info@evalast.co.zw' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(181,18,27,0.12)', border: '1px solid rgba(181,18,27,0.2)' }}
                    >
                      <Icon size={18} className="text-bronze" />
                    </div>
                    <div>
                      <p className="text-white/30 text-xs tracking-widest uppercase mb-0.5">{label}</p>
                      <p className="text-white/80 text-sm">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Opening hours */}
            <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-bronze text-xs tracking-widest uppercase mb-4">Business Hours</p>
              {[
                { day: 'Monday – Friday', hours: '08:00 – 17:00' },
                { day: 'Saturday', hours: '08:00 – 13:00' },
                { day: 'Sunday', hours: 'Closed' },
              ].map(({ day, hours }) => (
                <div key={day} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="text-white/50 text-xs">{day}</span>
                  <span className="text-white/80 text-xs">{hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 rounded-xl"
                style={{ background: 'rgba(181,18,27,0.06)', border: '1px solid rgba(181,18,27,0.2)' }}
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'rgba(181,18,27,0.15)' }}>
                  <Send size={28} className="text-bronze" />
                </div>
                <h3
                  className="text-3xl font-extrabold uppercase tracking-tight text-white mb-3"
                  style={{ fontFamily: 'var(--font-montserrat), Montserrat, sans-serif' }}
                >
                  Message Sent
                </h3>
                <p className="text-white/50 text-sm max-w-xs leading-relaxed">
                  Thank you for reaching out. Our team will contact you within one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      value={formState.name}
                      onChange={handleChange}
                      className="form-input w-full px-5 py-4 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={handleChange}
                      className="form-input w-full px-5 py-4 rounded-lg text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+263 ..."
                    value={formState.phone}
                    onChange={handleChange}
                    className="form-input w-full px-5 py-4 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell us about your project..."
                    value={formState.message}
                    onChange={handleChange}
                    className="form-input w-full px-5 py-4 rounded-lg text-sm resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ background: 'linear-gradient(135deg, #B5121B 0%, #D91621 50%, #8A0D14 100%)' }}
                >
                  Send Message
                  <Send size={16} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
