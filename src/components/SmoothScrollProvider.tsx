"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { WaitlistModal } from "@/components/WaitlistModal";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    gsap.config({ force3D: true });
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const sortAndRefresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    if (prefersReduced) {
      sortAndRefresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("load", sortAndRefresh);
    void document.fonts?.ready?.then(() => {
      window.requestAnimationFrame(sortAndRefresh);
    });
    const refreshTimer = window.setTimeout(sortAndRefresh, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", sortAndRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {children}
      <WaitlistModal />
    </>
  );
}
