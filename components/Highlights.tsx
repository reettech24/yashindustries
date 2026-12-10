import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

const items = [
  { value: String(site.established), label: "Established", text: "Manufacturing BOPP packaging tape in Jejuri MIDC, Maharashtra." },
  { value: "04", label: "Product lines", text: "Transparent, Brown and Printed BOPP Tape, plus BOPP Jumbo Rolls." },
  { value: "Custom", label: "Logo-printed tape", text: "Your logo, brand name or message printed on every roll you ship." },
  { value: "Jumbo", label: "Rolls for converters", text: "Jumbo rolls in various widths and thicknesses for tape makers." },
];

/** "At a glance" strip, split out of the hero into its own full-width section. */
export default function Highlights() {
  return (
    <section className="tone-mist relative border-b border-white/10 bg-background pt-20 md:pt-28 lg:pt-36">
      <div className="shell">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
            At a glance
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid border-t border-white/10 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((it, i) => (
          <Reveal
            key={it.label}
            delay={i * 0.08}
            className="card-hover group relative border-b border-white/10 px-6 py-12 transition-colors duration-500 hover:bg-white/[0.02] sm:[&:nth-child(odd)]:border-r md:px-10 xl:border-b-0 xl:border-r xl:px-16 xl:py-20 xl:last:border-r-0"
          >
            <p className="font-display text-[clamp(3.75rem,12vw,6rem)] leading-none text-white transition-colors duration-500 group-hover:text-brand-red sm:text-[clamp(3.5rem,7vw,6rem)] xl:text-[clamp(3.5rem,4.6vw,8rem)]">
              {it.value}
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.35em] text-white/60">{it.label}</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50 md:text-base">{it.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
