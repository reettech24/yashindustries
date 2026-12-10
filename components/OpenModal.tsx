"use client";

import type { ReactNode } from "react";
import { useSiteModal } from "@/components/SiteUI";

/** A button that opens the Contact (optionally with a product preselected) or Vendor pop-up. */
export default function OpenModal({
  kind,
  product,
  className,
  children,
}: {
  kind: "contact" | "vendor";
  product?: string;
  className?: string;
  children: ReactNode;
}) {
  const { open } = useSiteModal();
  return (
    <button type="button" onClick={() => open(kind, product)} className={className}>
      {children}
    </button>
  );
}
