"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import OpenModal from "@/components/OpenModal";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks, site } from "@/lib/site";

const menuButton = "px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.12em]";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => href === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  let headerStyle = "bg-gradient-to-b from-black/70 to-transparent py-5";
  if (scrolled) headerStyle = "border-b border-white/10 bg-black/70 py-3 backdrop-blur-xl";
  if (open) headerStyle = "border-b border-white/10 bg-black py-3";
  const logoSize = scrolled || open ? "h-10" : "h-12 md:h-14";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${headerStyle}`}>
        <nav aria-label="Main" className="shell flex items-center justify-between">
          <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)} className="shrink-0">
            <Image
              src="/images/logo-light.png"
              alt={site.name}
              width={1400}
              height={557}
              sizes="150px"
              preload
              className={`w-auto transition-all duration-500 light:hidden ${logoSize}`}
            />
            <Image
              src="/images/logo.png"
              alt={site.name}
              width={1400}
              height={557}
              sizes="150px"
              className={`hidden w-auto transition-all duration-500 light:block ${logoSize}`}
            />
          </Link>

          <ul className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`group relative text-[13px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-white ${
                    isActive(link.href) ? "text-white" : "text-white/75"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-brand-red transition-all duration-300 group-hover:w-full ${
                      isActive(link.href) ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <OpenModal
              kind="contact"
              className="inline-flex items-center gap-2 bg-brand-red px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.15em] text-snow shadow-[0_0_30px_-6px] shadow-brand-red/70 transition hover:bg-white hover:text-ink"
            >
              Get a Quote
            </OpenModal>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5"
            >
              <span
                className={`h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`h-0.5 w-6 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/*
        Mobile and tablet menu. Keep it outside <header>: the header's backdrop blur makes it the containing
        block for fixed children, which would shrink this full-screen panel to the header's height.
      */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-45 overflow-y-auto overscroll-contain bg-black pb-10 pt-24 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="shell">
          <ul className="border-t border-white/10">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-white/10">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block py-3 font-display text-4xl uppercase tracking-wide hover:text-brand-red md:text-5xl ${
                    isActive(link.href) ? "text-brand-red" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            <a href={`tel:+91${site.phones[0].number}`} className={`${menuButton} bg-brand-red text-snow`}>
              Call +91 {site.phones[0].number}
            </a>
            {/* Choosing a pop-up also closes the menu */}
            <div onClick={() => setOpen(false)} className="contents">
              <OpenModal kind="contact" className={`${menuButton} bg-white text-ink`}>
                Get a Quote
              </OpenModal>
              <OpenModal kind="vendor" className={`${menuButton} border border-white/30 text-white`}>
                Vendor registration
              </OpenModal>
            </div>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${menuButton} border border-white/30 text-white`}
            >
              Find us on the map
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
