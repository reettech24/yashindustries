import type { Metadata } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

/**
 * Live address of the site, used for canonical URLs, the sitemap, robots.txt and social previews.
 * NEXT_PUBLIC_SITE_URL can override it (for example on a staging copy); it is read at build time.
 */
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://yashtapes.com";
export const siteUrl = (/^https?:\/\//.test(configuredUrl) ? configuredUrl : `https://${configuredUrl}`).replace(/\/+$/, "");

/** Date the page content last changed; update it when you edit copy. */
export const lastModified = "2026-12-07";

export const pages = [
  { path: "/", label: "Home", priority: 1 },
  { path: "/products", label: "Products", priority: 0.9 },
  { path: "/product-grades", label: "Product grades & durability", priority: 0.7 },
  { path: "/quality-assurance", label: "Quality assurance", priority: 0.6 },
  { path: "/privacy-policy", label: "Privacy policy", priority: 0.2 },
  { path: "/terms-and-conditions", label: "Terms & conditions", priority: 0.2 },
];

/** Title, description, canonical URL and social preview for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.tagline}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const orgId = `${siteUrl}/#organization`;

const postalAddress = (location: (typeof site.locations)[number], postalCode: string) => ({
  "@type": "PostalAddress",
  name: location.label,
  streetAddress: location.lines.slice(0, -1).join(", "),
  addressLocality: "Pune",
  addressRegion: "Maharashtra",
  postalCode,
  addressCountry: "IN",
});

/** Who we are, for search engines and AI assistants. Only facts that also appear on the site. */
export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      description: `${site.tagline} in Maharashtra, India.`,
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      image: `${siteUrl}/images/plant.jpg`,
      foundingDate: String(site.established),
      email: site.email,
      telephone: `+91${site.phones[0].number}`,
      address: [postalAddress(site.locations[0], "411060"), postalAddress(site.locations[1], "412303")],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+91${site.phones[0].number}`,
        email: site.email,
      },
      knowsAbout: products.map((p) => p.name),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export const productListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "BOPP tapes and jumbo rolls",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    description: p.intro[0],
    image: `${siteUrl}${p.images[0].src}`,
    url: `${siteUrl}/products#${p.slug}`,
  })),
};

export const breadcrumbLd = (path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: pages
    .filter((p) => p.path === "/" || p.path === path)
    .map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.label, item: `${siteUrl}${p.path}` })),
});
