"use client";

import { useEffect, useState, type ReactNode } from "react";
import { site } from "@/lib/site";

function Tip({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap bg-coal/90 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-snow opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
      {children}
    </span>
  );
}

const secondary =
  "group relative flex h-12 w-12 items-center justify-center border border-white/15 bg-neutral-900/90 text-white shadow-lg backdrop-blur transition hover:border-white/40 hover:bg-neutral-800";

/**
 * Floating buttons, bottom-right: back to top (after scrolling), vendor registration pop-up,
 * location on Google Maps, and the primary Contact pop-up. On phones and tablets the vendor and map
 * links are in the menu instead, so the buttons don't cover the content.
 */
export default function FloatingActions({ onContact, onVendor }: { onContact: () => void; onVendor: () => void }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`${secondary} mr-1 transition-all duration-500 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Tip>Back to top</Tip>
      </button>

      <button type="button" onClick={onVendor} aria-label="Vendor registration" className={`${secondary} mr-1 max-lg:hidden`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden>
          <path d="M3 21V9l6-4 6 4v12M15 21h6V11l-6-2M7 13h4M7 17h4" strokeLinecap="square" />
        </svg>
        <Tip>Vendor registration</Tip>
      </button>

      <a
        href={site.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find Yash Industries on Google Maps"
        className={`${secondary} mr-1 max-lg:hidden`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
        </svg>
        <Tip>Find us</Tip>
      </a>

      <button
        type="button"
        onClick={onContact}
        aria-label="Contact us"
        className="group relative flex h-14 w-14 items-center justify-center bg-brand-red text-snow shadow-[0_8px_30px_-4px] shadow-brand-red/60 transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping bg-brand-red/40 [animation-duration:2.4s] motion-reduce:hidden" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="relative h-6 w-6" aria-hidden>
          <path d="M4 5h16v11H8l-4 4V5Z" strokeLinejoin="miter" />
          <path d="M8 9h8M8 12h5" strokeLinecap="square" />
        </svg>
        <Tip>Contact us</Tip>
      </button>
    </div>
  );
}
