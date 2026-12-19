"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BloomLogo } from "@/components/BloomLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { WaitlistButton } from "@/components/WaitlistButton";
import { siteConfig } from "@/config/site";

const SECTION_IDS = ["home", "about", "contact", "license"] as const;

interface PillMetrics {
  left: number;
  width: number;
  visible: boolean;
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("#home");
  const [pill, setPill] = useState<PillMetrics>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const scrollLockUntilRef = useRef<number>(0);

  const navItems = [...siteConfig.primaryNav, ...siteConfig.legalNav];

  const getActiveHref = useCallback((): string | null => {
    if (pathname === "/privacy" || pathname === "/terms") {
      return pathname;
    }
    if (pathname === "/") {
      return `/${activeHash}`;
    }
    return null;
  }, [pathname, activeHash]);

  const measurePill = useCallback(() => {
    const activeHref = getActiveHref();
    const navEl = navRef.current;
    if (!activeHref || !navEl) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const activeEl = linkRefs.current[activeHref];
    if (!activeEl) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const nextLeft = activeEl.offsetLeft;
    const nextWidth = activeEl.offsetWidth;
    setPill((prev) =>
      prev.left === nextLeft && prev.width === nextWidth && prev.visible
        ? prev
        : { left: nextLeft, width: nextWidth, visible: true }
    );
  }, [getActiveHref]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(measurePill);
    window.addEventListener("resize", measurePill);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measurePill);
    };
  }, [measurePill]);

  useEffect(() => {
    let scrollRaf = 0;

    const updateFromHash = () => {
      const currentHash = window.location.hash;
      if (currentHash && SECTION_IDS.some((id) => `#${id}` === currentHash)) {
        scrollLockUntilRef.current = performance.now() + 750;
        setActiveHash(currentHash);
      }
    };

    const computeScrollSection = () => {
      scrollRaf = 0;
      setScrolled(window.scrollY > 40);

      if (pathname !== "/") return;
      if (performance.now() < scrollLockUntilRef.current) return;

      const scrollMarker = window.scrollY + 140;
      let current = "#home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = `#${id}`;
        }
      }
      setActiveHash((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(computeScrollSection);
    };

    const unlockOnManualInput = () => {
      scrollLockUntilRef.current = 0;
    };

    window.addEventListener("hashchange", updateFromHash);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", unlockOnManualInput, { passive: true });
    window.addEventListener("touchstart", unlockOnManualInput, { passive: true });

    const initialFrame = window.requestAnimationFrame(() => {
      if (window.location.hash) {
        updateFromHash();
      } else {
        computeScrollSection();
      }
    });

    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("hashchange", updateFromHash);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", unlockOnManualInput);
      window.removeEventListener("touchstart", unlockOnManualInput);
    };
  }, [pathname]);

  const activeHref = getActiveHref();

  function handleNavClick(href: string) {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      scrollLockUntilRef.current = performance.now() + 800;
      setActiveHash(href.slice(1));
      const target = document.getElementById(href.slice(2));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-wine-100 bg-white/92 shadow-xs backdrop-blur-xl dark:border-wine-400/20 dark:bg-[#1A0710]/92"
          : "border-b border-transparent bg-white/85 backdrop-blur-md dark:bg-[#14050B]/85"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="group flex items-center gap-3"
          onClick={() => handleNavClick("/#home")}
        >
          <BloomLogo className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-xl font-bold tracking-tight text-ink dark:text-white">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-1 lg:flex"
          aria-label="Main"
        >
          <span
            aria-hidden="true"
            className="bg-wine-gradient pointer-events-none absolute top-0 bottom-0 left-0 rounded-full shadow-xs transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${pill.width}px`,
              transform: `translate3d(${pill.left}px, 0, 0)`,
              opacity: pill.visible ? 1 : 0,
            }}
          />

          {navItems.map((item) => {
            const active = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                onClick={() => handleNavClick(item.href)}
                className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? "text-white"
                    : "text-body hover:bg-wine-50 hover:text-wine-500 dark:text-wine-200/90 dark:hover:bg-wine-900/60 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <WaitlistButton size="sm" variant="solid" />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <WaitlistButton size="sm" variant="solid" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-wine-200 bg-white text-ink dark:border-wine-400/30 dark:bg-[#260A14] dark:text-white"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-wine-100 bg-wine-50 px-4 py-4 dark:border-wine-400/20 dark:bg-[#1A0710] lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile">
            {navItems.map((item) => {
              const active = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-wine-gradient text-white"
                      : "text-ink hover:bg-wine-100 hover:text-wine-600 dark:text-wine-100 dark:hover:bg-wine-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
