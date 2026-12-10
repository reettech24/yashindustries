import Link from "next/link";
import ProductCards from "@/components/ProductCards";
import Reveal from "@/components/Reveal";

export default function HomeProducts() {
  return (
    <section id="products" className="tone-sand relative scroll-mt-16 border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
              Our products
            </p>
            <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
              Four lines. <span className="text-white/40">One standard.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white hover:bg-white hover:text-ink"
            >
              View all products
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
        <ProductCards hrefBase="/products" className="mt-14" />
      </div>
    </section>
  );
}
