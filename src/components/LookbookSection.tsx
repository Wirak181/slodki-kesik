import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CAKE_CATEGORIES,
  CAKES,
  type CakeCategory,
  type CakeItem,
} from '../data/siteData';

interface LookbookSectionProps {
  onSelectInspiration: (cakeTitle: string) => void;
}

export function LookbookSection({ onSelectInspiration }: LookbookSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('Wszystkie');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredCakes =
    activeCategory === 'Wszystkie'
      ? CAKES
      : CAKES.filter((cake) => cake.category === activeCategory);

  const activeCake: CakeItem | null =
    lightboxIndex !== null && filteredCakes[lightboxIndex]
      ? filteredCakes[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredCakes.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredCakes.length) % filteredCakes.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filteredCakes.length]);

  const handleRequestSimilar = (cake: CakeItem) => {
    onSelectInspiration(cake.title);
    setLightboxIndex(null);
    const contactEl = document.getElementById('kontakt');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="realizacje"
      className="relative bg-[#EFE7DA] px-6 py-24 text-[#382B2B] paper-grain sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Nagłówek */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#7E2D45]">
              Lookbook realizacji
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
              Wybrane torty z{' '}
              <span className="italic text-[#7E2D45]">mojej pracowni</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm font-light leading-relaxed text-[#6E5C59]">
            Kliknij dowolne zdjęcie, aby obejrzeć detale z bliska lub wykorzystać je
            jako inspirację do własnego zamówienia.
          </p>
        </motion.div>

        {/* Filtry kategorii */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {CAKE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-[#F8F4EC]'
                    : 'text-[#5C4B48] hover:text-[#382B2B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCakeFilter"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#4D3D3D]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Siatka Lookbook */}
        <motion.div
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="wait">
            {filteredCakes.map((cake, index) => (
              <motion.article
                key={`${activeCategory}-${cake.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setLightboxIndex(index)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#382B2B]/8 bg-[#F8F4EC] p-3 shadow-[0_10px_28px_rgba(77,61,61,0.06)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#E7DDD0]">
                  <img
                    src={cake.image.replace('/images/cakes/', '/images/cakes/thumbs/')}
                    alt={cake.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#342828]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute right-3.5 bottom-3.5 translate-y-2 rounded-full bg-[#F8F4EC]/92 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#382B2B] opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    Zobacz z bliska
                  </div>
                </div>

                <div className="px-2 pt-4 pb-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-[var(--font-display)] text-xl font-normal text-[#382B2B]">
                      {cake.title}
                    </h3>
                    <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#7E2D45]">
                      {cake.category.split(' ')[0]}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs font-light leading-relaxed text-[#6E5C59]">
                    {cake.note}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Pełnoekranowy Lightbox */}
      <AnimatePresence>
        {activeCake && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A1A]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#ECE2CE]/15 bg-[#F8F4EC] text-[#382B2B] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Zamknij podgląd"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#342828]/80 text-[#F8F4EC] transition-transform hover:scale-105"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex items-center justify-center bg-[#342828] md:col-span-7">
                <img
                  src={activeCake.image}
                  alt={activeCake.title}
                  className="max-h-[55vh] w-full object-cover md:max-h-[84vh]"
                />
                {filteredCakes.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredCakes.length) %
                            filteredCakes.length
                        )
                      }
                      aria-label="Poprzedni tort"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F8F4EC]/85 text-[#382B2B] shadow-md transition-transform hover:scale-105"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % filteredCakes.length
                        )
                      }
                      aria-label="Następny tort"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F8F4EC]/85 text-[#382B2B] shadow-md transition-transform hover:scale-105"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7E2D45]">
                    {activeCake.category}
                  </p>
                  <h3 className="mt-2 font-[var(--font-display)] text-2xl font-normal sm:text-3xl">
                    {activeCake.title}
                  </h3>
                  <p className="mt-4 text-sm font-light leading-relaxed text-[#5C4B48]">
                    {activeCake.note}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeCake.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-[#382B2B]/15 bg-[#EFE7DA] px-3.5 py-1 text-xs text-[#4D3D3D]"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-[#382B2B]/10 pt-6">
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(activeCake)}
                    className="flex w-full items-center justify-center rounded-full bg-[#4D3D3D] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F4EC] transition-all hover:bg-[#342828]"
                  >
                    Chcę podobny tort
                  </button>
                  <p className="mt-3 text-center text-[11px] text-[#766461]">
                    {lightboxIndex + 1} / {filteredCakes.length} — użyj strzałek, aby
                    przewijać
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
