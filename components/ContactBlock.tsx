import { site } from "@/lib/site";

/** Business contact details for the legal pages. */
export default function ContactBlock() {
  return (
    <address className="mt-4 border-l-2 border-brand-red bg-white/[0.03] px-6 py-5 not-italic leading-relaxed text-white/70">
      <strong>{site.name}</strong>
      {site.locations.map((l) => (
        <span key={l.label} className="block">
          {l.label}: {l.lines.join(", ")}
        </span>
      ))}
      Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      <br />
      Phone:{" "}
      {site.phones.map((p, i) => (
        <span key={p.number}>
          {i > 0 && ", "}
          <a href={`tel:+91${p.number}`}>+91 {p.number}</a>
        </span>
      ))}
    </address>
  );
}
