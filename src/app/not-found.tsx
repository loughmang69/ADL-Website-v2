import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import Button from "@/components/ui/Button";
import { SITE } from "@/data/content";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About Garrett", href: "/#about" },
];

/**
 * Site-wide 404. Catches unmatched URLs and every `notFound()` call (blog and
 * service slugs). Lives at the app root, not in `(site)`, because only the root
 * not-found handles unmatched URLs; SiteChrome supplies the Nav and Footer.
 */
export default function NotFound() {
  return (
    <SiteChrome>
      <div className="bg-white px-6 pb-24 pt-32">
        <div className="mx-auto max-w-prose">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-navy-soft">
            Error 404
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-navy-deepest md:text-5xl">
            We couldn&rsquo;t find that page
          </h1>
          <p className="mt-4 leading-relaxed text-navy-soft">
            The link may be old, or the page may have moved. Here are a few
            good places to pick back up.
          </p>

          <ul className="mt-6 space-y-3">
            {LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm font-semibold text-navy underline underline-offset-2 transition-colors hover:text-navy-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/" variant="primary">
              Back to Home
            </Button>
            <Button href="/#contact" variant="secondary">
              Request a Free Consultation
            </Button>
          </div>

          <p className="mt-8 text-sm text-navy-soft">
            Looking for something specific? Call{" "}
            <a
              href={SITE.phoneHref}
              className="font-semibold text-navy underline underline-offset-2"
            >
              {SITE.phone}
            </a>{" "}
            or email{" "}
            <a
              href={SITE.emailHref}
              className="font-semibold text-navy underline underline-offset-2"
            >
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </SiteChrome>
  );
}
