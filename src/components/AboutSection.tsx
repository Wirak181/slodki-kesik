import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteData';

export function AboutSection() {
  return (
    <section
      id="o-pracowni"
      className="relative overflow-hidden bg-[#F8F4EC] px-6 py-24 text-[#382B2B] paper-grain sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Zdjęcie w łukowej ramie */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-t-[240px] rounded-b-3xl border border-[#382B2B]/10 bg-[#EFE7DA] p-3 shadow-[0_24px_60px_rgba(77,61,61,0.12)]">
            <div className="overflow-hidden rounded-t-[230px] rounded-b-2xl">
              <img
                src="/images/cakes/thumbs/IMG_2013.jpg"
                alt="Tort Kakao i Gipsówka w rękach Emilii"
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Pływająca etykieta */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="absolute -right-3 -bottom-5 rounded-2xl border border-[#382B2B]/10 bg-[#4D3D3D] px-5 py-3.5 text-[#ECE2CE] shadow-xl sm:-right-6"
          >
            <p className="font-[var(--font-serif)] text-lg italic leading-tight">
              „Każda wstążka i perła
              <br />
              ma znaczenie”
            </p>
          </motion.div>
        </motion.div>

        {/* Tekst redakcyjny */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#7E2D45]">
            O pracowni
          </p>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-normal leading-[1.15] tracking-tight text-[#382B2B] sm:text-5xl">
            Cześć, tu Emilia — tworzę torty, które{' '}
            <span className="italic text-[#7E2D45]">zachwycają</span> od pierwszego
            spojrzenia.
          </h2>

          <div className="mt-7 space-y-4 text-base font-light leading-relaxed text-[#5C4B48]">
            <p>
              <strong className="font-medium text-[#382B2B]">Słodki Kęsik</strong>{' '}
              powstał z miłości do estetyki, detalu i rzemieślniczego cukiernictwa.
              Każdy tort traktuję jak małe płótno — od delikatnych falbanek w stylu
              vintage Lambeth, przez satynowe kokardy i żywe kwiaty, aż po rzeźbione
              formy 3D i ręczne rysunki z humorem.
            </p>
            <p>
              Równie ważny jak wygląd jest dla mnie smak. Pracuję na naturalnych
              składnikach: prawdziwej śmietance, belgijskiej czekoladzie, owocowych
              żelkach i puszystych biszkoptach, żeby każdy kęs był tak samo
              niezapomniany jak pierwsza chwila po otwarciu pudełka.
            </p>
          </div>

          <div className="mt-10 grid gap-6 border-t border-[#382B2B]/12 pt-8 sm:grid-cols-3">
            <div className="space-y-1.5">
              <h3 className="font-[var(--font-display)] text-base font-medium text-[#382B2B]">
                Indywidualny projekt
              </h3>
              <p className="text-xs leading-relaxed text-[#766461]">
                Każdy tort powstaje od zera pod klimat Twojej uroczystości.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-[var(--font-display)] text-base font-medium text-[#382B2B]">
                Naturalny smak
              </h3>
              <p className="text-xs leading-relaxed text-[#766461]">
                Lekkie kremy, świeże owoce i starannie dobrane kompozycje.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-[var(--font-display)] text-base font-medium text-[#382B2B]">
                Lokalnie z sercem
              </h3>
              <p className="text-xs leading-relaxed text-[#766461]">
                {SITE_CONFIG.locations.join(', ')} i okolice.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
