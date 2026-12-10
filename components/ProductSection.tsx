import OpenModal from "@/components/OpenModal";
import ProductGallery from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
import type { Product } from "@/lib/products";

export default function ProductSection({ product, index }: { product: Product; index: number }) {
  const side = index % 2 === 0 ? "left" : "right";
  const num = String(index + 1).padStart(2, "0");

  return (
    <section id={product.slug} className={`${index % 2 ? "tone-mist" : ""} relative scroll-mt-0 bg-background border-t border-white/10 lg:grid lg:grid-cols-2`}>
      {/* Image half: full-bleed and pinned while the copy scrolls */}
      <div className={side === "right" ? "lg:order-2" : ""}>
        <div className="h-[75svh] lg:sticky lg:top-0 lg:h-svh">
          <ProductGallery product={product} side={side} />
        </div>
      </div>

      {/* Copy half */}
      <div className={`relative px-6 py-20 md:px-12 lg:py-32 xl:px-20 ${side === "right" ? "lg:order-1" : ""}`}>
        <span
          aria-hidden
          className={`pointer-events-none absolute top-16 select-none font-display text-[14rem] leading-none text-transparent text-stroke-faint md:text-[20rem] ${
            side === "left" ? "right-4" : "left-4"
          }`}
        >
          {num}
        </span>

        <div className="relative max-w-2xl">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
              <span className="font-display text-base tracking-normal">{num}</span>
              Product
            </p>
            <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">{product.name}</h2>
            <p className="mt-4 text-lg text-white/50 md:text-xl">{product.short}</p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8 space-y-5 text-base leading-relaxed text-white/65 md:text-lg">
            {product.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          {/* Key features: numbered spec grid */}
          <Reveal delay={0.12} className="mt-14">
            <h3 className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.35em] text-white/45">
              Key features
              <span className="h-px flex-1 bg-white/10" />
            </h3>
            <ol className="mt-6 grid gap-px bg-white/10 sm:grid-cols-2">
              {product.features.map((f, i) => (
                <li
                  key={f}
                  className="card-hover group relative bg-background p-5 transition-colors duration-300 hover:bg-neutral-900"
                >
                  <span className="font-display text-2xl leading-none text-brand-red/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-snug text-white/85">{f}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Applications: typographic run, deliberately unlike the feature grid */}
          <Reveal delay={0.16} className="mt-14">
            <h3 className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.35em] text-white/45">
              Applications
              <span className="h-px flex-1 bg-white/10" />
            </h3>
            <ul className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-2xl uppercase leading-tight md:text-3xl">
              {product.applications.map((a, i) => (
                <li key={a} className="flex items-baseline gap-3">
                  <span className="text-white/80 transition-colors hover:text-white">{a}</span>
                  {i < product.applications.length - 1 && <span className="text-brand-red">/</span>}
                </li>
              ))}
            </ul>
          </Reveal>

          {product.closing && (
            <Reveal delay={0.2}>
              <blockquote className="mt-14 border-l-2 border-brand-red bg-white/[0.02] py-5 pl-6 pr-4">
                <p className="text-lg font-medium text-white md:text-xl">{product.closing.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/55 md:text-base">{product.closing.text}</p>
              </blockquote>
            </Reveal>
          )}

          <Reveal delay={0.24} className="mt-12">
            <OpenModal
              kind="contact"
              product={product.name}
              className="group inline-flex items-center gap-4 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-ink transition hover:bg-brand-red hover:text-snow"
            >
              Enquire about {product.name}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </OpenModal>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
