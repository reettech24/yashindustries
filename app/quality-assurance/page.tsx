import Link from "next/link";
import InfoPage, { type InfoSection } from "@/components/InfoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/quality-assurance",
  title: "Quality Assurance | Yash Industries",
  description:
    "How Yash Industries delivers consistent quality in BOPP packaging tapes: agreed specifications, samples, production in Jejuri MIDC and timely supply.",
});

const commitments = [
  {
    title: "Consistent quality",
    text: "Every batch is made to deliver the same dependable grip, clarity and finish, order after order.",
  },
  {
    title: "Written specifications",
    text: "Width, thickness, length, colour and printing are agreed in writing before production starts.",
  },
  {
    title: "Samples before you commit",
    text: "Trial samples on your own cartons, so you can check performance in your real conditions.",
  },
  {
    title: "Timely supply",
    text: "Production planned around your order, with clear communication on dispatch and delivery.",
  },
];

const sections: InfoSection[] = [
  {
    id: "commitments",
    title: "Our commitments",
    body: (
      <div className="mt-6 grid gap-px bg-white/10 sm:grid-cols-2">
        {commitments.map((c, i) => (
          <div key={c.title} className="bg-background p-6 md:p-8">
            <p className="font-display text-4xl leading-none text-brand-red">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-4 font-semibold text-white">{c.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{c.text}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "process",
    title: "From enquiry to dispatch",
    body: (
      <>
        <h3>1. Understand the requirement</h3>
        <p>
          We start with what you seal, how it travels and the quantity you need: tape type, colour, width, thickness,
          length and any printing.
        </p>
        <h3>2. Agree the specification</h3>
        <p>
          We confirm the specification and send a written quotation. The agreed specification is the reference for
          production and for checking what you receive.
        </p>
        <h3>3. Sample and confirm</h3>
        <p>
          Where needed, we supply samples for trials on your own cartons. The order is confirmed in writing once you are
          satisfied.
        </p>
        <h3>4. Manufacture and dispatch</h3>
        <p>
          Your order is manufactured at our unit in Additional Jejuri MIDC, Pune, checked against the agreed
          specification and packed for dispatch.
        </p>
      </>
    ),
  },
  {
    id: "printed",
    title: "Printed tape approvals",
    body: (
      <p>
        For Printed BOPP Tape, we agree the logo, text and colours with you before printing, so your brand appears
        clearly and consistently on every roll. Shades can vary slightly between print runs; tell us if colour matching
        is critical.
      </p>
    ),
  },
  {
    id: "improvement",
    title: "Continuous improvement",
    body: (
      <p>
        Your feedback shapes how we work. If a tape doesn&apos;t perform as expected, tell us with the batch details and
        your application conditions, and we will look into it with you and agree the next step.
      </p>
    ),
  },
  {
    id: "more",
    title: "Learn more",
    body: (
      <p>
        See <Link href="/product-grades">Product grades &amp; durability</Link> for specifications and testing guidance,
        or browse our full range on the <Link href="/products">Products</Link> page.
      </p>
    ),
  },
];

export default function QualityAssurancePage() {
  return (
    <InfoPage
      path="/quality-assurance"
      eyebrow="Quality assurance"
      title={
        <>
          Quality you can <span className="text-white/40">seal with.</span>
        </>
      }
      intro={
        <p>
          Since 2017, Yash Industries has manufactured BOPP packaging tapes with a focus on consistent quality, clear
          specifications and reliable supply. Here is how we keep that promise.
        </p>
      }
      sections={sections}
    />
  );
}
