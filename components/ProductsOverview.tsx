import ProductCards from "@/components/ProductCards";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

const uses = [
  "Carton sealing",
  "E-commerce packaging",
  "Logistics & shipping",
  "Warehousing",
  "Retail packaging",
  "Industrial applications",
  "Tape manufacturing",
];

/** Company product write-up + the four product lines as image cards. */
export default function ProductsOverview() {
  return (
    <section id="range" className="tone-sand relative scroll-mt-16 overflow-hidden bg-background pb-20 pt-24 md:pb-28 md:pt-36 lg:pb-36 lg:pt-48">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-6 top-28 select-none font-display text-[20vw] uppercase leading-none text-white/[0.025]"
      >
        The Range
      </span>

      <div className="relative shell">
        {/* Write-up */}
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-5xl uppercase leading-[0.92] md:text-7xl">
              One maker.
              <br />
              <span className="text-white/40">Every seal you need.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-white/65 md:text-lg lg:col-span-6 lg:pt-3">
            <p>
              {site.name} offers a complete range of BOPP packaging solutions:{" "}
              <span className="text-white">Transparent BOPP Tape, Brown BOPP Tape, Printed BOPP Tape</span> and{" "}
              <span className="text-white">BOPP Jumbo Rolls</span>.
            </p>
            <p>
              Every product is manufactured with a focus on consistent quality, strong adhesion, durability, excellent
              film strength and smooth application. We are committed to quality packaging tape at competitive
              prices, backed by timely supply, responsive service and continuous improvement.
            </p>
          </Reveal>
        </div>

        {/* Suitable for: highlighted block, label + 7 uses = 8 cells */}
        <div className="mt-16 bg-brand-red p-px">
          <ul className="grid grid-cols-2 gap-px bg-snow/35 lg:grid-cols-4">
            <li className="flex min-h-24 items-center bg-coal p-5 font-display text-2xl uppercase leading-none text-snow md:min-h-32 md:p-8 md:text-4xl">
              Suitable for
            </li>
            {uses.map((u) => (
              <li
                key={u}
                className="flex min-h-24 items-center bg-brand-red p-5 text-sm font-semibold uppercase leading-snug tracking-[0.08em] text-snow transition-colors duration-300 hover:bg-coal md:min-h-32 md:p-8 md:text-lg"
              >
                {u}
              </li>
            ))}
          </ul>
        </div>

        <ProductCards className="mt-16" />
      </div>
    </section>
  );
}
