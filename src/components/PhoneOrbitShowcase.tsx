"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BadgeCheck,
  Compass,
  Heart,
  Layers,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  User,
  Zap,
} from "lucide-react";
import { BloomLogo } from "@/components/BloomLogo";

gsap.registerPlugin(ScrollTrigger);

const FLIP_CHIPS = [
  {
    front: {
      title: "Sana, 24",
      subtitle: "96% vibe · 2 shared spots",
      tag: "Art & Coffee",
      image: "/images/moment-split.jpg",
    },
    back: {
      title: "Sunset Beach Cove",
      subtitle: "3 mutual spots nearby",
      image: "/images/moment-beach.jpg",
    },
    pos: "lg:left-2 xl:left-4 lg:top-10",
    anim: "animate-float-slow",
    fromX: -48,
    delay: 0,
  },
  {
    front: {
      title: "Vikram, 29",
      subtitle: "91% vibe · 4 shared spots",
      tag: "Weekend Treks",
      image: "/images/moment-steps.jpg",
    },
    back: {
      title: "Heritage Steps Cafe",
      subtitle: "Trending hangout spot",
      image: "/images/moment-steps.jpg",
    },
    pos: "lg:left-0 xl:left-2 lg:bottom-14",
    anim: "animate-float-reverse",
    fromX: -56,
    delay: 0.05,
  },
  {
    front: {
      title: "Diya, 25",
      subtitle: "94% vibe · 2 shared spots",
      tag: "Night Markets",
      image: "/images/moment-market.jpg",
    },
    back: {
      title: "Bandra Night Bazaar",
      subtitle: "4 shared favorites",
      image: "/images/moment-market.jpg",
    },
    pos: "lg:right-2 xl:right-4 lg:top-12",
    anim: "animate-float-reverse",
    fromX: 48,
    delay: 0.03,
  },
  {
    front: {
      title: "Ishaan, 30",
      subtitle: "89% vibe · 3 shared spots",
      tag: "Rooftop Jazz",
      image: "/images/moment-beach.jpg",
    },
    back: {
      title: "Jaipur Rooftop Terrace",
      subtitle: "2 shared favorites",
      image: "/images/moment-split.jpg",
    },
    pos: "lg:right-0 xl:right-2 lg:bottom-12",
    anim: "animate-float-slow",
    fromX: 56,
    delay: 0.08,
  },
];

