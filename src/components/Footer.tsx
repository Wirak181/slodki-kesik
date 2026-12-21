import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Mail, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [privacyOpen]);

  return (
    <>
      <footer className="border-t border-[#ECE2CE]/12 bg-[#342828] px-6 py-14 text-[#ECE2CE] paper-grain">
        <div className="mx-auto max-w-6xl">
          {/* Górny wiersz: logo i ikony wyrównane idealnie w jednej osi */}
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <a
              href="#top"
              aria-label="Słodki Kęsik — wróć na górę"
              className="transition-opacity hover:opacity-85"
            >
              <img
                src="/images/logo-cream.png?v=3"
                alt="Logo Słodki Kęsik"
                className="h-24 w-auto opacity-95"
              />
            </a>

            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ECE2CE]/25 transition-colors hover:bg-[#ECE2CE] hover:text-[#342828]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                aria-label="E-mail"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ECE2CE]/25 transition-colors hover:bg-[#ECE2CE] hover:text-[#342828]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                aria-label="Telefon"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ECE2CE]/25 transition-colors hover:bg-[#ECE2CE] hover:text-[#342828]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Dolny pasek: lokalizacja, polityka prywatności i copyright na jednej linii bazowej */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#ECE2CE]/12 pt-6 text-center sm:flex-row sm:text-left">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#ECE2CE]/60">
              {SITE_CONFIG.locationsLabel}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-light text-[#ECE2CE]/55 sm:justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="underline-offset-4 transition-colors hover:text-[#ECE2CE] hover:underline"
              >
                Polityka prywatności
              </button>
              <span aria-hidden="true" className="hidden opacity-40 sm:inline">
                •
              </span>
              <p>
                © {new Date().getFullYear()} {SITE_CONFIG.brandName} —{' '}
                {SITE_CONFIG.artistName}. Wszelkie prawa zastrzeżone.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Minimalistyczne okienko Polityki Prywatności */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A1A]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#382B2B]/15 bg-[#F8F4EC] p-6 text-[#382B2B] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Zamknij politykę prywatności"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#382B2B]/15 text-[#382B2B] transition-colors hover:bg-[#4D3D3D] hover:text-[#F8F4EC]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7E2D45]">
                Informacje o prywatności
              </p>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl font-normal">
                Polityka prywatności
              </h3>

              <div className="mt-5 space-y-4 text-sm font-light leading-relaxed text-[#5C4B48]">
                <p>
                  <strong className="font-medium text-[#382B2B]">
                    1. Kto odpowiada za kontakt:
                  </strong>{' '}
                  Strona prezentuje autorską twórczość cukierniczą{' '}
                  {SITE_CONFIG.brandName} — {SITE_CONFIG.artistName}. W sprawach
                  związanych z zapytaniami i prywatnością można skontaktować się
                  pod adresem{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="underline decoration-[#7E2D45]/40 underline-offset-2 hover:text-[#382B2B]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  .
                </p>

                <p>
                  <strong className="font-medium text-[#382B2B]">
                    2. Brak plików cookies śledzących:
                  </strong>{' '}
                  Strona ma charakter wizytówkowy i nie zapisuje analitycznych ani
                  marketingowych plików cookies, a także nie korzysta z narzędzi
                  śledzących ruch użytkowników.
                </p>

                <p>
                  <strong className="font-medium text-[#382B2B]">
                    3. Formularz zapytania:
                  </strong>{' '}
                  Formularz na stronie działa wyłącznie lokalnie w Twojej
                  przeglądarce — nie wysyła ani nie zapisuje wpisanych danych na
                  żadnym serwerze. Służy jedynie do wygodnego przygotowania
                  wiadomości e-mail lub tekstu do skopiowania na Instagrama.
                </p>

                <p>
                  <strong className="font-medium text-[#382B2B]">
                    4. Dane w kontakcie bezpośrednim:
                  </strong>{' '}
                  Dane przekazane dobrowolnie podczas kontaktu przez e-mail,
                  telefon lub Instagram (np. imię, numer telefonu, szczegóły
                  zamówienia) wykorzystywane są wyłącznie w celu odpowiedzi na
                  zapytanie oraz ustalenia i realizacji tortu. W każdej chwili
                  możesz poprosić o ich usunięcie.
                </p>
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="rounded-full bg-[#4D3D3D] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F4EC] transition-colors hover:bg-[#342828]"
                >
                  Rozumiem
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
