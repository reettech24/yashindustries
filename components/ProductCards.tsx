import Image from "next/image";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";

/** The four product lines as image cards. `hrefBase` is "" on the products page, "/products" elsewhere. */
export default function ProductCards({ hrefBase = "", className = "" }: { hrefBase?: string; className?: string }) {
  return (
  <div className={`headings-ink grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
    {products.map((p, i) => (
      <Reveal key={p.slug} delay={i * 0.08} className="bg-background">
        <a href={`${hrefBase}#${p.slug}`} className="group relative block aspect-[3/4] overflow-hidden">
          <Image
            src={p.images[0].src}
            alt={p.images[0].alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover grayscale transition light:grayscale-0 light:saturate-[0.85] light:sepia-[0.12] duration-[1.2s] ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 light:from-black light:from-20% light:via-black/70 light:via-40% light:to-[#5a3d1e]/10 transition-opacity duration-700 group-hover:opacity-80" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <span className="font-display text-sm text-brand-red">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 font-display text-3xl uppercase leading-none text-white">{p.name}</h3>
            <p className="mt-3 text-sm leading-snug text-white/60">{p.short}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white">
              View product
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </a>
      </Reveal>
    ))}
  </div>
  );
}
