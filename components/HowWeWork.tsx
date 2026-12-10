import Reveal from "@/components/Reveal";

const steps = [
  { title: "Share your requirement", text: "Tape type, colour, width, thickness, length, printing and approximate quantity." },
  { title: "Specification & quote", text: "We confirm the specification and send a written quotation." },
  { title: "Sample & confirm", text: "Trial samples on your own cartons where needed, then confirm the order in writing." },
  { title: "Production & supply", text: "Manufactured in Jejuri MIDC with a focus on consistent quality and timely supply." },
];

export default function HowWeWork() {
  return (
    <section className="tone-dark relative border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="shell">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
            How it works
          </p>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
            From enquiry <span className="text-white/40">to dispatch.</span>
          </h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-0">
          {/* connecting line */}
          <span aria-hidden className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-white/10 xl:block" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.12} className="group relative xl:pr-10">
              <span className="relative z-10 flex h-10 w-10 items-center justify-center border border-brand-red bg-background font-display text-lg text-brand-red transition-colors duration-500 group-hover:bg-brand-red group-hover:text-snow">
                {i + 1}
              </span>
              <h3 className="mt-8 font-display text-3xl uppercase leading-none">{s.title}</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55 md:text-base">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
