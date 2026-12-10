"use client";

import FormActions, { useEnquiryForm } from "@/components/FormActions";
import { products } from "@/lib/products";

const field =
  "w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/35 light:placeholder:text-white/55 outline-none transition focus:border-brand-red";
const label = "text-[11px] font-medium uppercase tracking-[0.3em] text-white/45 light:text-white/70";

/** Product enquiry form. Emails our team through /api/enquiry, or opens WhatsApp. */
export default function ContactForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const { ref, status, onSubmit, onWhatsApp, onMailApp } = useEnquiryForm("contact");

  return (
    <form ref={ref} onSubmit={onSubmit} className="relative grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <label className="block">
        <span className={label}>Name *</span>
        <input name="name" maxLength={100} required autoComplete="name" className={field} placeholder="Your name" />
      </label>
      <label className="block">
        <span className={label}>Company</span>
        <input name="company" maxLength={150} autoComplete="organization" className={field} placeholder="Company name" />
      </label>
      <label className="block">
        <span className={label}>Phone *</span>
        <input name="phone" maxLength={20} required type="tel" autoComplete="tel" className={field} placeholder="+91" />
      </label>
      <label className="block">
        <span className={label}>Email</span>
        <input name="email" maxLength={150} type="email" autoComplete="email" className={field} placeholder="you@company.com" />
      </label>
      <label className="block">
        <span className={label}>Product</span>
        <select
          name="product"
          defaultValue={defaultProduct}
          className={`${field} cursor-pointer [&>option]:bg-neutral-900`}
        >
          <option value="">General enquiry</option>
          {products.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>Approx. quantity</span>
        <input name="quantity" maxLength={100} className={field} placeholder="e.g. 500 rolls / month" />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Requirements</span>
        <textarea
          name="message"
          maxLength={3000}
          rows={3}
          className={`${field} resize-none`}
          placeholder="Width, thickness, length, colour, printing details…"
        />
      </label>

      <FormActions status={status} onWhatsApp={onWhatsApp} onMailApp={onMailApp} />
    </form>
  );
}
