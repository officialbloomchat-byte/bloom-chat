"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StoreButtons } from "@/components/StoreButtons";
import { WaitlistButton } from "@/components/WaitlistButton";

gsap.registerPlugin(ScrollTrigger);

export function GetOnPhoneSection() {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
      <div
        ref={panelRef}
        className="mx-auto flex max-w-[520px] flex-col items-center rounded-[32px] border border-wine-200/70 bg-wine-100 px-6 py-10 text-center shadow-[0_20px_60px_rgba(27,18,24,0.06)] dark:border-wine-400/25 dark:bg-[#260A14]"
      >
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.02em] text-ink dark:text-white">
          Get it on phone!
        </h2>
        <p className="mt-2 text-sm text-body dark:text-wine-200/90">
          Find someone your Bloom Chat matches right now!
        </p>
        <div className="mt-6">
          <WaitlistButton size="md" variant="solid" />
        </div>
        <div className="mt-5">
          <StoreButtons size="sm" />
        </div>
      </div>
    </section>
  );
}
