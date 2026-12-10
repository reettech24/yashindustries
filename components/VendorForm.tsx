"use client";

import FormActions, { useEnquiryForm } from "@/components/FormActions";
import Reveal from "@/components/Reveal";

const vendorTypes = [
  "Raw material supplier (film, adhesive, cores)",
  "Packaging material supplier",
  "Machinery & spares",
  "Transport & logistics",
  "Distributor / dealer",
  "Other",
];

const field =
  "w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/35 light:placeholder:text-white/55 outline-none transition focus:border-brand-red";
const label = "text-[11px] font-medium uppercase tracking-[0.3em] text-white/45 light:text-white/70";

/** Vendor / supplier / distributor registration. Emails our team through /api/enquiry, or opens WhatsApp. */
export function VendorFields({ boxed = true }: { boxed?: boolean }) {
  const { ref, status, onSubmit, onWhatsApp, onMailApp } = useEnquiryForm("vendor");

  return (
    <form
      ref={ref}
      onSubmit={onSubmit}
      className={`relative grid gap-x-8 gap-y-7 sm:grid-cols-2 ${boxed ? "border border-white/10 bg-white/[0.02] p-6 md:p-10 light:bg-[#fffbf5] light:shadow-[0_30px_60px_-35px_rgba(28,31,140,0.35)]" : ""}`}
    >
      {boxed && <h3 className="font-display text-3xl uppercase tracking-wide sm:col-span-2">Register as a vendor</h3>}
      <label className="block">
        <span className={label}>Company name *</span>
        <input name="company" maxLength={150} required autoComplete="organization" className={field} placeholder="Company name" />
      </label>
      <label className="block">
        <span className={label}>Contact person *</span>
        <input name="contact" maxLength={100} required autoComplete="name" className={field} placeholder="Full name" />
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
        <span className={label}>GSTIN</span>
        <input name="gstin" className={`${field} uppercase`} placeholder="15-character GST number" maxLength={15} />
      </label>
      <label className="block">
        <span className={label}>City / State *</span>
        <input name="location" maxLength={120} required className={field} placeholder="e.g. Pune, Maharashtra" />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Vendor type *</span>
        <select name="type" required defaultValue="" className={`${field} cursor-pointer [&>option]:bg-neutral-900`}>
          <option value="" disabled>
            Select a category
          </option>
          {vendorTypes.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Products / services offered *</span>
        <textarea
          name="offer"
          maxLength={3000}
          required
          rows={3}
          className={`${field} resize-none`}
          placeholder="What you supply, capacity, regions served…"
        />
      </label>
      <FormActions status={status} onWhatsApp={onWhatsApp} onMailApp={onMailApp} />
    </form>
  );
}

/** Vendor registration section (products page). */
export default function VendorForm() {
  return (
    <section id="vendors" className="relative scroll-mt-16 border-t border-white/10 bg-background py-20 md:py-28 lg:py-36">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-brand-red">
            Vendor registration
          </p>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
            Grow
            <br />
            <span className="text-white/40">with us.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
            Supply raw materials, packaging, machinery or logistics, or want to distribute our tapes in your region?
            Register your company with our team.
          </p>
          <ul className="mt-10 border-t border-white/10">
            {vendorTypes.slice(0, 5).map((v) => (
              <li key={v} className="flex items-center gap-4 border-b border-white/10 py-4 text-sm uppercase tracking-[0.15em] text-white/70">
                <span className="h-2 w-2 bg-brand-red" />
                {v}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pl-8">
          <VendorFields />
        </Reveal>
      </div>
    </section>
  );
}
