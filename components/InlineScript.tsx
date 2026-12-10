"use client";

/**
 * Inline script that runs during HTML parsing (before first paint) on full page loads.
 * Rendered as text/plain on the client so React doesn't warn about rendering <script> tags.
 * Pattern from the Next.js "Preventing flash before hydration" guide.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
