"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BloomLogo } from "@/components/BloomLogo";
import { StoreButtons } from "@/components/StoreButtons";
import { WaitlistButton } from "@/components/WaitlistButton";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { y: 45, opacity: 0.75 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="footer" className="w-full px-2 pt-2 sm:px-4">
      <footer
        ref={footerRef}
        className="relative overflow-hidden rounded-t-[36px] border-t border-wine-400/20 bg-footer-bg text-white/80 shadow-[0_-20px_60px_rgba(26,7,16,0.18)]"
      >
        {/* Subtle Ambient Wine Glows */}
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-wine-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-wine-600/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-8 pt-14 sm:px-10">
          {/* Top Brand Highlight Row */}
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center">
            <div className="space-y-2">
              <Link href="/" className="group inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF8F8] p-1.5 shadow-lg shadow-wine-700/40 ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
                  <BloomLogo className="h-full w-full" />
                </span>
                <span className="text-[28px] font-bold tracking-tight text-white">
                  bloom chat
                </span>
              </Link>
              <p className="max-w-md text-sm text-white/65">
                Real chemistry starts with genuine conversation. Verified 18+
                adult connections across text, audio, and video.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-wine-200">
                <ShieldCheck className="h-3.5 w-3.5 text-wine-300" />
                18+ Verified Community
              </span>
              <WaitlistButton size="md" variant="solid" />
            </div>
          </div>

          {/* Main 4-Column Navigation & Details */}
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* ABOUT */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-wine-300">
                About
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/#home"
                    className="group inline-flex items-center gap-1 text-white/75 transition hover:text-white"
                  >
                    <span>Mission</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.supportEmail}`}
                    className="group inline-flex items-center gap-1 text-white/75 transition hover:text-white"
                  >
                    <span>Contact Support</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/#waitlist"
                    className="group inline-flex items-center gap-1 text-white/75 transition hover:text-white"
                  >
                    <span>Early Access</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* LEGAL & TRUST */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-wine-300">
                Legal &amp; Trust
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/privacy"
                    className="text-white/75 underline-offset-4 transition hover:text-white hover:underline hover:decoration-wine-400"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-white/75 underline-offset-4 transition hover:text-white hover:underline hover:decoration-wine-400"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms#ownership-permission-and-removal"
                    className="text-white/75 underline-offset-4 transition hover:text-white hover:underline hover:decoration-wine-400"
                  >
                    License &amp; Rights
                  </Link>
                </li>
                <li>
                  <Link
                    href="/api/health"
                    className="text-white/75 underline-offset-4 transition hover:text-white hover:underline hover:decoration-wine-400"
                  >
                    API Health
                  </Link>
                </li>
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
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="#waitlist"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-wine-400 hover:bg-wine-600 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                  </svg>
                </a>
                <a
                  href="#waitlist"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-wine-400 hover:bg-wine-600 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </a>
                <a
                  href="#waitlist"
                  aria-label="Twitter"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-wine-400 hover:bg-wine-600 hover:text-white"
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
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-white/70">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wine-300" />
                  <address className="not-italic">
                    <strong className="block font-semibold text-white">
                      {siteConfig.legalEntity}
                    </strong>
                    {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.postalCode}, {siteConfig.address.country}
                  </address>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-wine-300" />
                  <a
                    href={`mailto:${siteConfig.contact.supportEmail}`}
                    className="hover:text-white"
                  >
                    {siteConfig.contact.supportEmail}
                  </a>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-wine-300" />
                  <span>{siteConfig.contact.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Engineering Credits Row */}
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
            <p>{siteConfig.copyrightNotice}</p>
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] text-white/75">
              <Code2 className="h-3.5 w-3.5 text-wine-300" />
              <span>
                Architected &amp; built by{" "}
                <strong className="font-semibold text-white">
                  {siteConfig.engineering.lead}
                </strong>
              </span>
              <span className="text-white/35" aria-hidden="true">
                ·
              </span>
              <span className="text-white/60">
                Contributions by {siteConfig.engineering.contributor}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="transition hover:text-white">
                Privacy Policy
              </Link>
              <span aria-hidden="true">•</span>
              <Link href="/terms" className="transition hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
