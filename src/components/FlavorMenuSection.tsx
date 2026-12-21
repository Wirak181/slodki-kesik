import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FLAVOR_GROUPS } from '../data/siteData';

export function FlavorMenuSection() {
  const [activeTab, setActiveTab] = useState(FLAVOR_GROUPS[0].id);
  const currentGroup =
    FLAVOR_GROUPS.find((group) => group.id === activeTab) ?? FLAVOR_GROUPS[0];

  return (
    <section
      id="smaki"
      className="relative overflow-hidden bg-[#4D3D3D] px-6 py-24 text-[#ECE2CE] paper-grain sm:py-32"
    >
      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E4B7BC]">
            Karta smaków & porcji
          </p>
          <h2 className="mt-3 font-[var(--font-display)] text-3xl font-normal tracking-tight text-[#F8F4EC] sm:text-5xl">
            Wnętrze tak dopracowane jak{' '}
            <span className="italic text-[#E4B7BC]">zdobienie</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-[#ECE2CE]/75">
            Poniżej znajdziesz nasze ulubione kompozycje. Masz swój wymarzony smak?
            Chętnie stworzę połączenie specjalnie dla Ciebie.
          </p>
        </motion.div>

        {/* Zakładki menu */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {FLAVOR_GROUPS.map((group) => {
            const isActive = group.id === activeTab;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveTab(group.id)}
                className={`relative rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                  isActive
                    ? 'text-[#342828]'
                    : 'text-[#ECE2CE]/75 hover:text-[#F8F4EC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFlavorTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#ECE2CE]"
                  />
                )}
                <span className="relative z-10">{group.label}</span>
              </button>
            );
          })}
        </div>

      {/* Elegancka karta cukiernicza */}
        <div className="mt-10 rounded-[2rem] border border-[#ECE2CE]/18 bg-[#342828]/90 p-6 shadow-[0_18px_48px_rgba(0,0,0,0.2)] sm:p-10 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGroup.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#ECE2CE]/15 pb-6 sm:flex-row sm:items-end">
                <h3 className="font-[var(--font-serif)] text-2xl italic text-[#F8F4EC] sm:text-3xl">
                  {currentGroup.label}
                </h3>
                <p className="max-w-md text-xs font-light leading-relaxed text-[#ECE2CE]/70 sm:text-right">
                  {currentGroup.subtitle}
                </p>
              </div>

              <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                {currentGroup.items.map((item) => (
                  <div
                    key={item.name}
                    className="group border-b border-dashed border-[#ECE2CE]/15 pb-6 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-[var(--font-display)] text-lg font-normal text-[#F8F4EC] transition-colors group-hover:text-[#E4B7BC]">
                        {item.name}
                      </h4>
                      {item.tag && (
                        <span className="shrink-0 rounded-full border border-[#E4B7BC]/35 bg-[#E4B7BC]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#E4B7BC]">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs font-light leading-relaxed text-[#ECE2CE]/72 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
