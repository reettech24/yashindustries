import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

const cardTitle = "text-[11px] font-medium uppercase tracking-[0.35em] text-brand-red";

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="pointer-events-none absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-brand-red/10 blur-[150px]" />

      <div className="relative shell">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
            Contact us
          </p>
        </Reveal>

        <div className="mt-8 grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              <h2 className="font-display text-5xl uppercase leading-[0.92] md:text-7xl">
                Let&apos;s seal
                <br />
                <span className="text-transparent text-stroke">the deal.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
                Tell us your tape type, size and quantity. We&apos;ll come back with specifications and a quotation.
              </p>
            </Reveal>

            <div className="mt-12 space-y-0 border-t border-white/10">
              <Reveal delay={0.1} className="border-b border-white/10 py-6">
                <p className={cardTitle}>Call</p>
                <div className="mt-3 space-y-1">
                  {site.phones.map((p) => (
                    <a key={p.number} href={`tel:+91${p.number}`} className="group flex items-baseline justify-between gap-4">
                      <span className="text-sm text-white/50">{p.name}</span>
                      <span className="font-display text-2xl tracking-wide text-white transition group-hover:text-brand-red">
                        +91 {p.number}
                      </span>
                    </a>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.16} className="border-b border-white/10 py-6">
                <p className={cardTitle}>Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 block break-all text-sm text-white transition hover:text-brand-red"
                >
                  {site.email}
                </a>
              </Reveal>
              <Reveal delay={0.22} className="border-b border-white/10 py-6">
                <p className={cardTitle}>Visit</p>
                <div className="mt-4 grid gap-8 sm:grid-cols-2">
                  {site.locations.map((l) => (
                    <div key={l.label}>
                      <p className="text-sm font-semibold text-white">{l.label}</p>
                      <address className="mt-2 text-sm not-italic leading-relaxed text-white/80">
                        {l.lines.join(", ")}
                      </address>
                      <a
                        href={l.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Get directions to our ${l.label.toLowerCase()}`}
                        className="mt-3 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-white underline decoration-brand-red underline-offset-8 hover:text-brand-red"
                      >
                        Get directions ↗
                      </a>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-8">
            <div className="border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm md:p-10 light:border-white/20 light:bg-[#fffbf5] light:shadow-[0_30px_60px_-35px_rgba(28,31,140,0.35)]">
              <h3 className="font-display text-3xl uppercase tracking-wide">Request a quote</h3>
              <p className="mb-8 mt-2 text-sm text-white/50">Fields marked * are required.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
