"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "cookie-consent";
export type CookieConsent = "all" | "essential";

/**
 * Read the visitor's choice. The site currently uses no analytics or advertising cookies;
 * if any are added later, only load them when this returns "all".
 */
export function getCookieConsent(): CookieConsent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(getCookieConsent() === null), 1800);
    return () => clearTimeout(t);
  }, []);

  const choose = (v: CookieConsent) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="modal-in fixed bottom-5 left-5 right-24 z-50 max-w-md border border-white/10 bg-background/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)] light:shadow-[0_20px_50px_-10px_rgba(74,48,22,0.25)] backdrop-blur-xl md:bottom-8 md:left-8"
    >
      <span className="absolute inset-x-0 top-0 h-0.5 bg-brand-red" />
      <p className="font-display text-2xl uppercase">Cookies</p>
      <p className="mt-3 text-sm leading-relaxed text-white/65">
        We use only essential browser storage to make this site work and remember your preferences, such as light or
        dark mode. We don&apos;t use advertising cookies. See our{" "}
        <Link href="/privacy-policy" className="text-white underline decoration-brand-red underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose("all")}
          className="bg-brand-red px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-snow transition hover:bg-white hover:text-ink"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          className="border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white"
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
