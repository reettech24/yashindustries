import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

const reasons = [
  "Established packaging tape manufacturer since 2017",
  "Based in Jejuri MIDC, Maharashtra",
  "Strong adhesion and reliable sealing performance",
  "Competitive and cost-effective solutions",
  "Customised printed tape options",
  "BOPP Jumbo Rolls for tape manufacturers",
  "Focus on timely supply and customer service",
  "Commitment to consistent quality and continuous improvement",
];

function OwnerPortrait() {
  const { name, title, photo } = site.owner;
  return (
    <figure className="relative">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 lg:max-h-[calc(100svh-15rem)]">
        <Image
          src={photo}
          alt={`${name}, ${title} of ${site.name}`}
          fill
          sizes="(min-width: 1024px) 60vw, 130vw"
          className="object-cover object-[22%_top]"
        />
      </div>
      <figcaption className="bg-coal p-6 text-snow">
        <p className="font-display text-3xl uppercase leading-none md:text-4xl">{name}</p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-snow/70">
          {title}, {site.name}
        </p>
      </figcaption>
      {/* Red frame offset, a nod to the logo */}
      <span aria-hidden className="absolute -bottom-4 -right-4 -z-10 h-full w-full border border-brand-red/60" />
    </figure>
  );
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-x-clip bg-background pb-20 pt-24 md:pb-32 md:pt-36 lg:pb-40 lg:pt-48">
      {/* Oversized background word */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 top-24 select-none font-display text-[22vw] uppercase leading-none text-white/[0.025]"
      >
        Since 2017
      </span>

      <div className="relative shell">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
            About {site.name}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal delay={0.05}>
              <h2 className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">
                Reliable tape.
                <br />
                <span className="text-white/40">Built to hold.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-10 space-y-6 text-base leading-relaxed text-white/65 md:text-lg">
              <p>
                Established in {site.established}, {site.name} is a trusted BOPP packaging tape manufacturer based
                in Jejuri MIDC, Maharashtra. We specialise in high-quality{" "}
                <span className="text-white">Transparent BOPP Tape, Brown BOPP Tape, Printed BOPP Tape</span> and{" "}
                <span className="text-white">BOPP Jumbo Rolls</span> for packaging, commercial and industrial needs.
              </p>
              <p>
                Every roll is made with a focus on consistent quality, strong adhesion, durability, film strength and
                smooth application — because reliable packaging protects products through storage, handling,
                transport and shipping.
              </p>
              <p>
                The company is led by its owner, <span className="text-white">{site.owner.name}</span>, with a head
                office in Undri, Pune and a manufacturing plant in Additional Jejuri MIDC.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="mt-12 border-l-2 border-brand-red pl-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/45">Our vision</p>
                <p className="mt-3 text-xl leading-snug text-white md:text-2xl">
                  To become a trusted and reliable name in the BOPP packaging industry — through consistent quality,
                  competitive solutions and dependable service.
                </p>
              </blockquote>
            </Reveal>

          {/* Why choose us */}
          <div className="mt-24 md:mt-28">
            <Reveal>
              <h3 className="font-display text-4xl uppercase md:text-5xl">
                Why choose <span className="text-brand-red">{site.name}</span>
              </h3>
            </Reveal>
            <ol className="mt-12 grid border-t border-white/10 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal
                  as="li"
                  key={r}
                  delay={(i % 4) * 0.08}
                  className="card-hover group relative border-b border-white/10 py-8 pr-6 transition-colors hover:bg-white/[0.03] sm:[&:nth-child(odd)]:border-r sm:px-6"
                >
                  <span className="font-display text-sm text-brand-red">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 text-base leading-snug text-white/80 group-hover:text-white">{r}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          </div>

          {/* Owner */}
          <Reveal delay={0.1} className="relative isolate lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8">
            <OwnerPortrait />
          </Reveal>
        </div>

      </div>
    </section>
  );
}
