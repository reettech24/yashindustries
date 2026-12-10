import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = { title: "Page not found | Yash Industries" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="shell flex flex-1 flex-col items-start justify-center py-40">
        <h1 className="font-display text-6xl uppercase leading-none md:text-8xl">Page not found</h1>
        <p className="mt-6 text-lg text-white/65">This page doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="bg-brand-red px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-snow">
            Home
          </Link>
          <Link
            href="/products"
            className="border border-white/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white"
          >
            Products
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
