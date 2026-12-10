import { composeForm, formFields, type FormKind } from "@/lib/forms";
import { site } from "@/lib/site";

/**
 * Emails the business receives when someone submits a form on the website.
 * Built with tables and inline styles, which is what email apps (Gmail, Outlook, phones) support.
 */

const theme: Record<FormKind, { accent: string; tag: string; title: string; longField: string }> = {
  contact: { accent: "#e3060b", tag: "Website enquiry", title: "New quote request", longField: "message" },
  vendor: { accent: "#1c1f8c", tag: "Vendor registration", title: "New vendor registration", longField: "offer" },
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Indian numbers without a country code get +91, for the Call and WhatsApp buttons. */
function phoneDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
}

const font = "font-family:Arial,Helvetica,sans-serif;";

function button(href: string, label: string, bg: string, color = "#ffffff") {
  return `<a href="${esc(href)}" style="${font}display:inline-block;margin:0 8px 8px 0;background:${bg};color:${color};font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;text-decoration:none;white-space:nowrap;padding:12px 18px;">${label}</a>`;
}

export function renderEnquiryEmail(kind: FormKind, values: Record<string, string>, receivedAt = new Date()) {
  const t = theme[kind];
  const { subject, body } = composeForm(kind, values);
  const who = kind === "vendor" ? values.contact : values.name;
  const org = values.company;
  const summary = (
    kind === "vendor" ? [values.type, values.location] : [values.product || "General enquiry", values.quantity]
  ).filter(Boolean);
  const when = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(receivedAt);

  const tel = phoneDigits(values.phone);
  const greeting = `Hello ${who},\n\nThank you for contacting ${site.name}.\n\n`;
  const actions = [
    values.email &&
      button(
        `mailto:${values.email}?subject=${encodeURIComponent(`Re: ${subject}`)}&body=${encodeURIComponent(greeting)}`,
        "Reply by email",
        t.accent,
      ),
    button(`tel:+${tel}`, "Call", "#111111"),
    button(`https://wa.me/${tel}`, "WhatsApp", "#1f8f4e"),
  ]
    .filter(Boolean)
    .join("");

  const rows = formFields[kind]
    .filter((f) => values[f.name] && f.name !== t.longField)
    .map((f) => {
      const v = esc(values[f.name]);
      const link =
        f.name === "email"
          ? `<a href="mailto:${v}" style="color:${t.accent};">${v}</a>`
          : f.name === "phone"
            ? `<a href="tel:+${tel}" style="color:${t.accent};">${v}</a>`
            : v;
      return `<tr>
        <td style="${font}padding:10px 12px 10px 0;border-bottom:1px solid #ece7df;color:#777777;font-size:12px;letter-spacing:1px;text-transform:uppercase;width:38%;vertical-align:top;">${esc(f.label)}</td>
        <td style="${font}padding:10px 0;border-bottom:1px solid #ece7df;color:#111111;font-size:15px;vertical-align:top;">${link}</td>
      </tr>`;
    })
    .join("");

  const long = values[t.longField];
  const longLabel = formFields[kind].find((f) => f.name === t.longField)!.label;
  const longBlock = long
    ? `<tr><td style="padding:8px 24px 8px;">
        <p style="${font}margin:0 0 8px;color:#777777;font-size:12px;letter-spacing:1px;text-transform:uppercase;">${esc(longLabel)}</p>
        <div style="${font}background:#f7f4ef;border-left:4px solid ${t.accent};padding:16px;color:#111111;font-size:15px;line-height:1.6;">${esc(long).replace(/\r?\n/g, "<br>")}</div>
      </td></tr>`
    : "";

  const preheader = `${who}${org ? `, ${org}` : ""}: ${summary.join(" · ")}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f1ede6;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1ede6;">
<tr><td align="center" style="padding:24px 8px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;">
    <tr><td style="height:6px;line-height:6px;font-size:0;background:${t.accent};">&nbsp;</td></tr>
    <tr><td style="background:#0a0a0b;padding:20px 24px;">
      <p style="${font}margin:0;color:#ffffff;font-size:20px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">${esc(site.name)}</p>
      <p style="${font}margin:10px 0 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;"><span style="background:${t.accent};color:#ffffff;padding:5px 10px;display:inline-block;">${t.tag}</span></p>
    </td></tr>
    <tr><td style="padding:28px 24px 8px;">
      <h1 style="${font}margin:0;color:#111111;font-size:24px;line-height:1.2;">${t.title}</h1>
      <p style="${font}margin:8px 0 0;color:#555555;font-size:15px;">${esc(summary.join(" · "))}</p>
    </td></tr>
    <tr><td style="padding:20px 24px 8px;">
      <div style="border:1px solid #ece7df;padding:16px 16px 8px;">
        <p style="${font}margin:0;color:#111111;font-size:20px;font-weight:bold;">${esc(who)}</p>
        ${org && kind === "contact" ? `<p style="${font}margin:4px 0 0;color:#555555;font-size:15px;">${esc(org)}</p>` : ""}
        ${kind === "vendor" ? `<p style="${font}margin:4px 0 0;color:#555555;font-size:15px;">${esc(org)}</p>` : ""}
        <div style="margin-top:16px;">${actions}</div>
      </div>
    </td></tr>
    <tr><td style="padding:16px 24px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    </td></tr>
    ${longBlock}
    <tr><td style="padding:24px 24px 32px;">
      <p style="${font}margin:0;color:#888888;font-size:12px;line-height:1.6;">
        Received ${esc(when)} IST from the ${kind === "vendor" ? "vendor registration" : "enquiry"} form on the ${esc(site.name)} website.
        ${values.email ? `Replying to this email answers ${esc(who)} directly.` : "No email address was given, so please call or WhatsApp."}
      </p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  const text = `${t.title.toUpperCase()}
${summary.join(" · ")}

${body}

Received ${when} IST from the ${kind === "vendor" ? "vendor registration" : "enquiry"} form on the ${site.name} website.${
    values.email ? `\nReply to this email to answer ${who} directly.` : ""
  }`;

  // Subjects are a single header line
  const mailSubject = `${t.title}: ${who}${org ? ` (${org})` : ""}`.replace(/[\r\n]+/g, " ");
  return { subject: mailSubject, html, text };
}
