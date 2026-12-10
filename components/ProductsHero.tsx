import Image from "next/image";
import OpenModal from "@/components/OpenModal";

export default function ProductsHero() {
  return (
    <section className="grain relative isolate flex min-h-svh items-end overflow-hidden bg-black">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="ken-burns relative h-full w-full">
          <Image
            src="/images/products/jumbo/1.png"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-center opacity-50 brightness-50 grayscale contrast-125 light:opacity-100 light:brightness-100 light:contrast-100 light:grayscale-0"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20 light:via-black/50 light:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70 light:from-background light:to-transparent" />
      </div>
      <div className="light-sweep pointer-events-none absolute inset-0 -z-10 mix-blend-screen" />
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-brand-red/20 blur-[140px]" />

      <div className="shell pb-20 pt-36 lg:pb-28">
        <h1 className="plain font-display uppercase leading-[0.88] tracking-tight">
          <span className="line-mask text-[clamp(3.5rem,12vw,10rem)]" style={{ "--d": "0s" } as React.CSSProperties}>
            <span>BOPP Tapes &amp;</span>
          </span>
          <span className="line-mask text-[clamp(3.5rem,12vw,10rem)]" style={{ "--d": "0.15s" } as React.CSSProperties}>
            <span>
              Jumbo <span className="text-brand-red">Rolls</span>
            </span>
          </span>
          <span
            className="line-mask mt-5 text-[clamp(1.25rem,3vw,2.5rem)] tracking-wide text-white/55"
            style={{ "--d": "0.3s" } as React.CSSProperties}
          >
            <span>Quality packaging solutions</span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p
            className="rise max-w-xl text-base leading-relaxed text-white/65 md:text-lg"
            style={{ "--d": "0.55s" } as React.CSSProperties}
          >
            Transparent, Brown and Printed BOPP Tape and BOPP Jumbo Rolls, manufactured in Jejuri MIDC for carton
            sealing, e-commerce, logistics, retail, industrial use and tape converting.
          </p>
          <div className="rise flex flex-wrap gap-4 lg:mr-16" style={{ "--d": "0.7s" } as React.CSSProperties}>
            <a
              href="#range"
              className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-ink transition hover:bg-brand-red hover:text-snow"
            >
              Explore the range
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <OpenModal
              kind="contact"
              className="inline-flex items-center border border-white/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10"
            >
              Request a Quote
            </OpenModal>
          </div>
        </div>
      </div>
    </section>
  );
}
