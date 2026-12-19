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
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="get-on-phone"
      className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div
        ref={panelRef}
        className="mx-auto flex max-w-[520px] flex-col items-center rounded-[32px] bg-wine-100 px-6 py-10 text-center"
      >
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.02em] text-ink">
          Get it on phone!
        </h2>
        <p className="mt-2 text-sm text-body">
          Find someone your Bloom Chat matches right now!
        </p>
        <div className="mt-6">
          <WaitlistButton size="md" variant="solid" />
        </div>
        <div className="mt-4">
          <StoreButtons size="sm" />
        </div>
      </div>
    </section>
  );
}
