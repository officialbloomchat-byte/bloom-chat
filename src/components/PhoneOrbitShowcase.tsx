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
  User,
  X,
  Zap,
} from "lucide-react";
import { BloomLogo } from "@/components/BloomLogo";

gsap.registerPlugin(ScrollTrigger);

const DECK_PROFILES = [
  {
    name: "Naina",
    age: 26,
    role: "Visual Stylist · Bandra West",
    distance: "2 km away",
    matchScore: "96%",
    tags: ["Indie Coffee", "Art Shows", "Vinyl"],
    image: "/images/phone-portrait.jpg",
  },
  {
    name: "Sana",
    age: 24,
    role: "Product Designer · Indiranagar",
    distance: "1.4 km away",
    matchScore: "94%",
    tags: ["Bookstores", "Sunset Runs", "Jazz"],
    image: "/images/moment-split.jpg",
  },
  {
    name: "Diya",
    age: 25,
    role: "Photographer · Colaba",
    distance: "3.1 km away",
    matchScore: "92%",
    tags: ["Night Markets", "Film", "Espresso"],
    image: "/images/moment-market.jpg",
  },
];

const FLIP_CHIPS = [
  {
    front: {
      title: "Sana, 24",
      subtitle: "2 shared spots · Indiranagar",
      tag: "Art & Coffee",
      image: "/images/moment-split.jpg",
    },
    back: {
      title: "Sunset Beach Cove",
      subtitle: "3 mutual spots nearby",
      image: "/images/moment-beach.jpg",
    },
    pos: "lg:left-2 xl:left-4 lg:top-10",
    fromX: -32,
  },
  {
    front: {
      title: "Vikram, 29",
      subtitle: "4 shared spots · Koregaon",
      tag: "Weekend Treks",
      image: "/images/moment-steps.jpg",
    },
    back: {
      title: "Heritage Steps Cafe",
      subtitle: "Popular Saturday meetup",
      image: "/images/moment-steps.jpg",
    },
    pos: "lg:left-0 xl:left-2 lg:bottom-12",
    fromX: -38,
  },
  {
    front: {
      title: "Diya, 25",
      subtitle: "2 shared spots · Colaba",
      tag: "Night Markets",
      image: "/images/moment-market.jpg",
    },
    back: {
      title: "Bandra Night Bazaar",
      subtitle: "4 shared favorites",
      image: "/images/moment-market.jpg",
    },
    pos: "lg:right-2 xl:right-4 lg:top-12",
    fromX: 32,
  },
  {
    front: {
      title: "Ishaan, 30",
      subtitle: "3 shared spots · Jaipur",
      tag: "Rooftop Jazz",
      image: "/images/moment-beach.jpg",
    },
    back: {
      title: "Jaipur Rooftop Terrace",
      subtitle: "2 shared favorites",
      image: "/images/moment-split.jpg",
    },
    pos: "lg:right-0 xl:right-2 lg:bottom-10",
    fromX: 38,
  },
];

