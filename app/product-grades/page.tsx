import Link from "next/link";
import InfoPage, { type InfoSection } from "@/components/InfoPage";
import { durabilityTests } from "@/lib/durability";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/product-grades",
  title: "Product Grades & Durability – BOPP Tapes | Yash Industries",
  description:
    "Grades, specifications and durability guidance for Transparent, Brown and Printed BOPP Tape and BOPP Jumbo Rolls from Yash Industries.",
});

const specs: [string, string][] = [
  ["Tape type", "Transparent, Brown, Printed BOPP Tape or BOPP Jumbo Rolls"],
  ["Width", "Available in various widths to suit your carton and dispenser"],
  ["Thickness", "Available in various thicknesses for light to heavy-duty sealing"],
  ["Length", "Roll length as per your requirement"],
  ["Colour & finish", "Clear, brown or as agreed for printed tape"],
  ["Printing", "Custom logo, brand name or message on Printed BOPP Tape"],
  ["Quantity & packing", "Agreed per order"],
];

const sections: InfoSection[] = [
  {
    id: "grades",
    title: "Our product grades",
    body: (
      <>
        <p>
          Each tape in our range is made for a different kind of packaging work. Choose by what you seal, how it
          travels and whether you want your brand on it.
        </p>
        <div className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2">
          {products.map((p) => (
            <div key={p.slug} className="bg-background p-6 md:p-8">
              <p className="font-display text-2xl uppercase leading-none text-white">{p.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{p.short}</p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-white/40">Best for</p>
              <p className="mt-2 text-sm text-white/75">{p.applications.slice(0, 3).join(" · ")}</p>
              <Link
                href={`/products#${p.slug}`}
                className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-red no-underline"
              >
                View product →
              </Link>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "specifications",
    title: "Specifications",
    body: (
      <>
        <p>
          Every order is made to an agreed specification. The values below are set with you and{" "}
          <strong>confirmed in writing in your quotation and order confirmation</strong>, so you know exactly what you
          are buying.
        </p>
        <div className="mt-6 overflow-x-auto border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.04] text-[11px] uppercase tracking-[0.25em] text-white/50">
              <tr>
                <th className="px-5 py-4 font-medium">Parameter</th>
                <th className="px-5 py-4 font-medium">How it is specified</th>
              </tr>
            </thead>
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k} className="border-t border-white/10">
                  <td className="px-5 py-4 font-medium text-white">{k}</td>
                  <td className="px-5 py-4 text-white/65">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "durability",
    title: "What affects durability",
    body: (
      <>
        <p>How well a tape holds depends on more than the tape itself. Performance is affected by:</p>
        <ul>
          <li>The carton board or surface being sealed, and whether it is clean, dry and dust-free.</li>
          <li>The application method: hand, dispenser or machine, and how firmly the tape is pressed down.</li>
          <li>Temperature and humidity at the time of sealing and during storage.</li>
          <li>The weight of the contents and the load on the seal when cartons are stacked.</li>
          <li>Transit conditions: handling, drops, vibration and the length of the journey.</li>
        </ul>
        <p>
          That is why we recommend checking a sample on your own cartons before a large order, especially where a
          specific performance requirement is important.
        </p>
      </>
    ),
  },
  {
    id: "testing",
    title: "Test it on your own cartons",
    body: (
      <>
        <p>Four simple checks that reflect real handling. Ask us for samples to run them before you order.</p>
        <div className="mt-6 grid gap-px bg-white/10 sm:grid-cols-2">
          {durabilityTests.map((t, i) => (
            <div key={t.id} className="bg-background p-6">
              <p className="text-xs text-brand-red">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-semibold text-white">{t.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t.checks}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                <span className="text-white/40">How to check: </span>
                {t.trial}
              </p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "handling",
    title: "Application and storage tips",
    body: (
      <ul>
        <li>Seal clean, dry, dust-free cartons; dust and moisture reduce adhesion.</li>
        <li>Press the tape down firmly along its whole length, especially on the flap edges.</li>
        <li>Use a dispenser suited to the roll width for even tension and a straight seam.</li>
        <li>Store rolls in a cool, dry place away from direct sunlight, and keep them in their packing until use.</li>
        <li>Use older stock first, and let rolls reach room temperature before use if they were stored in the cold.</li>
      </ul>
    ),
  },
  {
    id: "order",
    title: "Confirm before you order",
    body: (
      <p>
        Website information is a general guide, not a guarantee that a tape will suit every use. Share your carton,
        load and transit details with us and we will recommend a grade and confirm the specification in writing. See
        our <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> and{" "}
        <Link href="/quality-assurance">Quality Assurance</Link>.
      </p>
    ),
  },
];

export default function ProductGradesPage() {
  return (
    <InfoPage
      path="/product-grades"
      eyebrow="Product grades & durability"
      title={
        <>
          The right tape <span className="text-white/40">for the job.</span>
        </>
      }
      intro={
        <p>
          Grades, specifications and practical durability guidance for our BOPP tapes and jumbo rolls, so you can choose
          with confidence and test before you buy.
        </p>
      }
      sections={sections}
    />
  );
}
