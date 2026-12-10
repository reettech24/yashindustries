import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { navLinks, site } from "@/lib/site";

const legalLinks = [
  { label: "Product grades & durability", href: "/product-grades" },
  { label: "Quality assurance", href: "/quality-assurance" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & conditions", href: "/terms-and-conditions" },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="tone-navy grain relative isolate overflow-hidden border-t border-white/10 bg-black">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand-red/15 blur-[160px]" />

      <div className="shell pt-20">
        {/* Columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Image src="/images/logo-light.png" alt={site.name} width={1400} height={557} sizes="150px" className="h-14 w-auto" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              {site.tagline} since {site.established}. Quality BOPP tapes and jumbo rolls for packaging, commercial and
              industrial use.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/40">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[...navLinks, { label: "Our plant", href: "/#plant" }, { label: "Vendor registration", href: "/products#vendors" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/75 transition hover:text-brand-red">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/40">Products</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products#${p.slug}`} className="text-white/75 transition hover:text-brand-red">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/40">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/75 transition hover:text-brand-red">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/40">Contact</h3>
            <address className="mt-5 space-y-4 text-sm not-italic leading-relaxed text-white/75">
              {site.locations.map((l) => (
                <a
                  key={l.label}
                  href={l.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition hover:text-white"
                >
                  <span className="block text-white/45">{l.label}</span>
                  {l.lines.join(", ")}
                </a>
              ))}
              <span className="block">
                {site.phones.map((p) => (
                  <a key={p.number} href={`tel:+91${p.number}`} className="block transition hover:text-white">
                    <span className="text-white/45">{p.name}:</span> +91 {p.number}
                  </a>
                ))}
              </span>
              <span className="block">
                <a href={`mailto:${site.email}`} className="block break-all transition hover:text-white">
                  {site.email}
                </a>
              </span>
            </address>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div aria-hidden className="select-none overflow-hidden px-4">
        <p className="translate-y-[18%] whitespace-nowrap text-center font-display text-[12.5vw] uppercase leading-none text-white/[0.04]">
          Yash Industries
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 pr-24 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between md:pr-28 xl:pr-28">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; developed by{" "}
            <a
              href="https://www.reettechit.com/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 underline decoration-brand-red underline-offset-4 transition hover:text-white"
            >
              Reet Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
