"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { composeForm, HONEYPOT, validateForm, type FormKind } from "@/lib/forms";
import { site } from "@/lib/site";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

/** Submit logic shared by the enquiry and vendor forms: email through the site, or WhatsApp. */
export function useEnquiryForm(kind: FormKind) {
  const ref = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });

  /** Validated message text, or null after showing the problem to the visitor. */
  const compose = () => {
    const form = ref.current;
    if (!form || !form.reportValidity()) return null;
    const result = validateForm(kind, Object.fromEntries(new FormData(form)));
    if ("error" in result && result.error) {
      setStatus({ state: "error", message: result.error });
      return null;
    }
    return result.values ? composeForm(kind, result.values) : null;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (status.state === "sending" || !compose()) return;
    setStatus({ state: "sending" });
    let message = "Your message could not be sent.";
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), kind }),
      });
      const result = (await res.json()) as { ok: boolean; error?: string };
      if (result.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      if (result.error) message = result.error;
    } catch {
      // Offline or an unreadable reply: keep the general message
    }
    setStatus({ state: "error", message });
  };

  const onWhatsApp = () => {
    const m = compose();
    if (!m) return;
    const text = encodeURIComponent(`${m.subject}\n\n${m.body}`);
    window.open(`https://wa.me/91${site.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  /** Fallback when the site can't send: open the visitor's own email app. */
  const onMailApp = () => {
    const m = compose();
    if (!m) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
  };

  return { ref, status, onSubmit, onWhatsApp, onMailApp };
}

/** Honeypot, buttons, status message and privacy note shown at the end of both forms. */
export default function FormActions({
  status,
  onWhatsApp,
  onMailApp,
}: Pick<ReturnType<typeof useEnquiryForm>, "status" | "onWhatsApp" | "onMailApp">) {
  const sending = status.state === "sending";
  return (
    <>
      <div aria-hidden className="absolute h-px w-px overflow-hidden opacity-0">
        <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-3 bg-brand-red px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow transition hover:bg-white hover:text-ink disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send by Email →"}
        </button>
        <button
          type="button"
          onClick={onWhatsApp}
          className="inline-flex items-center justify-center border border-white/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white hover:bg-white/10"
        >
          Send on WhatsApp
        </button>
      </div>

      <div role="status" aria-live="polite" className="sm:col-span-2">
        {status.state === "sent" && (
          <p className="border-l-4 border-green-600 bg-green-600/10 p-4 text-sm text-white">
            Thank you. Your message has been sent and we&apos;ll get back to you.
          </p>
        )}
        {status.state === "error" && (
          <div className="border-l-4 border-brand-red bg-brand-red/10 p-4 text-sm text-white">
            <p>{status.message}</p>
            <p className="mt-2">
              You can also send it on WhatsApp or{" "}
              <button type="button" onClick={onMailApp} className="underline underline-offset-4">
                from your own email app
              </button>
              .
            </p>
          </div>
        )}
      </div>

      <p className="text-xs leading-relaxed text-white/50 sm:col-span-2 light:text-white/65">
        We use your details only to respond to you. See our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </>
  );
}
