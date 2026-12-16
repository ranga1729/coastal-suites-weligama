import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  DEVELOPER_CREDIT,
  NavItems,
  PROPERTY_CONTACT,
  PROPERTY_LOCATION,
  SOCIAL_LINKS,
} from "@/data/data";
import logo from "@/public/logo/logo.jpeg";

export default function Footer() {
  const year = 2026;
  const mapsHref = PROPERTY_LOCATION.googleMapsUrl;

  return (
    <footer className="border-t border-(--border-hairline) bg-(--bg-subtle) text-(--text-secondary)">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-14">
        <div className="grid gap-10 border-b border-(--border-hairline) pb-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,0.9fr)] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Coastal Suites home"
            >
              <span className="relative block size-12 overflow-hidden rounded-full border border-(--border-hairline) bg-(--bg-surface)">
                <Image
                  src={logo}
                  alt="Coastal Suites Weligama logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block font-serif text-2xl leading-none tracking-tight text-(--text-primary)">
                  Coastal Suites
                </span>
                <span className="mt-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
                  Weligama
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-(--text-secondary)">
              Three private suites tucked in a quiet garden, a short walk from
              the surf and slow mornings of Weligama Bay.
            </p>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-(--text-muted)">
              Weligama, Sri Lanka
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-(--text-muted)">
              Explore
            </p>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-1">
              {NavItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="inline-flex min-h-11 min-w-11 w-fit items-center text-sm text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="group flex size-11 items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-surface) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--accent-primary) hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
                >
                  <Image
                    src={item.iconSrc}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-(--text-muted)">
              The property
            </p>
            <address className="mt-4 space-y-4 not-italic">
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 items-start gap-3 text-sm leading-relaxed text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical)">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block">{PROPERTY_LOCATION.address}</span>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-(--text-muted) group-hover:text-(--accent-botanical)">
                    View on map
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
                </span>
              </a>

              <a
                href={`tel:${PROPERTY_CONTACT.phone}`}
                className="group flex min-h-11 items-center gap-3 text-sm text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical)">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span>{PROPERTY_CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${PROPERTY_CONTACT.email}`}
                className="group flex min-h-11 items-center gap-3 text-sm text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical)">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 break-all">{PROPERTY_CONTACT.email}</span>
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-(--text-muted) sm:flex-row sm:items-end sm:justify-between">
          <p>&copy; {year} {PROPERTY_LOCATION.name}. All rights reserved.</p>
          <p className="leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
              {DEVELOPER_CREDIT.role}{" "}
            </span>
            <a
              href={DEVELOPER_CREDIT.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-(--text-secondary) underline decoration-(--border-hairline) underline-offset-4 transition-colors hover:text-(--text-primary) hover:decoration-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
            >
              {DEVELOPER_CREDIT.name}
            </a>
            <span className="mx-2 text-(--border-hairline)" aria-hidden="true">|</span>
            <a
              href={DEVELOPER_CREDIT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-(--text-secondary) underline decoration-(--border-hairline) underline-offset-4 transition-colors hover:text-(--text-primary) hover:decoration-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
