import ContactBlock from "@/components/ContactBlock";
import InfoPage, { type InfoSection } from "@/components/InfoPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy | Yash Industries",
  description: "How Yash Industries collects, uses and protects information shared through its website and enquiries.",
});

const sections: InfoSection[] = [
  {
    id: "collect",
    title: "Information we may collect",
    body: (
      <>
        <p>Depending on how you use the website and contact us, we may collect:</p>
        <ul>
          <li>
            Contact and enquiry details you choose to provide, such as your name, company name, phone number, email
            address, delivery location and the contents of your message.
          </li>
          <li>
            Business and product enquiry information, such as tape type, colour, width, thickness, length, printing or
            branding requirements, approximate quantity and other specifications you share.
          </li>
          <li>
            Communications sent through email, telephone or WhatsApp, including information you choose to provide in
            those conversations.
          </li>
          <li>
            Basic technical and usage information that may be recorded by the website or hosting provider, such as IP
            address, browser/device type, pages visited, date/time of access and diagnostic logs.
          </li>
        </ul>
        <p>Please do not send sensitive personal information unless it is genuinely necessary for your enquiry.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use information",
    body: (
      <>
        <p>We may use the information described above to:</p>
        <ul>
          <li>Respond to enquiries, provide product information and prepare quotations.</li>
          <li>
            Understand your packaging tape requirements and communicate about samples, orders, delivery or after-sales
            matters.
          </li>
          <li>Operate, maintain, troubleshoot and improve our website, products and customer service.</li>
          <li>Maintain business records and meet applicable legal, accounting and regulatory requirements.</li>
          <li>Protect our business, website, customers and users against fraud, misuse or security incidents.</li>
        </ul>
        <p>
          We will use your information for purposes reasonably connected with your enquiry or business relationship,
          or as otherwise permitted or required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "forms",
    title: "Enquiry forms, WhatsApp, email and telephone",
    body: (
      <>
        <p>
          When you use &ldquo;Send by Email&rdquo; on the enquiry or vendor registration form, this website sends your
          details to our business inbox through our email provider. The website itself does not keep a database of form
          entries. It uses your IP address briefly, in memory, to limit spam. If you choose &ldquo;Send on
          WhatsApp&rdquo;, WhatsApp opens with the message filled in and nothing is sent until you send it yourself.
        </p>
        <p>
          Information you send by WhatsApp, email or telephone is processed by the relevant service provider as well
          as by us. Those services operate under their own terms and privacy policies; please review them before
          sharing information through those services.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing of information",
    body: (
      <>
        <p>We do not sell personal information to third parties. We may share information only where reasonably necessary with:</p>
        <ul>
          <li>
            Service providers who support website hosting, communications, IT maintenance or business operations,
            subject to appropriate safeguards where applicable.
          </li>
          <li>Professional advisers, auditors or insurers where required for legitimate business purposes.</li>
          <li>
            Government authorities, regulators, courts or law-enforcement agencies when disclosure is required by law or
            necessary to protect legal rights or safety.
          </li>
          <li>
            A successor or purchaser in connection with a genuine business restructuring, transfer or sale, subject to
            applicable law.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>
          This website does not use advertising cookies or third-party analytics. It stores two small preferences in
          your browser&apos;s local storage, which never leave your device:
        </p>
        <ul>
          <li>
            <strong>Theme</strong>: whether you chose light or dark mode.
          </li>
          <li>
            <strong>Cookie choice</strong>: your answer to the cookie notice, so it isn&apos;t shown again.
          </li>
        </ul>
        <p>
          Our hosting provider may set strictly necessary cookies for security and performance. Links to Google Maps
          and WhatsApp take you to those services, which apply their own cookie policies. You can clear stored
          preferences or block cookies through your browser settings; some features may then not work as intended.
        </p>
        <p>If we add analytics or other non-essential tools in future, we will update this section and ask for your consent first.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data retention and security",
    body: (
      <p>
        We retain enquiry and business information for as long as reasonably necessary to respond to you, manage any
        resulting business relationship, maintain records and comply with legal obligations. Retention periods may vary
        depending on the type of information and purpose. We use reasonable technical and organisational measures
        intended to protect information; however, no website, internet transmission or electronic storage system can be
        guaranteed to be completely secure.
      </p>
    ),
  },
  {
    id: "choices",
    title: "Your choices and requests",
    body: (
      <p>
        You may contact us to request access to, correction of or deletion of personal information you have provided,
        or to raise a privacy concern. We will consider and respond to requests in accordance with applicable law. We
        may need to retain certain information where required for legal, accounting, contractual or legitimate business
        purposes.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-party websites",
    body: (
      <p>
        Our website may contain links to third-party websites or services. We do not control their content, security
        or privacy practices and are not responsible for them. Your use of those websites is subject to their own terms
        and policies.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    body: (
      <p>
        Our website and business enquiries are intended for businesses and adults. We do not knowingly seek to collect
        personal information from children. If you believe a child has provided personal information to us, please
        contact us so that we can review the matter.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. The revised version will be posted on this page with an
        updated date. Your continued use of the website after an update means you have had an opportunity to review the
        revised policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>For privacy questions or requests, contact:</p>
        <ContactBlock />
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      path="/privacy-policy"
      eyebrow="Legal"
      title={
        <>
          Privacy <span className="text-white/40">policy</span>
        </>
      }
      intro={
        <p>
          Yash Industries respects your privacy. This policy explains how information may be collected, used, shared and
          protected when you visit our website, browse our BOPP packaging tape products, or contact us for product
          details, quotations or business enquiries.
        </p>
      }
      meta="Last updated 7 December 2026"
      sections={sections}
    />
  );
}
