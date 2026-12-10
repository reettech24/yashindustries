import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/testimonials";

/** Customer testimonials from lib/testimonials.ts. Renders nothing until there are real ones. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="tone-sand relative overflow-hidden border-t border-white/10 bg-black py-20 md:py-28 lg:py-36">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 select-none font-display text-[28rem] leading-none text-white/[0.03]"
      >
        &ldquo;
      </span>
      <div className="relative shell">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
            Testimonials
          </p>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
            Trusted on <span className="text-white/40">every shipment.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1} className="bg-black">
              <figure className="card-hover group relative flex h-full flex-col justify-between p-8 transition-colors duration-500 hover:bg-white/[0.02] md:p-10">
                <span className="font-display text-7xl leading-none text-brand-red">&ldquo;</span>
                <blockquote className="mt-2 text-lg leading-relaxed text-white/85 md:text-xl">{t.quote}</blockquote>
                <figcaption className="mt-10 border-t border-white/10 pt-6">
                  <p className="font-display text-2xl uppercase text-white">{t.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-white/45">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
