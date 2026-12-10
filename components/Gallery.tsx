"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";

const photos = [
  { src: "/images/hero-tape.jpeg", w: 735, h: 919, alt: "Printed tape roll under studio light", tag: "Studio" },
  ...products.flatMap((p) => p.images.map((img) => ({ ...img, tag: p.name }))),
];

/** Masonry photo gallery with a full-screen lightbox (arrow keys / Esc supported). */
export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <section id="gallery" className="relative scroll-mt-16 border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
              Gallery
            </p>
            <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
              Made to <span className="text-white/40">be seen.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-white/55">
              Our tapes and jumbo rolls, from the roll to the sealed carton. Select any photo to view it full screen.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4 2xl:columns-5">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 5) * 0.06} className="mb-3 break-inside-avoid md:mb-4">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${p.alt}`}
                className="group relative block w-full overflow-hidden bg-neutral-900"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 1536px) 20vw, (min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full grayscale transition duration-[1.2s] ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:opacity-0" />
                <span className="absolute bottom-0 left-0 translate-y-full bg-brand-red px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-snow transition-transform duration-500 group-hover:translate-y-0">
                  {p.tag}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={close}
        >
          <div className="relative h-[80svh] w-[92vw] max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
          </div>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.35em] text-white/60">
            {current.tag}
          </p>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center border border-white/20 text-2xl text-white transition hover:border-white"
          >
            ×
          </button>
          {(["prev", "next"] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(dir === "next" ? 1 : -1);
              }}
              aria-label={dir === "next" ? "Next photo" : "Previous photo"}
              className={`absolute top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/50 text-xl text-white transition hover:border-white hover:bg-brand-red ${
                dir === "next" ? "right-5" : "left-5"
              }`}
            >
              {dir === "next" ? "→" : "←"}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
