import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

const NAV_LINKS = [
  { label: 'O pracowni', href: '#o-pracowni' },
  { label: 'Realizacje', href: '#realizacje' },
  { label: 'Smaki', href: '#smaki' },
  { label: 'Jak zamówić', href: '#jak-zamowic' },
  { label: 'Kontakt', href: '#kontakt' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
            scrolled
              ? 'border border-[#382B2B]/10 bg-[#F8F4EC]/88 text-[#382B2B] shadow-[0_8px_32px_rgba(52,40,40,0.08)] backdrop-blur-md'
              : 'border border-[#ECE2CE]/15 bg-[#4D3D3D]/55 text-[#ECE2CE] backdrop-blur-sm'
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Słodki Kęsik — strona główna"
          >
            <span className="font-[var(--font-display)] text-lg font-medium tracking-tight sm:text-xl">
              Słodki Kęsik
            </span>
          </a>

          <ul className="hidden items-center gap-7 text-sm font-normal tracking-wide md:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition-opacity hover:opacity-75 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Słodki Kęsik"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                scrolled
                  ? 'border-[#382B2B]/20 hover:bg-[#382B2B] hover:text-[#F8F4EC]'
                  : 'border-[#ECE2CE]/25 hover:bg-[#ECE2CE] hover:text-[#4D3D3D]'
              }`}
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#kontakt"
              className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                scrolled
                  ? 'bg-[#4D3D3D] text-[#F8F4EC] hover:bg-[#342828]'
                  : 'bg-[#ECE2CE] text-[#4D3D3D] hover:bg-white'
              }`}
            >
              Zamów tort
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Otwórz menu"
            className="flex h-9 w-9 items-center justify-center rounded-full md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#4D3D3D] px-7 py-8 text-[#ECE2CE] paper-grain"
          >
            <div className="flex items-center justify-between">
              <span className="font-[var(--font-display)] text-xl">Słodki Kęsik</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Zamknij menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE2CE]/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  className="font-[var(--font-display)] text-3xl font-light tracking-tight transition-opacity hover:opacity-75"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-[#ECE2CE]/15 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#ECE2CE]/70">
                {SITE_CONFIG.locationsLabel}
              </p>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#ECE2CE]"
              >
                <Instagram className="h-4 w-4" />
                {SITE_CONFIG.contact.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
