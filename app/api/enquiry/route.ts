import nodemailer from "nodemailer";
import { renderEnquiryEmail } from "@/lib/emailTemplates";
import { HONEYPOT, validateForm, type FormKind } from "@/lib/forms";
import { site } from "@/lib/site";

const MAX_BYTES = 20_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_IP = 5;
const MAX_TOTAL = 60;

/**
 * In-memory limiter. It is per server process: on serverless hosting each instance counts
 * separately, so add the host's own rate limiting there if spam becomes a problem.
 */
let recent: { ip: string; at: number }[] = [];
function limited(ip: string) {
  const now = Date.now();
  recent = recent.filter((r) => now - r.at < WINDOW_MS);
  if (recent.length >= MAX_TOTAL || recent.filter((r) => r.ip === ip).length >= MAX_PER_IP) return true;
  recent.push({ ip, at: now });
  return false;
}

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return !!origin && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "Request not allowed.");
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Unsupported format.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return fail(413, "Message is too long.");

  let data: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BYTES) return fail(413, "Message is too long.");
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    data = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "Invalid request.");
  }

  if (data.kind !== "contact" && data.kind !== "vendor") return fail(400, "Invalid request.");
  const kind: FormKind = data.kind;

  // Pretend success so bots don't learn about the trap
  if (data[HONEYPOT]) return Response.json({ ok: true });

  const { values, error } = validateForm(kind, data);
  if (!values) return fail(400, error);

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Enquiry not sent: SMTP_HOST, SMTP_USER and SMTP_PASS must be set (see .env.example).");
    return fail(503, "Email sending is not available right now.");
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail(429, "Too many messages. Please try again in a few minutes.");

  const port = Number(process.env.SMTP_PORT) || 465;
  // Enquiries and vendor registrations go to the same inbox
  const to = process.env.MAIL_TO || site.email;
  const { subject, html, text } = renderEnquiryEmail(kind, values);

  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        // Never send the password over an unencrypted connection
        requireTLS: port !== 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      })
      .sendMail({
        from: { name: `${site.name} website`, address: SMTP_USER },
        to,
        replyTo: values.email || undefined,
        subject,
        text,
        html,
      });
    return Response.json({ ok: true });
  } catch (e) {
    // Log the reason only, never the visitor's details
    const { code = "unknown", message = "" } = e as { code?: string; message?: string };
    console.error(`Enquiry email failed (${code}): ${message}`);
    return fail(502, "Your message could not be sent.");
  }
}
