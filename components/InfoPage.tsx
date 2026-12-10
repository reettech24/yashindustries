import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import OpenModal from "@/components/OpenModal";
import { breadcrumbLd } from "@/lib/seo";

export type InfoSection = { id: string; title: string; body: ReactNode };

/** Shared layout for the legal and information pages: hero, sticky contents list and prose body. */
export default function InfoPage({
  path,
  eyebrow,
  title,
  intro,
  meta,
  sections,
}: {
  path: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  meta?: ReactNode;
  sections: InfoSection[];
}) {
  return (
    <>
      <JsonLd data={breadcrumbLd(path)} />
      <Navbar />
      <main className="flex-1">
        <header className="tone-sand grain relative isolate overflow-hidden border-b border-white/10 bg-black pb-14 pt-32 md:pb-24 md:pt-48">
          <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-brand-red/15 blur-[140px]" />
          <div className="shell">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-brand-red">{eyebrow}</p>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,8vw,7.5rem)] uppercase leading-[0.9]">{title}</h1>
            <div className="mt-8 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">{intro}</div>
            {meta && <div className="mt-6 text-xs uppercase tracking-[0.25em] text-white/40">{meta}</div>}
          </div>
        </header>

        <div className="shell grid gap-12 py-14 md:py-24 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/40">On this page</p>
              <ol className="mt-5 space-y-3 border-l border-white/10 text-sm">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-white/60 transition hover:border-brand-red hover:text-white">
                      <span className="mr-2 text-white/30">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="prose-page max-w-3xl lg:col-span-8 lg:col-start-5 [&>section:first-child>h2]:mt-0">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>

        <section className="border-t border-white/10 bg-brand-red py-16 text-snow md:py-20">
          <div className="shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl font-display text-4xl uppercase leading-none md:text-5xl">
              Have a question? Talk to our team.
            </p>
            <OpenModal
              kind="contact"
              className="inline-flex w-fit items-center gap-3 bg-coal px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow transition hover:bg-snow hover:text-coal"
            >
              Contact us <span aria-hidden>→</span>
            </OpenModal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
