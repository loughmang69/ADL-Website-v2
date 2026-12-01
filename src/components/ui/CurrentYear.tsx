"use client";

/**
 * The current year, for the footer copyright line. Most pages are statically
 * prerendered, so a server-side year would freeze at build time until the next
 * deploy. Rendering on the client keeps it correct on every page; the server
 * HTML carries the build year, and suppressHydrationWarning covers the brief
 * window after New Year before the next deploy.
 */
export default function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
