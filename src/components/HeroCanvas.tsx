'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from 'framer-motion';

const DESKTOP_FRAMES = 120;
const MOBILE_FRAMES  = 60;
const MOBILE_BREAKPOINT = 768;
// 3 sections × ~2 viewport heights each = 6 total
const SCROLL_MULTIPLIER = 6;
// How many frames to load before revealing the page
const PRIORITY_COUNT = 20;

function isMobile(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT;
}

function getFrameConfig() {
  const mobile = isMobile();
  return {
    total: mobile ? MOBILE_FRAMES : DESKTOP_FRAMES,
    dir: mobile ? '/deck-animation-mobile' : '/deck-animation-webp',
  };
}

function getFrameUrl(dir: string, index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `${dir}/frame-${num}.webp`;
}

// Section 1: 0.00 – 0.33  → hero intro
// Section 2: 0.33 – 0.66  → globally recognised
// Section 3: 0.66 – 1.00  → now in Zimbabwe

function Section({
  opacity,
  y,
  children,
}: {
  opacity: MotionValue<number>;
  y: MotionValue<number>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
    >
      {children}
    </motion.div>
  );
}

export default function HeroCanvas() {
  const containerRef    = useRef<HTMLDivElement>(null);
  const canvasRef       = useRef<HTMLCanvasElement>(null);
  const framesRef       = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);          // float — interpolated position
  const targetFrameRef  = useRef(0);          // int   — where scroll wants to be
  const totalFramesRef  = useRef(DESKTOP_FRAMES); // set on mount
  const rafRef          = useRef<number | null>(null);
  const isDrawingRef    = useRef(false);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // ── scroll-linked opacity/y for each section ──────────────────────────────
  // Section 1: visible 0→0.25, fades out 0.25→0.33
  const s1Opacity = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.33], [0, 1, 1, 0]);
  const s1Y       = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.33], [40, 0, 0, -60]);

  // Section 2: fades in 0.33→0.40, holds 0.40→0.58, fades out 0.58→0.66
  const s2Opacity = useTransform(scrollYProgress, [0.33, 0.40, 0.58, 0.66], [0, 1, 1, 0]);
  const s2Y       = useTransform(scrollYProgress, [0.33, 0.40, 0.58, 0.66], [60, 0, 0, -60]);

  // Section 3: fades in 0.66→0.74, holds 0.74→1.0
  const s3Opacity = useTransform(scrollYProgress, [0.66, 0.74, 0.95, 1.0], [0, 1, 1, 0]);
  const s3Y       = useTransform(scrollYProgress, [0.66, 0.74], [60, 0]);

  // ── canvas drawing ────────────────────────────────────────────────────────
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = framesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cw = canvas.width, ch = canvas.height;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale, sh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
  }, []);

  // ── preload frames (two-phase: priority + background) ──────────────────────
  useEffect(() => {
    const { total, dir } = getFrameConfig();
    totalFramesRef.current = total;

    let loaded = 0;
    const images: HTMLImageElement[] = new Array(total);
    framesRef.current = images;

    const loadImage = (i: number, highPriority: boolean): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = highPriority ? 'sync' : 'async';
        const done = () => {
          loaded++;
          setLoadProgress(Math.round((loaded / total) * 100));
          if (loaded === total) {
            setIsLoaded(true);
            setTimeout(() => setShowLoader(false), 600);
          }
          resolve();
        };
        img.onload = done;
        img.onerror = done;
        img.src = getFrameUrl(dir, i);
        images[i] = img;
      });
    };

    // Phase 1: load first PRIORITY_COUNT frames immediately (high priority)
    const priorityCount = Math.min(PRIORITY_COUNT, total);
    const priorityPromises: Promise<void>[] = [];
    for (let i = 0; i < priorityCount; i++) {
      priorityPromises.push(loadImage(i, true));
    }

    // Phase 2: after priority frames load, lazy-load the rest in small batches
    Promise.all(priorityPromises).then(() => {
      // Show the page once priority frames are ready
      drawFrame(0);
      if (!isLoaded) {
        // If all frames were priority (total <= PRIORITY_COUNT), already set
        if (loaded >= total) return;
      }

      // Load remaining frames in batches of 10, staggered with rAF
      const BATCH = 10;
      let batchStart = priorityCount;
      const loadNextBatch = () => {
        const end = Math.min(batchStart + BATCH, total);
        for (let i = batchStart; i < end; i++) {
          loadImage(i, false);
        }
        batchStart = end;
        if (batchStart < total) {
          requestAnimationFrame(loadNextBatch);
        }
      };
      requestAnimationFrame(loadNextBatch);
    });
  }, [drawFrame]);

  // ── canvas resize ─────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [drawFrame]);

  // ── scroll → target frame (no drawing here) ─────────────────────────────
  useEffect(() => {
    if (!isLoaded) return;

    const updateTarget = () => {
      const container = containerRef.current;
      if (!container) return;
      const relativeScroll    = window.scrollY - container.offsetTop;
      const scrollableDistance = container.offsetHeight - window.innerHeight;
      const progress  = Math.max(0, Math.min(1, relativeScroll / scrollableDistance));
      targetFrameRef.current  = progress * (totalFramesRef.current - 1);
    };

    // ── continuous RAF lerp loop ──────────────────────────────────────────
    const LERP = 0.12; // 0 = never moves, 1 = instant — 0.10-0.15 feels silky
    const loop = () => {
      const target  = targetFrameRef.current;
      const current = currentFrameRef.current;
      const diff    = target - current;

      if (Math.abs(diff) > 0.3) {
        // Lerp toward target
        currentFrameRef.current = current + diff * LERP;
        drawFrame(Math.round(currentFrameRef.current));
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    updateTarget(); // set initial target before loop starts
    rafRef.current = requestAnimationFrame(loop);

    window.addEventListener('scroll', updateTarget, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTarget);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isLoaded, drawFrame]);

  return (
    <>
      {/* ── Loading screen ── */}
      <AnimatePresence>
        {showLoader && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center"
          >
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <img src="/images/logo-white.png" alt="EVA LAST Logo" className="h-16 mb-6 opacity-90" />
                <p className="text-xs tracking-[0.4em] text-bronze uppercase">Zimbabwe</p>
              </motion.div>
            </div>
            <div className="w-64 h-px bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-bronze"
                style={{ width: `${loadProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <p className="mt-4 text-xs tracking-[0.25em] text-white/30 uppercase">
              Loading Experience — {loadProgress}%
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Scroll container ── */}
      <div
        id="home"
        ref={containerRef}
        style={{ height: `${SCROLL_MULTIPLIER * 100}vh` }}
        className="relative"
      >
        <div className="sticky top-0 w-full h-screen overflow-hidden">
          {/* Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ display: 'block' }} />

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/80 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)' }} />

          {!showLoader && (
            <>
              {/* ── Section 1: Hero Intro ── */}
              <Section opacity={s1Opacity} y={s1Y}>
                <div className="text-bronze text-xs md:text-sm uppercase tracking-[0.4em] mb-6 font-medium">
                  Premium Composite Decking
                </div>
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-tight mb-5 max-w-4xl"
                  style={{ fontFamily: 'Montserrat, sans-serif', textShadow: '0 4px 40px rgba(0,0,0,0.6)' }}
                >
                  Premium Composite{' '}
                  <span className="text-bronze">Decking</span>
                  <br />
                  <span className="font-medium">for Zimbabwe</span>
                </h1>
                <p className="text-base md:text-lg text-white/70 max-w-lg mb-8 leading-relaxed" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>
                  Luxury outdoor living engineered for African climates.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center pointer-events-auto">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}
                    onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-3.5 bg-bronze hover:bg-bronze-light text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-xl rounded-sm"
                  >
                    View Decking Options
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-3.5 glass border border-white/20 text-white text-xs font-medium tracking-widest uppercase hover:border-bronze/50 hover:bg-white/10 transition-all duration-300 rounded-sm"
                  >
                    Request a Quote
                  </motion.button>
                </div>
                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
                  <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
                  <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
                </div>
              </Section>

              {/* ── Section 2: Globally Recognised ── */}
              <Section opacity={s2Opacity} y={s2Y}>
                <div className="text-bronze text-xs uppercase tracking-[0.4em] mb-6 font-medium">
                  Our Story
                </div>
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white mb-6 max-w-3xl leading-tight"
                  style={{ fontFamily: 'Montserrat, sans-serif', textShadow: '0 4px 40px rgba(0,0,0,0.7)' }}
                >
                  Globally Recognised<br />
                  <span className="text-bronze">&amp; Trusted</span>
                </h2>
                <div className="w-12 h-px bg-bronze mx-auto mb-6" />
                <p
                  className="text-sm md:text-base text-white/75 max-w-2xl leading-relaxed"
                  style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
                >
                  Eva-Last is a globally recognised and trusted brand that manufactures and distributes
                  specialised bamboo plastic composite products. We also offer specialised support systems,
                  as well as expert advice, ensuring each and every build is designed to last.
                  Eva-Last composite profiles and complementary systems can be found in{' '}
                  <span className="text-bronze font-semibold">over 35 countries globally</span>. They have been
                  an imperative part of some of the world&apos;s largest building projects and withstood the test of
                  Mother Nature&apos;s harshest climates.
                </p>
              </Section>

              {/* ── Section 3: Now in Zimbabwe ── */}
              <Section opacity={s3Opacity} y={s3Y}>
                <div className="text-bronze text-xs uppercase tracking-[0.4em] mb-6 font-medium">
                  Arriving in Africa
                </div>
                <img
                  src="/images/eva-last-Zimbabwe.png"
                  alt="EVA-LAST Zimbabwe Logo"
                  className="h-40 md:h-50 lg:h-60 w-auto max-w-xl mb-2 object-contain drop-shadow-2xl"
                />
                {/* Zimbabwe accent bar */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-12 bg-bronze" />
                  {/* Zimbabwe flag colours strip */}
                  <div className="flex overflow-hidden rounded-sm" style={{ height: 6, width: 60 }}>
                    <div style={{ flex:1, background: '#006400' }} />
                    <div style={{ flex:1, background: '#FFD200' }} />
                    <div style={{ flex:1, background: '#B5121B' }} />
                    <div style={{ flex:1, background: '#000' }} />
                  </div>
                  <div className="h-px w-12 bg-bronze" />
                </div>
                <h2
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white mb-4 leading-tight"
                  style={{ fontFamily: 'Montserrat, sans-serif', textShadow: '0 4px 40px rgba(0,0,0,0.7)' }}
                >
                  Now in{' '}
                  <span className="text-bronze">Zimbabwe</span>
                </h2>
                <p className="text-sm md:text-base text-white/60 tracking-widest uppercase mb-8">
                  Eva-Last Zimbabwe — Inspired by Nature, Designed for Life.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="pointer-events-auto px-8 py-3.5 bg-bronze hover:bg-bronze-light text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-xl rounded-sm"
                >
                  Get in Touch
                </motion.button>
              </Section>
            </>
          )}
        </div>
      </div>
    </>
  );
}
