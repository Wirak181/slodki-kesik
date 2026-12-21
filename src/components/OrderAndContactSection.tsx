import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FLAVOR_GROUPS, ORDER_STEPS, SITE_CONFIG } from '../data/siteData';

interface OrderAndContactSectionProps {
  selectedInspiration: string;
}

const ALL_FLAVOR_NAMES = FLAVOR_GROUPS.filter((g) => g.id !== 'rozmiary').flatMap(
  (g) => g.items.map((item) => item.name)
);

export function OrderAndContactSection({
  selectedInspiration,
}: OrderAndContactSectionProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [portions, setPortions] = useState('10–12 porcji (Klasyczny)');
  const [flavor, setFlavor] = useState(ALL_FLAVOR_NAMES[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedInspiration) {
      setNotes((prev) =>
        prev.includes(selectedInspiration)
          ? prev
          : `Inspiracja z galerii: „${selectedInspiration}”. ${prev}`.trim()
      );
      setSubmitted(false);
    }
  }, [selectedInspiration]);

  const buildSummaryText = () => {
    return [
      `Cześć Emilio! Chciał(a)bym zapytać o wolny termin na tort w Słodkim Kęsiku:`,
      `• Imię: ${name || '(nie podano)'}`,
      `• Data uroczystości: ${date || 'do ustalenia'}`,
      `• Liczba porcji: ${portions}`,
      `• Preferowany smak: ${flavor}`,
      notes ? `• Pomysł / inspiracja: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopyForInstagram = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Zapytanie o tort — ${name || 'Słodki Kęsik'}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  return (
    <section className="relative bg-[#F8F4EC] text-[#382B2B] paper-grain">
      {/* Jak zamówić */}
      <div id="jak-zamowic" className="mx-auto max-w-6xl px-6 pt-24 pb-20 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#7E2D45]">
            Jak zamówić
          </p>
          <h2 className="mt-3 font-[var(--font-display)] text-3xl font-normal tracking-tight sm:text-5xl">
            Trzy kroki do Twojego{' '}
            <span className="italic text-[#7E2D45]">wymarzonego tortu</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {ORDER_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="relative rounded-3xl border border-[#382B2B]/10 bg-[#EFE7DA]/70 p-8"
            >
              <span className="font-[var(--font-serif)] text-5xl italic text-[#7E2D45]/35">
                {step.number}
              </span>
              <h3 className="mt-4 font-[var(--font-display)] text-xl font-normal text-[#382B2B]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#5C4B48]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Kontakt + Formularz */}
      <div
        id="kontakt"
        className="mx-auto max-w-6xl px-6 pt-8 pb-24 sm:pb-32"
      >
        <div className="grid gap-12 rounded-[2.25rem] border border-[#382B2B]/10 bg-[#EFE7DA] p-6 shadow-[0_24px_64px_rgba(77,61,61,0.08)] sm:p-10 lg:grid-cols-12 lg:p-14">
          {/* Lewa kolumna: Bezpośredni kontakt */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#7E2D45]">
                Kontakt & rezerwacja terminu
              </p>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl font-normal leading-tight sm:text-4xl">
                Porozmawiajmy o Twoim{' '}
                <span className="italic text-[#7E2D45]">torcie</span>
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#5C4B48]">
                Najlepiej zarezerwować termin z wyprzedzeniem (ok. 1–2 tygodnie),
                ale napisz śmiało — zawsze sprawdzę, co da się wyczarować!
              </p>

              <div className="mt-8 space-y-3.5">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#382B2B]/10 bg-[#F8F4EC] p-4 transition-all hover:border-[#7E2D45]/40 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#4D3D3D] text-[#ECE2CE] transition-transform group-hover:scale-105">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#766461]">
                      Instagram (najszybciej)
                    </p>
                    <p className="font-medium text-[#382B2B]">
                      {SITE_CONFIG.contact.instagramHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-[#382B2B]/10 bg-[#F8F4EC] p-4 transition-all hover:border-[#7E2D45]/40 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#4D3D3D] text-[#ECE2CE] transition-transform group-hover:scale-105">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#766461]">
                      E-mail
                    </p>
                    <p className="font-medium text-[#382B2B]">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-[#382B2B]/10 bg-[#F8F4EC] p-4 transition-all hover:border-[#7E2D45]/40 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#4D3D3D] text-[#ECE2CE] transition-transform group-hover:scale-105">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#766461]">
                      Telefon
                    </p>
                    <p className="font-medium text-[#382B2B]">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2.5 text-xs text-[#6E5C59]">
              <MapPin className="h-4 w-4 shrink-0 text-[#7E2D45]" />
              <span>Odbiór osobisty: {SITE_CONFIG.locationsLabel}</span>
            </div>
          </div>

          {/* Prawa kolumna: Formularz zapytania */}
          <div className="rounded-3xl border border-[#382B2B]/10 bg-[#F8F4EC] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-[var(--font-display)] text-2xl font-normal text-[#382B2B]">
              Szybkie zapytanie o tort
            </h3>
            <p className="mt-1 text-xs font-light text-[#766461]">
              Wypełnij szczegóły — przygotuję gotową wiadomość do wysłania mailem
              lub jednym kliknięciem na Instagrama.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="client-name"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E5C59]"
                  >
                    Twoje imię
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="np. Karolina"
                    className="w-full rounded-xl border border-[#382B2B]/15 bg-white/75 px-4 py-3 text-sm text-[#382B2B] outline-none transition-colors focus:border-[#7E2D45]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="event-date"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E5C59]"
                  >
                    Data uroczystości
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-xl border border-[#382B2B]/15 bg-white/75 px-4 py-3 text-sm text-[#382B2B] outline-none transition-colors focus:border-[#7E2D45]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cake-portions"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E5C59]"
                  >
                    Liczba porcji
                  </label>
                  <select
                    id="cake-portions"
                    value={portions}
                    onChange={(e) => {
                      setPortions(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-xl border border-[#382B2B]/15 bg-white/75 px-4 py-3 text-sm text-[#382B2B] outline-none transition-colors focus:border-[#7E2D45]"
                  >
                    <option>6–8 porcji (Mini / Kameralny)</option>
                    <option>10–12 porcji (Klasyczny)</option>
                    <option>14–20 porcji (Przyjęcie)</option>
                    <option>20+ porcji (Prostokątny / Piętrowy / 3D)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cake-flavor"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E5C59]"
                  >
                    Preferowany smak
                  </label>
                  <select
                    id="cake-flavor"
                    value={flavor}
                    onChange={(e) => {
                      setFlavor(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-xl border border-[#382B2B]/15 bg-white/75 px-4 py-3 text-sm text-[#382B2B] outline-none transition-colors focus:border-[#7E2D45]"
                  >
                    {ALL_FLAVOR_NAMES.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                    <option value="Własny pomysł / potrzebuję porady">
                      Własny pomysł / potrzebuję porady
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cake-notes"
                  className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E5C59]"
                >
                  Kolorystyka, napis, inspiracja
                </label>
                <textarea
                  id="cake-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Np. jasny krem, czarne kokardki, napis 'Happy Birthday'..."
                  className="w-full resize-none rounded-xl border border-[#382B2B]/15 bg-white/75 px-4 py-3 text-sm text-[#382B2B] outline-none transition-colors focus:border-[#7E2D45]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4D3D3D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F4EC] transition-all duration-300 hover:bg-[#342828]"
              >
                <Send className="h-4 w-4" />
                Przygotuj wiadomość
              </button>
            </form>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl border border-[#7E2D45]/25 bg-[#EFE7DA] p-4"
              >
                <p className="text-xs font-medium text-[#382B2B]">
                  Gotowe! Wybierz, jak chcesz wysłać zapytanie do Emilii:
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4D3D3D] px-4 py-2 text-xs font-medium text-[#F8F4EC] transition-colors hover:bg-[#342828]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Wyślij e-mailem
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyForInstagram}
                    className="inline-flex items-center gap-2 rounded-full border border-[#382B2B]/20 bg-[#F8F4EC] px-4 py-2 text-xs font-medium text-[#382B2B] transition-colors hover:border-[#7E2D45]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7E2D45]" />
                        Skopiowano treść!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Skopiuj na Instagram DM
                      </>
                    )}
                  </button>
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#7E2D45] underline-offset-4 hover:underline"
                  >
                    Otwórz IG →
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
