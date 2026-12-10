import Image from "next/image";
import { site } from "@/lib/site";

/** The manufacturing plant: photo, location and what is made there. */
export default function Plant() {
  const plant = site.locations.find((l) => l.label === "Plant")!;

  return (
    <section id="plant" className="relative scroll-mt-16 border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-brand-red">Our plant</p>
        <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
          Made in <span className="text-white/40">Jejuri MIDC.</span>
        </h2>

        <div className="mt-14 grid lg:grid-cols-12">
          <div className="relative aspect-[3/2] lg:col-span-8">
            <Image
              src="/images/plant.jpg"
              alt={`Entrance of the ${site.name} manufacturing plant in Jejuri`}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-12 bg-coal p-6 text-snow md:p-10 lg:col-span-4">
            <div>
              <p className="text-base leading-relaxed text-snow/80 md:text-lg">
                Our tapes and jumbo rolls are manufactured at our own plant in Additional Jejuri MIDC, Pune.
              </p>
              <ul className="mt-8 border-t border-snow/20">
                {site.products.map((p) => (
                  <li key={p} className="border-b border-snow/20 py-4 font-display text-xl uppercase md:text-2xl">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <address className="text-sm not-italic leading-relaxed text-snow/80">{plant.lines.join(", ")}</address>
              <a
                href={plant.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex bg-brand-red px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow transition hover:bg-snow hover:text-coal"
              >
                Get directions ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
