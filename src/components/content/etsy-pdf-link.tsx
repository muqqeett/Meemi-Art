"use client";

/**
 * "Get the PDF on Etsy", with a click event.
 *
 * The event is how the owner sees how many visitors to the free pattern go on
 * to the paid one. It uses the `gtag` the site's analytics script already
 * defines, and does nothing if that script is absent (ad blockers, consent),
 * so the link always works.
 */
export function EtsyPdfLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-outbound="etsy-pdf"
      onClick={() => {
        const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
        gtag?.("event", "etsy_pdf_click", { link_url: href });
      }}
      className="pl-focus font-figtree inline-flex h-14 items-center justify-center rounded-full bg-pl-inverse px-7 text-[15px] leading-[18px] font-bold text-pl-on-dark"
    >
      {label}
    </a>
  );
}
