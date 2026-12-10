import { faqs } from "@/lib/faqs";
import { products } from "@/lib/products";
import { pages, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/** Plain-text summary of the company for AI assistants (llmstxt.org format). */
export function GET() {
  const text = `# ${site.name}

> ${site.tagline} in Maharashtra, India, established in ${site.established}.

## Products

${products.map((p) => `- [${p.name}](${siteUrl}/products#${p.slug}): ${p.intro[0]}`).join("\n")}

## Contact

${site.locations.map((l) => `- ${l.label}: ${l.lines.join(", ")}`).join("\n")}
${site.phones.map((p) => `- Phone: +91 ${p.number}`).join("\n")}
- Email: ${site.email}

## Questions and answers

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Pages

${pages.map((p) => `- [${p.label}](${siteUrl}${p.path})`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
