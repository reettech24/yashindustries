import Image from "next/image";
import { partners, type Partner } from "@/lib/partners";

function Row({ items, reverse = false }: { items: Partner[]; reverse?: boolean }) {
  // Rendered twice so the -50% marquee loop is seamless.
  const loop = [...items, ...items];
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={`marquee-track flex shrink-0 gap-4 pr-4 [animation-duration:60s] group-hover:[animation-play-state:paused] ${reverse ? "reverse" : ""}`}
      >
        {loop.map((partner, i) => (
          <li
            key={`${partner.name}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="flex h-28 w-56 shrink-0 items-center justify-center border border-white/10 bg-snow p-5 md:h-32 md:w-64"
          >
            <Image
              src={partner.logo}
              alt={i < items.length ? partner.name : ""}
              width={640}
              height={400}
              sizes="256px"
              className="max-h-full w-auto object-contain"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Logo wall of vendors and partners, two counter-scrolling rows. */
export default function Partners() {
  const half = Math.ceil(partners.length / 2);
  return (
    <section id="partners" className="tone-mist relative border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-brand-red">Our vendors &amp; partners</p>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
            Businesses that <span className="text-white/40">work with us.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/55 md:text-base">
          A few of the businesses we supply and work alongside, from packaging and manufacturing to food and retail.
        </p>
      </div>

      <div className="mt-16 space-y-4">
        <Row items={partners.slice(0, half)} />
        <Row items={partners.slice(half)} reverse />
      </div>
    </section>
  );
}
