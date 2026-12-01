import Link from "next/link";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { SITE, DISCLAIMER_FOOTER_SENTENCE } from "@/data/content";
import CurrentYear from "@/components/ui/CurrentYear";
import { FOOTER_SERVICE_SLUGS, getServiceBySlug } from "@/data/services";

const NAV = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

/** Legal pages, linked from the bottom bar on every page. */
const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Accessibility", href: "/accessibility" },
];

/**
 * All service pages, linked from the footer. Derived from SERVICES rather than
 * a hand-maintained list: the previous version held five hardcoded slugs and
 * fell back to `?? slug`, so removing a service silently rendered a dead link
 * labelled with its raw slug instead of failing loudly.
 */
const FOOTER_SERVICES = FOOTER_SERVICE_SLUGS.map((slug) => {
  const service = getServiceBySlug(slug);
  if (!service) throw new Error(`Footer references unknown service: ${slug}`);
  return { slug, label: service.title };
});

export default function Footer() {
  return (
    <footer className="bg-navy-deepest text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-black tracking-tighter text-lg">
              <span className="text-accent">ADL</span>{" "}
              <span className="text-white">Business Consulting</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              {SITE.tagline}
            </p>
            <p className="mt-5 text-sm text-white/80">
              {SITE.founderName}, CPA, {SITE.license}
            </p>
            <p className="mt-1 text-sm text-white/80">{SITE.firmLicense}</p>
            <p className="mt-1 text-sm text-white/50">
              © <CurrentYear /> {SITE.name}. All rights reserved.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-white/50">
              Navigation
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm text-white/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-white/50">
              Services
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="rounded-sm text-white/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-white/50">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm text-white/80 transition-colors hover:text-accent"
                >
                  <PhoneIcon size={18} aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={SITE.emailHref}
                  className="inline-flex items-center gap-2 rounded-sm text-white/80 transition-colors hover:text-accent"
                >
                  <EnvelopeIcon size={18} aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/80">
                <MapPinIcon size={18} aria-hidden="true" />
                {SITE.locationLabel}
              </li>
              <li>
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm text-white/80 transition-colors hover:text-accent"
                >
                  <LinkedinLogoIcon size={18} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <nav aria-label="Legal" className="mb-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {LEGAL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm font-semibold text-white/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs leading-relaxed text-white/50">
            {DISCLAIMER_FOOTER_SENTENCE}{" "}
            <Link
              href="/disclaimer"
              className="rounded-sm font-semibold text-white/70 underline underline-offset-2 transition-colors hover:text-accent"
            >
              Full Disclaimer
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