export function PhoneOrbitShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);
  const screenARef = useRef<HTMLDivElement | null>(null);
  const screenBRef = useRef<HTMLDivElement | null>(null);
  const chipWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontFaceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backFaceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeMode, setActiveMode] = useState<"discover" | "places">("discover");
  const [deckIndex, setDeckIndex] = useState(0);
  const [reactionLabel, setReactionLabel] = useState<string | null>(null);
  const [selectedChip, setSelectedChip] = useState<number | null>(null);
  const manualOverrideRef = useRef(false);
  const lastScrollModeRef = useRef<"discover" | "places">("discover");

  const currentCard = DECK_PROFILES[deckIndex % DECK_PROFILES.length];

  // Smooth interactive tab transition
  useEffect(() => {
    if (!manualOverrideRef.current || !screenARef.current || !screenBRef.current) return;
    const toPlaces = activeMode === "places";

    gsap.to(screenARef.current, {
      xPercent: toPlaces ? -100 : 0,
      opacity: toPlaces ? 0 : 1,
      duration: 0.42,
      ease: "power3.out",
      force3D: true,
    });
    gsap.to(screenBRef.current, {
      xPercent: toPlaces ? 0 : 100,
      opacity: toPlaces ? 1 : 0,
      duration: 0.42,
      ease: "power3.out",
      force3D: true,
    });

    frontFaceRefs.current.forEach((front, idx) => {
      const back = backFaceRefs.current[idx];
      if (!front || !back) return;
      if (toPlaces) {
        gsap.to(front, { rotateY: 90, opacity: 0, duration: 0.18, delay: idx * 0.03, ease: "power2.in" });
        gsap.to(back, { rotateY: 0, opacity: 1, duration: 0.22, delay: 0.16 + idx * 0.03, ease: "power2.out" });
      } else {
        gsap.to(back, { rotateY: -90, opacity: 0, duration: 0.18, delay: idx * 0.02, ease: "power2.in" });
        gsap.to(front, { rotateY: 0, opacity: 1, duration: 0.22, delay: 0.15 + idx * 0.02, ease: "power2.out" });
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

        // Fast, zero-lag scroll choreography (short 480px pin + 0.35s responsive scrub)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=480",
            scrub: 0.35,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (manualOverrideRef.current) return;
              const nextMode = self.progress > 0.48 ? "places" : "discover";
              if (nextMode !== lastScrollModeRef.current) {
                lastScrollModeRef.current = nextMode;
                setActiveMode(nextMode);
              }
            },
          },
        });

        if (phoneRef.current) {
          tl.fromTo(
            phoneRef.current,
            { y: 18, scale: 0.985 },
            { y: 0, scale: 1, duration: 0.25, ease: "power2.out", force3D: true },
            0
          );
        }

        chipWrapRefs.current.forEach((chip, idx) => {
          if (!chip) return;
          const cfg = FLIP_CHIPS[idx];
          tl.fromTo(
            chip,
            { x: cfg?.fromX ?? 0, y: 10, opacity: 0.85 },
            { x: 0, y: 0, opacity: 1, duration: 0.28, ease: "power2.out", force3D: true },
            0
          );
        });

        if (screenARef.current && screenBRef.current) {
          tl.to(
            screenARef.current,
            { xPercent: -100, opacity: 0, duration: 0.32, ease: "power2.inOut", force3D: true },
            0.35
          ).to(
            screenBRef.current,
            { xPercent: 0, opacity: 1, duration: 0.32, ease: "power2.inOut", force3D: true },
            0.35
          );
        }

        frontFaceRefs.current.forEach((front, idx) => {
          const back = backFaceRefs.current[idx];
          if (!front || !back) return;
          const start = 0.34 + idx * 0.03;
          tl.to(
            front,
            { rotateY: 90, opacity: 0, duration: 0.14, ease: "power2.in" },
            start
          ).to(
            back,
            { rotateY: 0, opacity: 1, duration: 0.16, ease: "power2.out" },
            start + 0.14
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  function switchTab(mode: "discover" | "places") {
    manualOverrideRef.current = true;
    setActiveMode(mode);
  }

  function handleSwipeAction(action: "pass" | "spark" | "like") {
    if (!cardStageRef.current) {
      setDeckIndex((prev) => (prev + 1) % DECK_PROFILES.length);
      return;
    }
    const label =
      action === "like"
        ? `Liked ${currentCard.name}`
        : action === "spark"
        ? `Sparked ${currentCard.name}`
        : null;
    if (label) {
      setReactionLabel(label);
      window.setTimeout(() => setReactionLabel(null), 850);
    }

    const dir = action === "pass" ? -1 : 1;
    gsap.to(cardStageRef.current, {
      x: dir * 130,
      rotate: dir * 9,
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
      force3D: true,
      onComplete: () => {
        setDeckIndex((prev) => (prev + 1) % DECK_PROFILES.length);
        if (!cardStageRef.current) return;
        gsap.fromTo(
          cardStageRef.current,
          { x: -dir * 40, rotate: 0, scale: 0.94, opacity: 0 },
          { x: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.28, ease: "power3.out", force3D: true }
        );
      },
    });
  }

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative flex min-h-screen items-center overflow-hidden bg-white py-8 sm:py-10"
    >
      <div
        ref={stageRef}
        className="mx-auto flex w-full max-w-[1140px] flex-col items-center px-4 sm:px-6 lg:px-8"
      >
        {/* Developer-crafted clean editorial header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-wine-200/80 bg-wine-50 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-wine-600">
            <span className="h-1.5 w-1.5 rounded-full bg-wine-500" />
            Live Feed Preview
          </div>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[34px]">
            Swipe less. Meet around real plans.
          </h2>
          <p className="mt-1.5 max-w-md text-xs text-body sm:text-sm">
            Try the interactive deck inside the phone or toggle between profiles and shared neighborhood hangouts.
          </p>

          {/* Interactive Switcher Pill */}
          <div
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-wine-200/75 bg-wine-50/70 p-1"
            role="tablist"
            aria-label="Preview mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "discover"}
              onClick={() => switchTab("discover")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                activeMode === "discover"
                  ? "bg-wine-600 text-white shadow-xs"
                  : "text-body hover:text-wine-600"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Profiles Deck
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "places"}
              onClick={() => switchTab("places")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                activeMode === "places"
                  ? "bg-wine-600 text-white shadow-xs"
                  : "text-body hover:text-wine-600"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              Shared Hangouts
            </button>
          </div>
        </div>

        {/* Clean Architectural Stage — Zero heavy blur filters for 60fps scroll */}
        <div className="relative mt-5 flex w-full max-w-[1040px] items-center justify-center py-4">
          {/* Lightweight CSS Gradient + Architectural Grid Dots Backdrop */}
          <div
            className="pointer-events-none absolute inset-y-2 mx-auto w-[92%] max-w-[590px] overflow-hidden rounded-[34px] border border-wine-200/70"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, #FBF1F4 0%, #F6E2E8 60%, #F1D4DE 100%)",
              boxShadow: "0 24px 64px rgba(139, 30, 65, 0.08)",
            }}
            aria-hidden="true"
          >
            {/* Subtle dot pattern */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(#C04A6E 0.85px, transparent 0.85px)",
                backgroundSize: "20px 20px",
              }}
            />
            <div className="absolute inset-5 rounded-[26px] border border-white/80 bg-white/55" />
          </div>

          {/* 4 Interactive Side Cards */}
          {FLIP_CHIPS.map((chip, idx) => {
            const isSelected = selectedChip === idx;
            return (
              <div
                key={chip.front.title}
                ref={(el) => {
                  chipWrapRefs.current[idx] = el;
                }}
                className={`${chip.pos} absolute z-20 hidden lg:block`}
                style={{ perspective: "900px", transformStyle: "preserve-3d" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedChip(idx);
                    if (activeMode === "discover") {
                      setDeckIndex(idx % DECK_PROFILES.length);
                    }
                  }}
                  className="relative flex cursor-pointer items-center justify-center text-left transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.03]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front Face: User Card */}
                  <div
                    ref={(el) => {
                      frontFaceRefs.current[idx] = el;
                    }}
                    style={{ backfaceVisibility: "hidden" }}
                    className={`will-change-transform flex items-center gap-3 rounded-2xl border bg-white px-3.5 py-2.5 shadow-[0_14px_34px_rgba(27,18,24,0.08)] transition-colors ${
                      isSelected ? "border-wine-500 ring-2 ring-wine-200" : "border-wine-200/80"
                    }`}
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-wine-100">
                      <Image
                        src={chip.front.image}
                        alt={chip.front.title}
                        fill
                        sizes="40px"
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
                      <p className="mt-0.5 whitespace-nowrap text-[10.5px] font-semibold text-wine-500">
                        {chip.front.subtitle}
                      </p>
                      <span className="mt-1 inline-block rounded-full bg-wine-50 px-2 py-0.5 text-[9.5px] font-semibold text-wine-600">
                        {chip.front.tag}
                      </span>
                    </div>
                  </div>

                  {/* Back Face: Place Card */}
                  <div
                    ref={(el) => {
                      backFaceRefs.current[idx] = el;
                    }}
                    className="will-change-transform absolute overflow-hidden rounded-2xl border border-wine-200/80 bg-white p-2 shadow-[0_16px_38px_rgba(27,18,24,0.12)]"
                    style={{ width: "190px", backfaceVisibility: "hidden" }}
                  >
                    <div className="relative h-20 w-full overflow-hidden rounded-xl">
                      <Image
                        src={chip.back.image}
                        alt={chip.back.title}
                        fill
                        sizes="190px"
                        className="object-cover"
                      />
                      <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-semibold text-white">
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
                </button>
              </div>
            );
          })}

          {/* Center White iPhone Mockup */}
          <div
            ref={phoneRef}
            className="will-change-transform relative z-10 flex h-[535px] w-[274px] flex-col justify-between rounded-[38px] border-[7px] border-[#1B1218] bg-white p-2.5 shadow-[0_24px_64px_rgba(27,18,24,0.18)]"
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
                  aria-label="Profiles deck screen"
                  className={`inline-flex h-6 w-8 items-center justify-center rounded-full transition-colors duration-200 ${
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
                  aria-label="Shared hangouts screen"
                  className={`inline-flex h-6 w-8 items-center justify-center rounded-full transition-colors duration-200 ${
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
              {/* SCREEN A: Interactive Multi-Card Deck */}
              <div ref={screenARef} className="will-change-transform absolute inset-0 p-1">
                {/* Subtle stacked card edge underneath */}
                <div className="absolute inset-x-3 bottom-1 top-3 rounded-[20px] bg-wine-200/60" />

                <div
                  ref={cardStageRef}
                  className="will-change-transform relative h-full w-full overflow-hidden rounded-[20px] bg-[#1A0710] shadow-md"
                >
                  <Image
                    src={currentCard.image}
                    alt={`${currentCard.name}, ${currentCard.age}`}
                    fill
                    sizes="250px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/92 via-[#1A0710]/15 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top status pill + card counter */}
                  <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[9.5px] font-bold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#43A982]" />
                      {currentCard.matchScore} Match
                    </span>
                    <span className="rounded-full bg-black/45 px-2 py-0.5 text-[9px] font-semibold text-white/90">
                      {(deckIndex % DECK_PROFILES.length) + 1}/{DECK_PROFILES.length}
                    </span>
                  </div>

                  {/* Swipe reaction toast */}
                  {reactionLabel ? (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="animate-message-pop flex items-center gap-1.5 rounded-full bg-wine-600/95 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg">
                        <Heart className="h-3.5 w-3.5 fill-current" />
                        {reactionLabel}
                      </div>
                    </div>
                  ) : null}

                  {/* Profile Info + Real Swipe Buttons */}
                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[17px] font-bold">
                        {currentCard.name}, {currentCard.age}
                      </span>
                      <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
                    </div>
                    <p className="text-[10px] text-white/85">
                      {currentCard.role} · {currentCard.distance}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {currentCard.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/20 bg-white/15 px-2 py-0.5 text-[8.5px] font-semibold text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Interactive Swipe Controls */}
                    <div className="mt-3 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleSwipeAction("pass")}
                        aria-label="Pass profile"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white transition hover:scale-110 active:scale-95"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwipeAction("spark")}
                        aria-label="Send spark"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-wine-600 shadow transition hover:scale-110 active:scale-95"
                      >
                        <Zap className="h-4 w-4 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwipeAction("like")}
                        aria-label="Like profile"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-wine-500 text-white shadow transition hover:scale-110 active:scale-95"
                      >
                        <Heart className="h-4 w-4 fill-current" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* SCREEN B: Trending Places + Nearby Users */}
              <div
                ref={screenBRef}
                className="will-change-transform absolute inset-0 flex flex-col gap-2 bg-white p-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-ink">Shared Hangouts</p>
                  <span className="rounded-full bg-wine-50 px-2 py-0.5 text-[9px] font-bold text-wine-600">
                    Mumbai · Live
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

                <p className="text-[11px] font-bold text-ink">Nearby Members</p>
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
