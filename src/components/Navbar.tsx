"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { WaitlistButton } from "@/components/WaitlistButton";

export function BrandGlyph({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 6.5V22.5C12 26.09 14.91 29 18.5 29C22.09 29 25 26.09 25 22.5C25 18.91 22.09 16 18.5 16C16.29 16 14.34 17.1 13.17 18.78"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="22.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showFloatingWhiteBar = !isHome || scrolled;

  return (
    <>
      {/* Hero Top Bar (Visible at top of Hero on /) */}
      {isHome ? (
        <header
          className={`absolute inset-x-0 top-6 z-40 mx-auto max-w-[1360px] px-8 transition-opacity duration-300 sm:top-8 sm:px-12 ${
            scrolled ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex items-center justify-between">
            <nav
              className="hidden items-center gap-6 text-[13px] font-medium text-white/90 md:flex"
              aria-label="Hero"
            >
              <Link href="/privacy" className="transition hover:text-wine-200">
                Privacy
              </Link>
              <Link href="/terms" className="transition hover:text-wine-200">
                Terms
              </Link>
              <a href="#footer" className="transition hover:text-wine-200">
                Contact
              </a>
            </nav>

            <Link
              href="/"
              aria-label="Bloom Chat Home"
              className="text-white transition hover:scale-105"
            >
              <BrandGlyph className="h-8 w-8" />
            </Link>

            <div className="flex items-center gap-2">
              <WaitlistButton size="sm" variant="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>
      ) : null}

      {/* Scrolled / Subpage Fixed White Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-wine-100 bg-white/92 backdrop-blur-md transition-transform duration-300 ${
          showFloatingWhiteBar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <nav
            className="hidden items-center gap-6 text-[13px] font-medium text-ink md:flex"
            aria-label="Main"
          >
            <Link
              href="/privacy"
              className="underline-offset-4 transition hover:text-wine-500 hover:underline"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="underline-offset-4 transition hover:text-wine-500 hover:underline"
            >
              Terms
            </Link>
            <Link
              href="/#footer"
              className="underline-offset-4 transition hover:text-wine-500 hover:underline"
            >
              Contact
            </Link>
          </nav>

          <Link
            href="/"
            aria-label="Bloom Chat Home"
            className="flex items-center gap-2 text-wine-600 transition hover:scale-105"
          >
            <BrandGlyph className="h-7 w-7" />
          </Link>

          <div className="flex items-center gap-2">
            <WaitlistButton size="sm" variant="solid" />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-wine-200 bg-wine-50 text-ink md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Hamburger Sheet (wine-50 background) */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-[90] flex justify-end bg-[#1A0710]/50 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-72 flex-col justify-between bg-wine-50 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-bold text-wine-600">
                  <BrandGlyph className="h-6 w-6" />
                  Bloom Chat
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-wine-200 bg-white text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-3 text-base font-medium text-ink">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 transition hover:bg-wine-100 hover:text-wine-600"
                >
                  Home
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 transition hover:bg-wine-100 hover:text-wine-600"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 transition hover:bg-wine-100 hover:text-wine-600"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/#footer"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 transition hover:bg-wine-100 hover:text-wine-600"
                >
                  Contact
                </Link>
              </nav>
            </div>
            <WaitlistButton size="md" variant="solid" className="w-full" />
          </div>
        </div>
      ) : null}
    </>
  );
}
