"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { BadgeCheck, ChevronUp, Heart, Star, X, Zap } from "lucide-react";
import { WaitlistButton } from "@/components/WaitlistButton";

const BURST_PARTICLES = [
  { tx: "-38px", ty: "-34px", color: "bg-wine-300" },
  { tx: "36px", ty: "-30px", color: "bg-white" },
  { tx: "-44px", ty: "14px", color: "bg-wine-400" },
  { tx: "44px", ty: "12px", color: "bg-wine-300" },
  { tx: "-16px", ty: "-48px", color: "bg-white" },
  { tx: "20px", ty: "-46px", color: "bg-wine-400" },
];

export function HeroShowcase() {
  const [matched, setMatched] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const heroRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const frameBoxRef = useRef<HTMLDivElement | null>(null);
  const frameInnerRef = useRef<HTMLDivElement | null>(null);
  const leftCircleRef = useRef<HTMLDivElement | null>(null);
  const buttonsRef = useRef<HTMLDivElement | null>(null);
  const matchTextRef = useRef<HTMLDivElement | null>(null);

  // Initial load entry animation (exact spec)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.09 },
          { scale: 1, duration: 1.8, ease: "power3.out", force3D: true }
        );
      }
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".hero-word");
        gsap.fromTo(
          words,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: "expo.out",
            force3D: true,
          }
        );
      }
      if (frameBoxRef.current) {
        gsap.fromTo(
          frameBoxRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.9, delay: 0.18, ease: "power3.out", force3D: true }
        );
      }
      if (buttonsRef.current) {
        gsap.fromTo(
          buttonsRef.current,
          { scale: 0.65, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            delay: 0.36,
            ease: "back.out(1.6)",
            force3D: true,
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Physical GSAP Morph between Phone Frame -> Dual Face Rings
  useEffect(() => {
    const box = frameBoxRef.current;
    const inner = frameInnerRef.current;
    const leftRing = leftCircleRef.current;
    const btns = buttonsRef.current;
    const matchText = matchTextRef.current;
    if (!box || !inner || !leftRing || !btns || !matchText) return;

    const isMobile = window.innerWidth < 640;
    const ringSize = isMobile ? 136 : 210;

    const ctx = gsap.context(() => {
      if (matched) {
        // Morph rectangular phone outline into circular ring over man's face
        gsap.to(box, {
          left: isMobile ? "56%" : "58.5%",
          top: isMobile ? "22%" : "19%",
          width: ringSize,
          height: ringSize,
          borderRadius: "9999px",
          boxShadow: "0 0 40px rgba(192,74,110,0.5)",
          duration: 0.85,
          ease: "expo.inOut",
        });

        gsap.to(inner, {
          opacity: 0,
          duration: 0.32,
          ease: "power2.out",
        });

        gsap.to(btns, {
          opacity: 0,
          scale: 0.85,
          duration: 0.3,
          ease: "power2.out",
          force3D: true,
        });

        // Spring left ring onto woman's face
        gsap.fromTo(
          leftRing,
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.82,
            delay: 0.08,
            ease: "back.out(1.25)",
            force3D: true,
          }
        );

        gsap.fromTo(
          matchText,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.28,
            ease: "expo.out",
            force3D: true,
          }
        );
      } else {
        // Restore exact phone-frame outline around man's upper body
        gsap.to(box, {
          left: isMobile ? "48%" : "57%",
          top: isMobile ? "29%" : "26%",
          width: isMobile ? 185 : 245,
          height: isMobile ? 250 : 325,
          borderRadius: "24px",
          boxShadow: "0 0 0 rgba(0,0,0,0)",
          duration: 0.78,
          ease: "expo.inOut",
        });

        gsap.to(inner, {
          opacity: 1,
          duration: 0.42,
          delay: 0.25,
          ease: "power2.out",
        });

        gsap.to(btns, {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          delay: 0.25,
          ease: "power2.out",
          force3D: true,
        });

        gsap.to(leftRing, {
          scale: 0.5,
          opacity: 0,
          duration: 0.45,
          ease: "power2.inOut",
          force3D: true,
        });

        gsap.to(matchText, {
          y: 12,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          force3D: true,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [matched]);

  // Automatic 10s interval loop (no Replay button)
  useEffect(() => {
    const burstTimer = window.setTimeout(() => {
      setHeartBurst(true);
    }, 2400);

    const matchTimer = window.setTimeout(() => {
      setMatched(true);
    }, 2750);

    const cycleTimer = window.setTimeout(() => {
      setHeartBurst(false);
      setMatched(false);
      setCycleKey((prev) => prev + 1);
    }, 10000);

    return () => {
      window.clearTimeout(burstTimer);
      window.clearTimeout(matchTimer);
      window.clearTimeout(cycleTimer);
    };
  }, [cycleKey]);

  function triggerMatch() {
    setHeartBurst(true);
    setMatched(true);
  }

  return (
    <section ref={heroRef} id="home" className="w-full p-2 sm:p-4">
      <div className="relative h-[88vh] min-h-[560px] max-h-[820px] w-full overflow-hidden rounded-[32px] bg-[#1A0710]">
        {/* Full-bleed Café Photo */}
        <div ref={bgRef} className="absolute inset-0">
          <Image
            src="/images/hero-cafe.jpg"
            alt="Couple smiling across a cafe table"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Exact Wine-Tinted Dark Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(26,7,16,0.55) 0%, rgba(26,7,16,0.35) 40%, rgba(58,12,27,0.7) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Top Centered Headline */}
        <div className="relative z-10 flex flex-col items-center px-6 pt-16 text-center sm:pt-20">
          <h1
            ref={headlineRef}
            className="text-[40px] font-bold leading-[1.03] tracking-[-0.02em] text-white sm:text-[64px]"
          >
            <span className="hero-word inline-block">Match</span>{" "}
            <span className="hero-word inline-block">your</span>
            <br />
            <span className="hero-word inline-block">lifestyle</span>
          </h1>
        </div>

        {/* Left Edge Social Stack */}
        <div className="absolute left-6 bottom-24 z-10 hidden flex-col gap-5 text-white/80 sm:flex">
          <a
            href="#waitlist"
            aria-label="Instagram"
            className="transition hover:text-wine-300"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
          </a>
          <a
            href="#waitlist"
            aria-label="Facebook"
            className="transition hover:text-wine-300"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
            </svg>
          </a>
          <a
            href="#waitlist"
            aria-label="Twitter"
            className="transition hover:text-wine-300"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M22 5.8a8.5 8.5 0 0 1-2.36.65 4.1 4.1 0 0 0 1.8-2.27 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.65 11.65 0 0 1 3.39 4.6a4.1 4.1 0 0 0 1.27 5.47 4.07 4.07 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.34a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.35 8.35 0 0 0 22 5.8Z" />
            </svg>
          </a>
        </div>

        {/* Left Face Circle Ring (Springs onto Woman's face on match) */}
        <div
          ref={leftCircleRef}
          className="pointer-events-none absolute left-[17%] top-[23%] z-10 h-[136px] w-[136px] rounded-full border-2 border-white opacity-0 sm:left-[23%] sm:top-[20%] sm:h-[210px] sm:w-[210px]"
          style={{ boxShadow: "0 0 40px rgba(192,74,110,0.5)" }}
          aria-hidden="true"
        />

        {/* Morphing Frame Box (Phone outline around Rohan -> Circle around his face) */}
        <div
          ref={frameBoxRef}
          className="absolute left-[48%] top-[29%] z-10 h-[250px] w-[185px] rounded-[24px] border-2 border-white sm:left-[57%] sm:top-[26%] sm:h-[325px] sm:w-[245px]"
        >
          <div ref={frameInnerRef} className="relative h-full w-full p-4">
            {/* Subtle vertical line at top-right inside frame (like video) */}
            <span
              className="absolute right-3 top-4 h-6 w-[2px] rounded-full bg-white/85"
              aria-hidden="true"
            />

            {/* Right Border Lightning + Star Round Buttons */}
            <div className="absolute -right-4 bottom-8 flex flex-col gap-2">
              <button
                type="button"
                onClick={triggerMatch}
                aria-label="Spark Rohan"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow-md transition hover:scale-110"
              >
                <Zap className="h-3.5 w-3.5 fill-current" />
              </button>
              <button
                type="button"
                onClick={triggerMatch}
                aria-label="Star Rohan"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow-md transition hover:scale-110"
              >
                <Star className="h-3.5 w-3.5 fill-current" />
              </button>
            </div>

            {/* Clean Floating White Typography Directly on Frame (no bulky box) */}
            <div className="flex h-full flex-col justify-end text-left text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold sm:text-lg">Rohan</span>
                <span className="text-sm font-medium text-white/90">28</span>
                <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
              </div>
              <p className="text-[11px] text-white/90 sm:text-xs">
                Bengaluru • Architect
              </p>
              <p className="text-[11px] text-white/85 sm:text-xs">
                2 common interests
              </p>
            </div>
          </div>

          {/* X & Heart Buttons Below Frame + Bobbing Chevron */}
          <div
            ref={buttonsRef}
            className="mt-4 flex flex-col items-center gap-2"
          >
            <div className="relative flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMatched(false)}
                aria-label="Pass"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:scale-110"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={triggerMatch}
                  aria-label="Like to match"
                  className={`bg-wine-gradient flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_10px_30px_rgba(139,30,65,0.45)] transition-transform duration-300 hover:scale-110 ${
                    heartBurst ? "scale-125" : "animate-pulse"
                  }`}
                >
                  <Heart className="h-4 w-4 fill-current" />
                </button>
                {heartBurst
                  ? BURST_PARTICLES.map((p, idx) => (
                      <span
                        key={idx}
                        style={
                          {
                            "--tx": p.tx,
                            "--ty": p.ty,
                          } as React.CSSProperties
                        }
                        className={`animate-particle-pop pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${p.color}`}
                      />
                    ))
                  : null}
              </div>
            </div>
            <ChevronUp className="h-4 w-4 animate-bounce text-white/80" />
          </div>
        </div>

        {/* Center-Bottom Match Reveal */}
        <div
          ref={matchTextRef}
          className={`absolute inset-x-0 bottom-8 z-20 flex flex-col items-center px-4 text-center opacity-0 sm:bottom-12 ${
            matched ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <h2
            className="text-3xl font-bold tracking-tight text-white sm:text-[44px]"
            style={{ textShadow: "0 4px 30px rgba(192,74,110,0.65)" }}
          >
            It&apos;s a match!
          </h2>
          <p className="mt-1.5 text-sm text-white/80">
            You and Sanya have common interests.
          </p>
          <div className="mt-5">
            <WaitlistButton size="md" variant="solid" />
          </div>
        </div>
      </div>
    </section>
  );
}
