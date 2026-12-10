"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";

/**
 * Full-bleed image panel for one half of a product section.
 * The thumbnail strip pops up from the bottom edge once the panel is on screen;
 * choosing a thumbnail swaps the image that fills the whole panel.
 */
export default function ProductGallery({ product, side }: { product: Product; side: "left" | "right" }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="group/panel relative h-full w-full overflow-hidden bg-neutral-900">
      {product.images.map((img, i) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`object-cover transition-[opacity,transform] duration-[1.1s] ease-out ${
            i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}

      {/* Cinematic grade */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.55)] light:shadow-[inset_0_0_140px_rgba(74,48,22,0.30)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/30 to-transparent light:from-[#3d2814]/45 light:via-[#3d2814]/12" />
      <div
        className={`pointer-events-none absolute inset-y-0 w-24 from-background/60 to-transparent light:from-background/30 ${
          side === "left" ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r"
        }`}
      />

      {/* Thumbnail strip: kept bottom-left so it never sits under the floating buttons (bottom-right) */}
      <div
        className={`absolute bottom-6 flex gap-3 md:bottom-10 ${side === "left" ? "left-6 md:left-10" : "left-6 md:left-12"}`}
      >
        {product.images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${img.alt}`}
            aria-pressed={i === active}
            style={{ transitionDelay: shown ? `${0.25 + i * 0.08}s` : "0s" }}
            className={`relative h-16 w-16 overflow-hidden border-2 bg-white shadow-[0_10px_30px_-5px_rgba(0,0,0,0.8)] light:shadow-[0_10px_24px_-6px_rgba(74,48,22,0.45)] transition-all duration-500 ease-out hover:-translate-y-1 md:h-20 md:w-20 ${
              shown ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
            } ${i === active ? "border-brand-red" : "border-white/20 brightness-75 hover:border-white hover:brightness-100"}`}
          >
            <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
