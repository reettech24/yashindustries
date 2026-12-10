import Link from "next/link";
import ContactBlock from "@/components/ContactBlock";
import InfoPage, { type InfoSection } from "@/components/InfoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/terms-and-conditions",
  title: "Terms & Conditions | Yash Industries",
  description: "Terms of use and disclaimer for the Yash Industries website, product information, quotations and orders.",
});

const sections: InfoSection[] = [
  {
    id: "product-information",
    title: "Product information and specifications",
    body: (
      <>
        <p>
          We make reasonable efforts to present product descriptions, images and specifications accurately. Product
          images and descriptions are illustrative and may not represent every available variation. Actual products may
          vary in appearance, shade, finish, core, packaging or other characteristics due to manufacturing batches,
          printing processes, photography, display settings or customisation.
        </p>
        <p>
          Specifications such as tape width, thickness, length, adhesive performance, colour, printing and application
          suitability should be confirmed in writing with Yash Industries before placing an order. Any sample, technical
          data or specification shared for discussion should be read together with the final written quotation, order
          confirmation and agreed product specification. See{" "}
          <Link href="/product-grades">Product grades &amp; durability</Link>.
        </p>
      </>
    ),
  },
  {
    id: "suitability",
    title: "Suitability and performance",
    body: (
      <p>
        The suitability and performance of packaging tape can depend on the carton or surface, application method,
        temperature, humidity, storage conditions, load, transit conditions and other factors outside our control.
        Customers should evaluate samples under their own intended operating conditions and seek confirmation from us
        where a specific application or performance requirement is important. General website information is not a
        guarantee that a product will be suitable for every use.
      </p>
    ),
  },
  {
    id: "orders",
    title: "Quotations, prices and orders",
    body: (
      <p>
        Any prices, availability, lead times, minimum quantities, delivery estimates or other commercial details
        displayed or communicated on the website are indicative unless expressly confirmed in a written quotation or
        order confirmation issued by Yash Industries. A website enquiry or WhatsApp message is not, by itself,
        acceptance of an order or a binding commitment to supply. Orders are subject to written confirmation, agreed
        specifications, applicable taxes, payment terms and delivery conditions.
      </p>
    ),
  },
  {
    id: "advice",
    title: "No professional or technical advice",
    body: (
      <p>
        Information on this website is not a substitute for independent testing, engineering advice or a site-specific
        packaging assessment. You are responsible for determining whether a product and its specifications meet your
        operational, regulatory and safety requirements.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Website availability and accuracy",
    body: (
      <p>
        We aim to keep the website available and information up to date, but we do not guarantee uninterrupted access,
        error-free operation, or that all content will always be complete, current or free from inaccuracies. We may
        change, suspend or remove website content or features without prior notice.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by applicable law, Yash Industries shall not be liable for any indirect, incidental,
        special or consequential loss arising from or connected with reliance on website information, temporary website
        unavailability, technical issues, third-party services or use of a product without confirming its suitability
        for the intended application. Nothing in these terms excludes or limits liability where such exclusion or
        limitation is not permitted by law, or any rights that cannot lawfully be excluded.
      </p>
    ),
  },
  {
    id: "external-links",
    title: "External links and third-party services",
    body: (
      <p>
        Links to third-party websites or services, including messaging platforms, are provided for convenience. We do
        not endorse or control those services and are not responsible for their content, availability, security, terms
        or privacy practices. Use them at your own discretion.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        Unless otherwise stated, website text, branding, logos, product photographs, graphics and other materials are
        owned by or used with permission by Yash Industries. Logos of vendors and partners belong to their respective
        owners. They may not be copied, republished, modified or commercially used without prior written permission,
        except where permitted by applicable law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and jurisdiction",
    body: (
      <p>
        These terms are intended to be interpreted under the laws of India. Subject to applicable law, disputes relating
        to this website or these terms shall be subject to the jurisdiction of the competent courts in Pune,
        Maharashtra, India.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>For questions about these terms or our products, contact:</p>
        <ContactBlock />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <InfoPage
      path="/terms-and-conditions"
      eyebrow="Legal"
      title={
        <>
          Terms &amp; <span className="text-white/40">conditions</span>
        </>
      }
      intro={
        <p>
          The information on the Yash Industries website is provided for general information about our business and BOPP
          packaging tape products. By accessing or using this website, you accept these terms.
        </p>
      }
      meta="Last updated 6 December 2026"
      sections={sections}
    />
  );
}
