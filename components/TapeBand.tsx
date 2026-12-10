import { site } from "@/lib/site";

/** Two crossing "tape strips" with scrolling product names — styled after the printed tape in the theme photo. */
export default function TapeBand() {
  const items = [...site.products, "Carton Sealing", "Since 2017"];
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-5 px-5 md:gap-8 md:px-8">
          <span>{t}</span>
          <span className="inline-block h-2 w-2 bg-brand-red md:h-3 md:w-3" />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden className="relative z-10 -my-12 flex h-48 items-center overflow-x-clip bg-[linear-gradient(to_bottom,transparent,var(--background)_20%,var(--background)_80%,transparent)] md:h-56">
      {/* Back strip: red, angled one way */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[9deg] bg-brand-red py-2 md:rotate-[3deg] md:py-2.5">
        <div className="marquee-track reverse flex w-max text-[10px] font-semibold md:text-xs uppercase tracking-[0.4em] text-white">
          {row}
          {row}
        </div>
      </div>
      {/* Front strip: printed white tape, angled the other way */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[5deg] bg-paper py-2.5 md:-rotate-[3deg] md:py-4 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9)] light:shadow-[0_16px_30px_-14px_rgba(40,30,20,0.45)]">
        <div className="marquee-track flex w-max font-display text-2xl uppercase tracking-wide text-ink md:text-4xl">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
