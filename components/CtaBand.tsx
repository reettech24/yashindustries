import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

/** Full-width red call-to-action band. */
export default function CtaBand() {
  return (
    <section className="grain relative isolate overflow-hidden bg-brand-red py-24 md:py-32">
      <div className="pointer-events-none absolute -right-20 top-1/2 -z-10 h-[140%] w-[45%] -translate-y-1/2 rotate-12 bg-coal/15" />
      <div className="light-sweep pointer-events-none absolute inset-0 -z-10 mix-blend-screen" />
      <Reveal className="shell flex flex-col gap-12 xl:flex-row xl:items-end xl:justify-between">
        <h2 className="plain font-display text-6xl uppercase leading-[0.88] text-snow md:text-8xl 2xl:text-9xl">
          Bulk orders.
          <br />
          Custom prints.
          <br />
          <span className="text-snow">Jumbo rolls.</span>
        </h2>
        <div className="max-w-md">
          <p className="text-lg leading-relaxed text-snow/90">
            Tell us what you pack and how much. We&apos;ll recommend the right tape and send a quotation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-coal px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow transition hover:bg-snow hover:text-coal"
            >
              Get a quote →
            </a>
            <a
              href={`tel:+91${site.phones[0].number}`}
              className="inline-flex items-center border border-snow px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow transition hover:bg-snow hover:text-brand-red"
            >
              Call +91 {site.phones[0].number}
            </a>
            <a
              href={`https://wa.me/91${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-snow px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow transition hover:bg-snow hover:text-brand-red"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
