"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StoreButtons } from "@/components/StoreButtons";
import { WaitlistButton } from "@/components/WaitlistButton";

gsap.registerPlugin(ScrollTrigger);

export function ConnectCtaSection() {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="waitlist"
      className="relative mx-auto max-w-[1200px] overflow-hidden px-4 py-36 text-center sm:px-6 lg:px-8 lg:py-40"
    >
      {/* Soft Radial Wine-100 Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine-100/85 blur-3xl"
        aria-hidden="true"
      />

      <div
        ref={wrapRef}
        className="relative z-10 mx-auto flex max-w-lg flex-col items-center"
      >
        <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500">
          Early Access
        </p>
        <h2 className="mt-1 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-[40px]">
          Connect people
        </h2>
        <p className="mt-2.5 text-sm text-body">
          Join the waitlist and be first in line.
        </p>

        <div className="mt-7">
          <WaitlistButton size="lg" variant="solid" />
        </div>

        <div className="mt-5">
          <StoreButtons size="sm" />
        </div>
      </div>
    </section>
  );
}
