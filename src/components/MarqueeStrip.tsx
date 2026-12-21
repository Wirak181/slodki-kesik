const ITEMS = [
  'Torty artystyczne',
  'Styl Lambeth & Coquette',
  'Satynowe kokardy i żywe kwiaty',
  'Naturalne składniki',
  'Krzepice • Kłobuck • Częstochowa',
  'Ręczne zdobienia na zamówienie',
];

export function MarqueeStrip() {
  return (
    <div className="overflow-hidden border-y border-[#ECE2CE]/15 bg-[#342828] py-4 text-[#ECE2CE]">
      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="mx-6 inline-flex items-center gap-6 font-[var(--font-serif)] text-lg italic tracking-wide text-[#ECE2CE]/90 sm:text-xl"
              >
                <span>{item}</span>
                <span className="text-xs not-italic text-[#E4B7BC]/75">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
