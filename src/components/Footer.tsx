import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BloomLogo } from "@/components/BloomLogo";
import { StoreButtons } from "@/components/StoreButtons";
import { WaitlistButton } from "@/components/WaitlistButton";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <div className="mx-auto max-w-[1440px] px-2 pt-4 sm:px-4">
      <footer className="rounded-t-[32px] bg-footer-bg text-white/75">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand + WaitlistButton sm */}
            <div className="space-y-4">
              <Link href="/#home" className="inline-flex items-center gap-3">
                <BloomLogo className="h-9 w-9" />
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  {siteConfig.name}
                </span>
              </Link>
              <p className="text-xs leading-relaxed text-white/65">
                A safety-first platform built for adults seeking genuine
                chemistry, verified profiles, and meaningful conversations.
              </p>
              <div>
                <WaitlistButton size="sm" variant="solid" />
              </div>
            </div>

            {/* ABOUT & LEGAL */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-wine-300">
                About &amp; Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.primaryNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/75 underline-offset-4 transition hover:text-white hover:underline hover:decoration-wine-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {siteConfig.legalNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/75 underline-offset-4 transition hover:text-white hover:underline hover:decoration-wine-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* GET STARTED */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-wine-300">
                Get Started
              </h3>
              <div className="mt-4">
                <StoreButtons size="sm" layout="col" darkSurface />
              </div>
              <div className="mt-4 flex items-center gap-3 text-white/75">
                <a
                  href="#waitlist"
                  aria-label="Instagram"
                  className="transition hover:text-wine-400"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                  </svg>
                </a>
                <a
                  href="#waitlist"
                  aria-label="Facebook"
                  className="transition hover:text-wine-400"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </a>
                <a
                  href="#waitlist"
                  aria-label="Twitter"
                  className="transition hover:text-wine-400"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M22 5.8a8.5 8.5 0 0 1-2.36.65 4.1 4.1 0 0 0 1.8-2.27 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.65 11.65 0 0 1 3.39 4.6a4.1 4.1 0 0 0 1.27 5.47 4.07 4.07 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.34a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.35 8.35 0 0 0 22 5.8Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* OFFICE */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-wine-300">
                Registered Office
              </h3>
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wine-300" />
                <address className="not-italic">
                  <strong className="block font-semibold text-white">
                    {siteConfig.legalEntity}
                  </strong>
                  {siteConfig.address.line1},<br />
                  {siteConfig.address.line2},<br />
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.postalCode}, {siteConfig.address.country}
                </address>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/75">
                <Mail className="h-3.5 w-3.5 shrink-0 text-wine-300" />
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}`}
                  className="hover:text-white"
                >
                  {siteConfig.contact.supportEmail}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/75">
                <Phone className="h-3.5 w-3.5 shrink-0 text-wine-300" />
                <span>{siteConfig.contact.phone}</span>
              </div>
            </div>
          </div>

          <div
            className="mt-12 border-t pt-6 text-center text-xs text-white/45"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            {siteConfig.copyrightNotice}
          </div>
        </div>
      </footer>
    </div>
  );
}