export function PhoneOrbitShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const screenARef = useRef<HTMLDivElement | null>(null);
  const screenBRef = useRef<HTMLDivElement | null>(null);
  const orbitRingRef = useRef<HTMLDivElement | null>(null);
  const chipWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontFaceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backFaceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeMode, setActiveMode] = useState<"discover" | "places">("discover");
  const [sparkActive, setSparkActive] = useState(false);
  const [likedNaina, setLikedNaina] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const manualOverrideRef = useRef(false);

  // Sync interactive pill toggle with the two phone screens smoothly
  useEffect(() => {
    if (!manualOverrideRef.current || !screenARef.current || !screenBRef.current) return;
    const toPlaces = activeMode === "places";

    gsap.to(screenARef.current, {
      xPercent: toPlaces ? -100 : 0,
      opacity: toPlaces ? 0 : 1,
      duration: 0.55,
      ease: "expo.inOut",
      force3D: true,
    });
    gsap.to(screenBRef.current, {
      xPercent: toPlaces ? 0 : 100,
      opacity: toPlaces ? 1 : 0,
      duration: 0.55,
      ease: "expo.inOut",
      force3D: true,
    });

    frontFaceRefs.current.forEach((front, idx) => {
      const back = backFaceRefs.current[idx];
      if (!front || !back) return;
      if (toPlaces) {
        gsap.to(front, { rotateY: 90, opacity: 0, duration: 0.24, delay: idx * 0.04, ease: "power2.in" });
        gsap.to(back, { rotateY: 0, opacity: 1, duration: 0.28, delay: 0.22 + idx * 0.04, ease: "power2.out" });
      } else {
        gsap.to(back, { rotateY: -90, opacity: 0, duration: 0.22, delay: idx * 0.03, ease: "power2.in" });
        gsap.to(front, { rotateY: 0, opacity: 1, duration: 0.28, delay: 0.2 + idx * 0.03, ease: "power2.out" });
      }
    });
  }, [activeMode]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        if (screenBRef.current) {
          gsap.set(screenBRef.current, { xPercent: 100, opacity: 0 });
        }
        backFaceRefs.current.forEach((back) => {
          if (back) gsap.set(back, { rotateY: -90, opacity: 0 });
        });

        // Subtle continuous rotation of the ambient dashed orbital track
        if (orbitRingRef.current) {
          gsap.to(orbitRingRef.current, {
            rotation: 360,
            duration: 42,
            repeat: -1,
            ease: "none",
            force3D: true,
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1150",
            scrub: 1.15,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (!manualOverrideRef.current) {
                setActiveMode(self.progress > 0.42 ? "places" : "discover");
              }
            },
          },
        });

        // Gentle entrance lift on phone and orbital chips (never clipped or hidden off-edge)
        if (phoneRef.current) {
          tl.fromTo(
            phoneRef.current,
            { y: 42, scale: 0.96 },
            { y: 0, scale: 1, duration: 0.28, ease: "power3.out", force3D: true },
            0
          );
        }

        chipWrapRefs.current.forEach((chip, idx) => {
          if (!chip) return;
          const cfg = FLIP_CHIPS[idx];
          tl.fromTo(
            chip,
            { x: cfg?.fromX ?? 0, y: 18, opacity: 0.4, scale: 0.92 },
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.28, ease: "power3.out", force3D: true },
            cfg?.delay ?? 0
          );
        });

        // Mid-scroll transition: slide Screen A -> Screen B and 3D-flip all 4 chips
        if (screenARef.current && screenBRef.current) {
          tl.to(
            screenARef.current,
            { xPercent: -100, opacity: 0, duration: 0.26, ease: "power2.inOut", force3D: true },
            0.38
          ).to(
            screenBRef.current,
            { xPercent: 0, opacity: 1, duration: 0.26, ease: "power2.inOut", force3D: true },
            0.38
          );
        }

        frontFaceRefs.current.forEach((front, idx) => {
          const back = backFaceRefs.current[idx];
          if (!front || !back) return;
          const start = 0.36 + idx * 0.03;
          tl.to(
            front,
            { rotateY: 90, opacity: 0, duration: 0.12, ease: "power2.in" },
            start
          ).to(
            back,
            { rotateY: 0, opacity: 1, duration: 0.14, ease: "power2.out" },
            start + 0.12
          );
        });

        // Soft settle at end of pin
        tl.to(
          stageRef.current,
          { scale: 0.96, opacity: 0.9, duration: 0.18, ease: "power1.inOut", force3D: true },
          0.82
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  function switchTab(mode: "discover" | "places") {
    manualOverrideRef.current = true;
    setActiveMode(mode);
  }

  function triggerQuickReaction(kind: "spark" | "like") {
    if (kind === "like") setLikedNaina((prev) => !prev);
    setSparkActive(true);
    window.setTimeout(() => setSparkActive(false), 750);
  }

  function handleStageMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  }

  return (
    <section
      ref={sectionRef}
      id="experience"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-white via-[#FFF9FA] to-white py-10 sm:py-12"
    >
      <div
        ref={stageRef}
        className="mx-auto flex w-full max-w-[1160px] flex-col items-center px-4 sm:px-6 lg:px-8"
      >
        {/* Crisp Editorial Header + Interactive Switcher */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-wine-200/80 bg-wine-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-wine-600 shadow-xs">
            <Sparkles className="h-3 w-3 text-wine-500" />
            Lifestyle Orbit
          </span>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[34px]">
            Personalized feed around{" "}
            <span className="bg-gradient-to-r from-[#A02A4F] via-[#8B1E41] to-[#C04A6E] bg-clip-text text-transparent">
              real chemistry
            </span>
          </h2>
          <p className="mt-1.5 max-w-lg text-xs text-body sm:text-sm">
            Discover matches who share your favorite coffee spots, playlists, and weekend energy.
          </p>

          {/* Interactive Mode Switcher Pill */}
          <div
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-wine-200/70 bg-white p-1 shadow-sm"
            role="tablist"
            aria-label="Preview mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "discover"}
              onClick={() => switchTab("discover")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                activeMode === "discover"
                  ? "bg-wine-600 text-white shadow-sm"
                  : "text-body hover:text-wine-600"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Discover Feed
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "places"}
              onClick={() => switchTab("places")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                activeMode === "places"
                  ? "bg-wine-600 text-white shadow-sm"
                  : "text-body hover:text-wine-600"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              Shared Places
            </button>
          </div>
        </div>

        {/* Orbital Stage — Sized cleanly so entire stage + 4 cards fit inside 1 viewport */}
        <div className="relative mt-6 flex w-full max-w-[1060px] items-center justify-center py-4">
          {/* Glowing Layered Backdrop + Rotating Orbital Ring */}
          <div
            className="pointer-events-none absolute inset-y-2 mx-auto w-[92%] max-w-[600px] overflow-hidden rounded-[36px] border border-wine-200/60 bg-gradient-to-br from-[#FDF2F5] via-[#F9E8EE] to-[#F6DCE5] shadow-[0_30px_90px_rgba(139,30,65,0.09)]"
            aria-hidden="true"
          >
            {/* Soft Radial Glows */}
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#C04A6E]/15 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#8B1E41]/12 blur-3xl" />
            <div className="absolute inset-5 rounded-[28px] border border-white/70 bg-white/45 backdrop-blur-xs" />

            {/* Rotating Orbit Ring + Orbiting Accent Dots */}
            <div
              ref={orbitRingRef}
              className="will-change-transform absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-wine-300/65"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-wine-500 shadow-[0_0_12px_rgba(160,42,79,0.65)]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#F2B84B] shadow-[0_0_10px_rgba(242,184,75,0.75)]" />
              <span className="absolute left-[-5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#43A982]" />
            </div>

            {/* Inner Pulsing Radar Ring */}
            <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-wine-300/35" />
          </div>

          {/* 4 Orbital Flipping Chips — Positioned cleanly inside stage bounds */}
          {FLIP_CHIPS.map((chip, idx) => (
            <div
              key={chip.front.title}
              ref={(el) => {
                chipWrapRefs.current[idx] = el;
              }}
              className={`${chip.pos} ${chip.anim} absolute z-20 hidden lg:block`}
              style={{ perspective: "900px", transformStyle: "preserve-3d" }}
            >
              <div
                className="relative flex items-center justify-center transition-transform duration-300 ease-out hover:scale-105"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front Face: Match Card Chip */}
                <div
                  ref={(el) => {
                    frontFaceRefs.current[idx] = el;
                  }}
                  style={{ backfaceVisibility: "hidden" }}
                  className="will-change-transform flex items-center gap-3 rounded-2xl border border-wine-200/80 bg-white/95 px-3.5 py-2.5 shadow-[0_18px_45px_rgba(58,12,27,0.1)] backdrop-blur-md"
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-wine-200">
                    <Image
                      src={chip.front.image}
                      alt={chip.front.title}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2F9F7D]" />
                  </div>
                  <div className="pr-1 leading-tight">
                    <div className="flex items-center gap-1">
                      <p className="whitespace-nowrap text-[13px] font-bold text-ink">
                        {chip.front.title}
                      </p>
                      <BadgeCheck className="h-3.5 w-3.5 fill-[#3B82F6] text-white" />
                    </div>
                    <p className="mt-0.5 whitespace-nowrap text-[11px] font-semibold text-wine-500">
                      {chip.front.subtitle}
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-wine-50 px-2 py-0.5 text-[9.5px] font-semibold text-wine-600">
                      {chip.front.tag}
                    </span>
                  </div>
                </div>

                {/* Back Face: Shared Place Card */}
                <div
                  ref={(el) => {
                    backFaceRefs.current[idx] = el;
                  }}
                  className="will-change-transform absolute overflow-hidden rounded-2xl border border-wine-200/80 bg-white/95 p-2 shadow-[0_20px_50px_rgba(58,12,27,0.14)] backdrop-blur-md"
                  style={{ width: "194px", backfaceVisibility: "hidden" }}
                >
                  <div className="relative h-20 w-full overflow-hidden rounded-xl">
                    <Image
                      src={chip.back.image}
                      alt={chip.back.title}
                      fill
                      sizes="194px"
                      className="object-cover"
                    />
                    <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-sm">
                      <MapPin className="h-2.5 w-2.5 text-[#F6E2E8]" />
                      Hangout
                    </span>
                  </div>
                  <div className="px-1 pt-2 leading-tight">
                    <p className="truncate text-xs font-bold text-ink">
                      {chip.back.title}
                    </p>
                    <p className="mt-0.5 text-[10px] font-medium text-wine-500">
                      {chip.back.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Center White iPhone Mockup with Subtle 3D Mouse Tilt */}
          <div
            ref={phoneRef}
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="will-change-transform relative z-10 flex h-[535px] w-[274px] flex-col justify-between rounded-[38px] border-[7px] border-[#1B1218] bg-white p-2.5 shadow-[0_28px_75px_rgba(58,12,27,0.22)] transition-transform duration-300 ease-out"
          >
            <div>
              <div className="flex items-center justify-between px-3 text-[10.5px] font-semibold text-ink">
                <span>09:41</span>
                <span className="h-3.5 w-16 rounded-full bg-[#1B1218]" />
                <span className="text-[10px] text-body">5G</span>
              </div>

              <div className="mt-2 flex items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => switchTab("discover")}
                  aria-label="Discover screen"
                  className={`inline-flex h-6 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
                    activeMode === "discover"
                      ? "bg-wine-100 text-wine-600"
                      : "text-body hover:text-wine-600"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => switchTab("places")}
                  aria-label="Shared places screen"
                  className={`inline-flex h-6 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
                    activeMode === "places"
                      ? "bg-wine-100 text-wine-600"
                      : "text-body hover:text-wine-600"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Dual-Screen Slide Container */}
            <div className="relative my-2 flex-1 overflow-hidden rounded-[24px] bg-wine-50">
              {/* SCREEN A: Naina, 26 */}
              <div ref={screenARef} className="will-change-transform absolute inset-0">
                <Image
                  src="/images/phone-portrait.jpg"
                  alt="Naina 26"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/90 via-[#1A0710]/15 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Live Match Score Badge */}
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#43A982]" />
                  96% Lifestyle Match
                </div>

                {/* Sparkle feedback overlay on click */}
                {sparkActive ? (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="animate-message-pop flex items-center gap-1.5 rounded-full bg-wine-600/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                      <Heart className="h-3.5 w-3.5 fill-current" />
                      {likedNaina ? "Liked Naina!" : "Spark Sent!"}
                    </div>
                  </div>
                ) : null}

                {/* Interactive Action Buttons */}
                <div className="absolute right-2.5 top-[54%] flex -translate-y-1/2 flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => triggerQuickReaction("spark")}
                    aria-label="Send Spark"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow transition hover:scale-110 active:scale-95"
                  >
                    <Zap className="h-3.5 w-3.5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerQuickReaction("like")}
                    aria-label="Like Profile"
                    className={`flex h-8 w-8 items-center justify-center rounded-full shadow transition hover:scale-110 active:scale-95 ${
                      likedNaina
                        ? "bg-wine-500 text-white"
                        : "bg-white text-wine-500"
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${likedNaina ? "fill-current" : ""}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab("places")}
                    aria-label="See shared places"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow transition hover:scale-110 active:scale-95"
                  >
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[17px] font-bold">Naina, 26</span>
                    <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
                  </div>
                  <p className="text-[10.5px] text-white/85">
                    Visual Stylist · 2 km away
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {["Bandra West", "Art", "Coffee"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/25 bg-white/15 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* SCREEN B: Trending Places + Nearby Users */}
              <div
                ref={screenBRef}
                className="will-change-transform absolute inset-0 flex flex-col gap-2 bg-white p-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-ink">Trending Places</p>
                  <span className="rounded-full bg-wine-50 px-2 py-0.5 text-[9px] font-bold text-wine-600">
                    Live Nearby
                  </span>
                </div>

                <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/moment-beach.jpg"
                    alt="Sunset Beach Cove"
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(58,12,27,0.84) 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 text-white">
                    <p className="text-xs font-bold">Sunset Beach Cove</p>
                    <p className="flex items-center gap-1 text-[9.5px] text-wine-200">
                      <MapPin className="h-2.5 w-2.5" /> 4 common matches here
                    </p>
                  </div>
                </div>

                <p className="text-[11px] font-bold text-ink">Nearby Users</p>
                <div className="grid flex-1 grid-cols-2 gap-2 overflow-hidden">
                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src="/images/moment-steps.jpg"
                      alt="Kavya"
                      fill
                      sizes="110px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2 text-white">
                      <p className="text-[10.5px] font-bold">Kavya</p>
                      <p className="text-[8.5px] text-white/80">500m away</p>
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src="/images/moment-market.jpg"
                      alt="Siddharth"
                      fill
                      sizes="110px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2 text-white">
                      <p className="text-[10.5px] font-bold">Siddharth</p>
                      <p className="text-[8.5px] text-white/80">500m away</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Tab Bar with Real Bloom Logo */}
            <div className="flex flex-col items-center gap-1.5 pt-0.5">
              <div className="flex w-full items-center justify-around px-4">
                <button
                  type="button"
                  onClick={() => switchTab("discover")}
                  aria-label="Profile tab"
                  className="text-zinc-400 transition hover:text-wine-500"
                >
                  <User className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => switchTab("discover")}
                  aria-label="Bloom feed tab"
                  className="rounded-full p-1 transition hover:scale-110"
                >
                  <BloomLogo className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => switchTab("places")}
                  aria-label="Places and messages tab"
                  className="relative text-zinc-400 transition hover:text-wine-500"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-wine-500" />
                </button>
              </div>
              <div className="h-1 w-20 rounded-full bg-zinc-300" />
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Chip Row */}
        <div className="mt-4 flex w-full gap-3 overflow-x-auto pb-2 lg:hidden">
          {FLIP_CHIPS.map((chip) => (
            <div
              key={`mob-${chip.front.title}`}
              className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-wine-200/70 bg-white px-3 py-2 shadow-sm"
            >
              <div className="relative h-8 w-8 overflow-hidden rounded-full">
                <Image
                  src={chip.front.image}
                  alt={chip.front.title}
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-ink">{chip.front.title}</p>
                <p className="text-[10px] font-medium text-wine-500">
                  {chip.front.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
