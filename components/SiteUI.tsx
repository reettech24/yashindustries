"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import CookieBanner from "@/components/CookieBanner";
import FloatingActions from "@/components/FloatingActions";
import { VendorFields } from "@/components/VendorForm";
import { site } from "@/lib/site";

type ModalKind = "contact" | "vendor";
type ModalState = { kind: ModalKind; product?: string } | null;

const ModalContext = createContext<{ open: (kind: ModalKind, product?: string) => void }>({ open: () => {} });

/** Opens the site-wide Contact / Vendor pop-ups from anywhere in the tree. */
export const useSiteModal = () => useContext(ModalContext);

const titles: Record<ModalKind, { eyebrow: string; title: string; text: string }> = {
  contact: {
    eyebrow: "Contact us",
    title: "Request a quote",
    text: "Tell us your tape type, size and quantity. We'll come back with specifications and a quotation.",
  },
  vendor: {
    eyebrow: "Vendor registration",
    title: "Register as a vendor",
    text: "Suppliers, distributors and logistics partners: register your company with our team.",
  },
};

function Modal({ state, onClose }: { state: NonNullable<ModalState>; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const t = titles[state.kind];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-in relative max-h-[92svh] w-full max-w-3xl overflow-y-auto border border-white/10 bg-background p-6 shadow-[0_30px_80px_rgba(0,0,0,0.6)] light:shadow-[0_30px_80px_-10px_rgba(74,48,22,0.28)] md:p-10"
      >
        <span className="absolute inset-x-0 top-0 h-1 bg-brand-red" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/15 text-xl text-white/70 transition hover:border-white hover:text-white"
        >
          ×
        </button>
        <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
          {t.eyebrow}
        </p>
        <h2 id="site-modal-title" className="mt-4 font-display text-4xl uppercase leading-none md:text-5xl">
          {t.title}
        </h2>
        <p className="mb-8 mt-3 max-w-xl text-sm leading-relaxed text-white/55 md:text-base">{t.text}</p>
        {state.kind === "contact" ? <ContactForm defaultProduct={state.product} /> : <VendorFields boxed={false} />}
        {state.kind === "contact" && (
          <p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/55">
            Prefer to call?{" "}
            {site.phones.map((p, i) => (
              <span key={p.number}>
                {i > 0 && " · "}
                <a href={`tel:+91${p.number}`} className="text-white underline decoration-brand-red underline-offset-4">
                  +91 {p.number}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

/** Site-wide client UI: pop-up forms, floating buttons and the cookie banner. */
export default function SiteUI({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState>(null);
  const open = useCallback((kind: ModalKind, product?: string) => setModal({ kind, product }), []);
  const close = useCallback(() => setModal(null), []);

  return (
    <ModalContext.Provider value={{ open }}>
      {children}
      <FloatingActions onContact={() => open("contact")} onVendor={() => open("vendor")} />
      <CookieBanner />
      {modal && <Modal key={`${modal.kind}-${modal.product ?? ""}`} state={modal} onClose={close} />}
    </ModalContext.Provider>
  );
}
