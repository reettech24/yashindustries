import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="grain relative isolate flex min-h-svh items-end overflow-hidden bg-black">
      {/* Backdrop image — the theme photograph, pushed right and graded into black */}
      <div className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden md:w-[62%]">
        <div className="ken-burns relative h-full w-full">
          <Image
            src="/images/hero-tape.jpeg"
            alt="Printed BOPP packaging tape roll under dramatic studio light"
            fill
            preload
            sizes="(min-width: 768px) 62vw, 100vw"
            className="object-cover object-[70%_center] brightness-75 grayscale contrast-125 light:brightness-100 light:contrast-100 light:grayscale-0"
          />
        </div>
        {/* Grading: fade left edge into black, darken top/bottom */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent light:via-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 light:from-background light:to-transparent" />
        <div className="absolute inset-0 bg-black/40 md:bg-transparent" />
      </div>

      {/* Moving light shaft */}
      <div className="light-sweep pointer-events-none absolute inset-0 -z-10 mix-blend-screen" />

      {/* Red sun glow — a nod to the logo mark */}
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-brand-red/20 blur-[140px]" />

      <div className="shell pb-16 pt-36 lg:pb-24">
        {/* Kept for SEO and screen readers; hidden visually at the client's request. */}
        <h1 className="sr-only">BOPP Packaging Tape Manufacturer in Maharashtra</h1>

        <p className="plain font-display uppercase leading-[0.88] tracking-tight">
          <span className="line-mask text-[clamp(3.25rem,12.5vw,8.75rem)] lg:text-[clamp(3.25rem,9vw,12rem)]" style={{ "--d": "0.1s" } as React.CSSProperties}>
            <span>Every great</span>
          </span>
          <span className="line-mask text-[clamp(3.25rem,12.5vw,8.75rem)] lg:text-[clamp(3.25rem,9vw,12rem)]" style={{ "--d": "0.25s" } as React.CSSProperties}>
            <span>
              package <span className="text-brand-red">seals</span>
            </span>
          </span>
          <span className="line-mask text-[clamp(3.25rem,12.5vw,8.75rem)] lg:text-[clamp(3.25rem,9vw,12rem)] text-transparent text-stroke" style={{ "--d": "0.4s" } as React.CSSProperties}>
            <span>with ours.</span>
          </span>
        </p>

        <div className="mt-10">
          <div className="rise flex flex-wrap gap-4" style={{ "--d": "0.85s" } as React.CSSProperties}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-ink transition hover:bg-brand-red hover:text-snow"
            >
              Explore Products
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center border border-white/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10"
            >
              Request a Quote
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
