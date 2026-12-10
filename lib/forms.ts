/** Field definitions shared by the browser forms and the mail endpoint. */
export type FormKind = "contact" | "vendor";
export type FormField = { name: string; label: string; required?: boolean; max: number; pattern?: RegExp };

const PHONE = /^\+?[\d\s()-]{7,20}$/;
const EMAIL = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

export const formFields: Record<FormKind, FormField[]> = {
  contact: [
    { name: "name", label: "Name", required: true, max: 100 },
    { name: "company", label: "Company", max: 150 },
    { name: "phone", label: "Phone", required: true, max: 20, pattern: PHONE },
    { name: "email", label: "Email", max: 150, pattern: EMAIL },
    { name: "product", label: "Product", max: 80 },
    { name: "quantity", label: "Approx. quantity", max: 100 },
    { name: "message", label: "Requirements", max: 3000 },
  ],
  vendor: [
    { name: "company", label: "Company", required: true, max: 150 },
    { name: "contact", label: "Contact person", required: true, max: 100 },
    { name: "phone", label: "Phone", required: true, max: 20, pattern: PHONE },
    { name: "email", label: "Email", max: 150, pattern: EMAIL },
    { name: "gstin", label: "GSTIN", max: 15, pattern: /^[0-9a-z]{15}$/i },
    { name: "location", label: "City / State", required: true, max: 120 },
    { name: "type", label: "Vendor type", required: true, max: 80 },
    { name: "offer", label: "Products / services offered", required: true, max: 3000 },
  ],
};

/** Hidden field that people never see; bots that fill every input reveal themselves. */
export const HONEYPOT = "ref_code";

/** Trim, length-check and format-check raw input. Unknown keys are dropped. */
export function validateForm(kind: FormKind, raw: Record<string, unknown>) {
  const values: Record<string, string> = {};
  for (const f of formFields[kind]) {
    const v = typeof raw[f.name] === "string" ? (raw[f.name] as string).trim() : "";
    if (f.required && !v) return { error: `${f.label} is required.` };
    if (v.length > f.max) return { error: `${f.label} is too long.` };
    if (v && f.pattern && !f.pattern.test(v)) return { error: `Please check the ${f.label} field.` };
    values[f.name] = v;
  }
  return { values };
}

/** Plain-text subject and body used for email and WhatsApp. */
export function composeForm(kind: FormKind, values: Record<string, string>) {
  const subject =
    kind === "vendor"
      ? `Vendor registration: ${values.company}`
      : `Enquiry: ${values.product || "General"}${values.company ? ` (${values.company})` : ""}`;
  const body = formFields[kind]
    .filter((f) => values[f.name])
    .map((f) => `${f.label}: ${values[f.name]}`)
    .join("\n");
  // Subjects are a single header line
  return { subject: subject.replace(/[\r\n]+/g, " "), body };
}
