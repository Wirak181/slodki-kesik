import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const centerY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#4D3D3D] px-6 pt-24 pb-20 text-[#ECE2CE] paper-grain"
    >
      {/* Miękka poświata atelier */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(236,226,206,0.09)_0%,rgba(77,61,61,0)_60%)]"
      />

      {/* Lewy kadr paralaksy (desktop) */}
      <motion.div
        style={{ y: leftY }}
        initial={{ opacity: 0, x: -40, rotate: -3 }}
        animate={{ opacity: 1, x: 0, rotate: -2 }}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-6 bottom-20 hidden w-48 overflow-hidden rounded-t-full rounded-b-2xl border border-[#ECE2CE]/20 bg-[#342828] shadow-2xl lg:block xl:left-14 xl:w-56"
      >
        <img
          src="/images/cakes/thumbs/IMG_2013.jpg"
          alt="Tort Kakao & Gipsówka"
          decoding="async"
          className="h-72 w-full object-cover object-center opacity-95"
        />
      </motion.div>

      {/* Prawy kadr paralaksy (desktop) */}
      <motion.div
        style={{ y: rightY }}
        initial={{ opacity: 0, x: 40, rotate: 3 }}
        animate={{ opacity: 1, x: 0, rotate: 2 }}
        transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-6 top-32 hidden w-48 overflow-hidden rounded-t-full rounded-b-2xl border border-[#ECE2CE]/20 bg-[#342828] shadow-2xl lg:block xl:right-14 xl:w-56"
      >
        <img
          src="/images/cakes/thumbs/IMG_1400.jpg"
          alt="Tort Coquette Noir & Cream"
          decoding="async"
          className="h-72 w-full object-cover object-center opacity-95"
        />
      </motion.div>

      {/* Centralna kompozycja z logo */}
      <motion.div
        style={{ y: centerY, opacity: centerOpacity }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 inline-flex items-center rounded-full border border-[#ECE2CE]/25 bg-[#342828]/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#ECE2CE]/90"
        >
          <span>{SITE_CONFIG.subtitle}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[300px] sm:max-w-[370px]"
        >
          <img
            src="/images/logo-cream.png?v=3"
            alt="Logo Słodki Kęsik — Emilia Kęsik"
            className="mx-auto h-auto w-full select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
          />
        </motion.div>

        {/* Subtelna rysowana linia dekoracyjna */}
        <svg
          viewBox="0 0 220 16"
          className="my-6 h-4 w-44 text-[#ECE2CE]/45"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M4 8 C 52 2, 84 14, 110 8 C 136 2, 168 14, 216 8"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.55, ease: 'easeInOut' }}
          />
        </svg>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="font-[var(--font-serif)] text-2xl font-normal italic tracking-wide text-[#F8F4EC] sm:text-3xl"
        >
          {SITE_CONFIG.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58 }}
          className="mt-3 max-w-md text-sm font-light leading-relaxed text-[#ECE2CE]/75 sm:text-base"
        >
          Ręcznie zdobione torty w stylu vintage, z kokardami, żywymi kwiatami i
          autorskimi smakami. Tworzone z sercem na wyjątkowe chwile.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.72 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#realizacje"
            className="group inline-flex items-center gap-2 rounded-full bg-[#ECE2CE] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#342828] transition-all duration-300 hover:scale-[1.02] hover:bg-[#F8F4EC] hover:shadow-[0_12px_28px_rgba(0,0,0,0.22)]"
          >
            Odkryj realizacje
          </a>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 rounded-full border border-[#ECE2CE]/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#ECE2CE] transition-all duration-300 hover:border-[#ECE2CE] hover:bg-[#ECE2CE]/10"
          >
            Zapytaj o termin
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-8 text-[11px] uppercase tracking-[0.26em] text-[#ECE2CE]/55"
        >
          {SITE_CONFIG.locationsLabel}
        </motion.p>
      </motion.div>

      {/* Wskaźnik scrollowania */}
      <motion.a
        href="#o-pracowni"
        aria-label="Przewiń w dół"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#ECE2CE]/60 transition-colors hover:text-[#ECE2CE]"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Przewiń</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
