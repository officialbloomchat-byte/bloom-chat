"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  BadgeCheck,
  ChevronUp,
  Heart,
  Star,
  X,
  Zap,
} from "lucide-react";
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
  const [hovering, setHovering] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5 });

  const heroRootRef = useRef<HTMLElement | null>(null);
  const bgWrapRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);

  // GSAP initial entry timeline
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgWrapRef.current) {
        gsap.fromTo(
          bgWrapRef.current,
          { scale: 1.1 },
          { scale: 1, duration: 1.6, ease: "power2.out" }
        );
      }

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".hero-word");
        gsap.fromTo(
          words,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.85, delay: 0.25, ease: "power2.out" }
        );
      }

      if (actionsRef.current) {
        gsap.fromTo(
          actionsRef.current,
          { scale: 0.65, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: 0.45,
            ease: "back.out(1.7)",
          }
        );
      }
    }, heroRootRef);

    return () => ctx.revert();
  }, []);

  // Automatic 10-second match animation loop (no Replay button)
  useEffect(() => {
    const pulseTimer = window.setTimeout(() => {
      setHeartBurst(true);
    }, 850);

    const matchTimer = window.setTimeout(() => {
      setMatched(true);
    }, 1250);

    const intervalTimer = window.setTimeout(() => {
      setHeartBurst(false);
      setMatched(false);
      setCycleKey((prev) => prev + 1);
    }, 10000);

    return () => {
      window.clearTimeout(pulseTimer);
      window.clearTimeout(matchTimer);
      window.clearTimeout(intervalTimer);
    };
  }, [cycleKey]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setCursor({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }

  function triggerMatchNow() {
    setHeartBurst(true);
    setMatched(true);
  }

  const offsetX = hovering ? (cursor.x - 0.5) * 16 : 0;
  const offsetY = hovering ? (cursor.y - 0.5) * 12 : 0;

  return (
    <section
      ref={heroRootRef}
      id="home"
      className="mx-auto max-w-[1440px] scroll-mt-20 p-2 sm:p-4"
    >
      <div
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => {
          setHovering(false);
          setCursor({ x: 0.5, y: 0.5 });
        }}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden rounded-[32px] bg-[#1A0710] shadow-[0_20px_60px_rgba(27,18,24,0.16)]"
      >
        <div className="relative min-h-[84vh] w-full sm:min-h-[620px] lg:min-h-[680px]">
          {/* Background Lifestyle Photo with Cursor Parallax */}
          <div
            ref={bgWrapRef}
            className="absolute inset-0 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${-offsetX}px, ${-offsetY}px, 0) scale(${
                hovering ? 1.05 : 1
              })`,
            }}
          >
            <Image
              src="/images/hero-cafe.jpg"
              alt="Couple laughing at a sunlit cafe table"
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-center"
            />
          </div>

          {/* Cursor Spotlight */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovering ? 0.85 : 0,
              background: `radial-gradient(500px circle at ${cursor.x * 100}% ${
                cursor.y * 100
              }%, rgba(192, 74, 110, 0.24), transparent 68%)`,
            }}
            aria-hidden="true"
          />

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
          <div className="relative z-10 flex flex-col items-center px-6 pt-10 text-center sm:pt-14">
            <h1
              ref={headlineRef}
              className="font-display text-[40px] font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-[64px]"
            >
              <span className="hero-word inline-block">Match</span>{" "}
              <span className="hero-word inline-block">your</span>
              <br />
              <span className="hero-word inline-block">lifestyle</span>
            </h1>
          </div>

          {/* Left Edge Social Stack */}
          <div className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-4 text-white/80 md:flex">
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

          {/* Right Phone-Frame Outline (Pre-Match State) */}
          <div
            ref={frameRef}
            className={`absolute right-4 top-[50%] z-10 -translate-y-1/2 transition-all duration-500 sm:right-8 lg:right-16 ${
              matched
                ? "pointer-events-none scale-90 opacity-0"
                : "scale-100 opacity-100"
            }`}
            style={{
              transform: matched
                ? undefined
                : `translate3d(${offsetX * 0.7}px, calc(-50% + ${
                    offsetY * 0.7
                  }px), 0)`,
            }}
          >
            <div className="relative h-[260px] w-[200px] rounded-[28px] border-2 border-white/90 p-3.5 shadow-2xl sm:h-[330px] sm:w-[260px] sm:p-4">
              {/* Notch Line at Top-Right */}
              <span
                className="absolute right-5 top-3 h-1 w-8 rounded-full bg-white/80"
                aria-hidden="true"
              />

              {/* Right Edge Lightning + Star Round Buttons */}
              <div className="absolute -right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2">
                <button
                  type="button"
                  onClick={triggerMatchNow}
                  aria-label="Spark Rohan"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow-md transition hover:scale-110"
                >
                  <Zap className="h-3.5 w-3.5 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={triggerMatchNow}
                  aria-label="Star Rohan"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow-md transition hover:scale-110"
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                </button>
              </div>

              <div className="flex h-full flex-col justify-end text-white">
                <div className="rounded-2xl bg-[#1A0710]/55 p-3 backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-bold sm:text-lg">
                      Rohan 28
                    </span>
                    <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
                  </div>
                  <p className="text-[11px] text-white/85">
                    Bengaluru • Architect
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-wine-200">
                    2 common interests
                  </p>
                </div>
              </div>
            </div>

            {/* Two Round Buttons Below Frame + Bobbing Chevron */}
            <div
              ref={actionsRef}
              className="mt-3 flex flex-col items-center gap-2"
            >
              <div className="relative flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMatched(false)}
                  aria-label="Pass"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition hover:scale-110"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="relative">
                  <button
                    type="button"
                    onClick={triggerMatchNow}
                    aria-label="Send Bloom heart"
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
              <ChevronUp className="h-4 w-4 animate-bounce text-white/75" />
            </div>
          </div>

          {/* Morphing Two Circular Outline Rings ("It's a match!") */}
          <div
            className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-all duration-700 ${
              matched ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!matched}
          >
            <div className="relative flex items-center justify-center">
              <div
                className={`h-[140px] w-[140px] rounded-full border-2 border-white/90 transition-transform duration-700 ease-out sm:h-[220px] sm:w-[220px] ${
                  matched ? "translate-x-6 scale-100" : "-translate-x-16 scale-75"
                }`}
                style={{ boxShadow: "0 0 40px rgba(192,74,110,0.5)" }}
              />
              <div
                className={`h-[140px] w-[140px] rounded-full border-2 border-white/90 transition-transform duration-700 ease-out sm:h-[220px] sm:w-[220px] ${
                  matched ? "-translate-x-6 scale-100" : "translate-x-16 scale-75"
                }`}
                style={{ boxShadow: "0 0 40px rgba(192,74,110,0.5)" }}
              />
            </div>
          </div>

          {/* Bottom Centered Match Reveal & Waitlist CTA */}
          <div className="absolute inset-x-0 bottom-7 z-20 flex flex-col items-center px-4 text-center sm:bottom-10">
            {matched ? (
              <div className="animate-message-pop flex flex-col items-center">
                <h2
                  className="text-3xl font-bold tracking-tight text-white sm:text-[44px]"
                  style={{ textShadow: "0 4px 28px rgba(192,74,110,0.65)" }}
                >
                  It&apos;s a match!
                </h2>
                <p className="mt-1.5 text-sm text-white/80">
                  You and Rohan have common interests.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <WaitlistButton size="md" variant="solid" />
                  <a
                    href="#experience"
                    className="inline-flex h-12 items-center rounded-full border border-white/30 bg-black/35 px-5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-black/55"
                  >
                    Try Live Chat
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <WaitlistButton size="md" variant="light" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
