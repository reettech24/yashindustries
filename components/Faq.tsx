import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";

/** Frequently asked questions, with matching FAQ structured data. */
export default function Faq() {
  return (
    <section id="faq" className="tone-sand relative scroll-mt-16 border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-brand-red">FAQ</p>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
            Good <span className="text-white/40">to know.</span>
          </h2>
        </div>
        <div className="border-t border-white/10 lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-white md:py-6 md:text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="shrink-0 text-3xl font-light leading-none text-brand-red transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-3xl pb-7 text-base leading-relaxed text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
