import { site } from "@/lib/site";

/** Shown on the home page, in its FAQ structured data and in llms.txt. Keep answers factual. */
export const faqs = [
  {
    q: "What does Yash Industries manufacture?",
    a: "Yash Industries manufactures Transparent BOPP Tape, Brown BOPP Tape, Printed BOPP Tape and BOPP Jumbo Rolls for packaging, commercial and industrial use.",
  },
  {
    q: "Where is Yash Industries located?",
    a: `The plant is at ${site.locations[1].lines.join(", ")}. The head office is at ${site.locations[0].lines.join(", ")}.`,
  },
  {
    q: "What is BOPP tape used for?",
    a: "BOPP (biaxially oriented polypropylene) tape is used to seal cartons, boxes and parcels in e-commerce, logistics, warehousing, retail and industrial packaging.",
  },
  {
    q: "Can you print our logo on the tape?",
    a: "Yes. Printed BOPP Tape can carry your logo, brand name or message. The print details are agreed with you before production.",
  },
  {
    q: "Which widths, thicknesses and lengths are available?",
    a: "Share the width, thickness, length and quantity you need, and we will confirm what we can supply in a written quotation.",
  },
  {
    q: "What are BOPP jumbo rolls?",
    a: "Jumbo rolls are large rolls of adhesive-coated BOPP film. Tape manufacturers and converters slit and rewind them into finished tape rolls.",
  },
  {
    q: "How do I get a quote or a sample?",
    a: `Use the enquiry form, send a WhatsApp message or call +91 ${site.phones[0].number}. Tell us the tape type, size, quantity and any printing, and ask about a sample if you want to test it on your own cartons.`,
  },
];
