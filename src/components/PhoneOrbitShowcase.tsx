"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BadgeCheck,
  MapPin,
  Send,
  Star,
  Zap,
} from "lucide-react";
import { Chip } from "@/components/Chip";
import { PhoneMockup } from "@/components/PhoneMockup";

gsap.registerPlugin(ScrollTrigger);

const USER_CHIPS = [
  {
    name: "Sana 24",
    subtitle: "1 common places",
    image: "/images/moment-split.jpg",
    pos: "lg:-left-56 lg:top-16",
    side: "left" as const,
    anim: "animate-float-slow",
  },
  {
    name: "Vikram 29",
    subtitle: "2 common places",
    image: "/images/moment-steps.jpg",
    pos: "lg:-left-52 lg:bottom-20",
    side: "left" as const,
    anim: "animate-float-reverse",
  },
  {
    name: "Diya 25",
    subtitle: "4 common places",
    image: "/images/moment-market.jpg",
    pos: "lg:-right-56 lg:top-20",
    side: "right" as const,
    anim: "animate-float-reverse",
  },
  {
    name: "Ishaan 30",
    subtitle: "4 common places",
    image: "/images/moment-beach.jpg",
    pos: "lg:-right-52 lg:bottom-16",
    side: "right" as const,
    anim: "animate-float-slow",
  },
];

const PLACE_CHIPS = [
  {
    name: "Sunset Beach Cove",
    subtitle: "3 common places",
    image: "/images/moment-beach.jpg",
    pos: "lg:-left-60 lg:top-16",
    anim: "animate-float-slow",
  },
  {
    name: "Heritage Steps Cafe",
    subtitle: "4 common places",
    image: "/images/moment-steps.jpg",
    pos: "lg:-left-56 lg:bottom-20",
    anim: "animate-float-reverse",
  },
  {
    name: "Bandra Night Bazaar",
    subtitle: "1 common places",
    image: "/images/moment-market.jpg",
    pos: "lg:-right-60 lg:top-20",
    anim: "animate-float-reverse",
  },
  {
    name: "Jaipur Rooftop Terrace",
    subtitle: "2 common places",
    image: "/images/moment-split.jpg",
    pos: "lg:-right-56 lg:bottom-16",
    anim: "animate-float-slow",
  },
];

export function PhoneOrbitShowcase() {
  const [screen, setScreen] = useState<"discover" | "places">("discover");
  const [manualLocked, setManualLocked] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const phoneWrapRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1400",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (manualLocked) return;
              const nextScreen = self.progress >= 0.45 ? "places" : "discover";
              setScreen((prev) => (prev === nextScreen ? prev : nextScreen));
            },
          },
        });

        if (phoneWrapRef.current) {
          tl.fromTo(
            phoneWrapRef.current,
            { y: 110, opacity: 0.25 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
            0
          );
        }

        chipRefs.current.forEach((chip, idx) => {
          if (!chip) return;
          const fromX = idx < 2 ? -70 : 70;
          tl.fromTo(
            chip,
            { x: fromX, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
            idx * 0.05
          );
        });

        // Chip flip at 40-60%
        chipRefs.current.forEach((chip) => {
          if (!chip) return;
          tl.to(chip, { rotateY: 90, duration: 0.12, ease: "power1.in" }, 0.42).to(
            chip,
            { rotateY: 0, duration: 0.14, ease: "power1.out" },
            0.54
          );
        });

        // End scene subtle scale down
        tl.to(
          stageRef.current,
          { scale: 0.94, opacity: 0.85, duration: 0.25 },
          0.82
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [manualLocked]);

  function handleTabClick(next: "discover" | "places") {
    setManualLocked(true);
    setScreen(next);
  }

  const activeChips = screen === "discover" ? USER_CHIPS : PLACE_CHIPS;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-20"
    >
      <div
        ref={stageRef}
        className="mx-auto flex max-w-[1200px] flex-col items-center px-4 sm:px-6 lg:px-8"
      >
        <p className="max-w-md text-center text-sm font-medium text-body dark:text-wine-200/90">
          Personalized feed to match people with similar lifestyle.
        </p>

        {/* Quick interactive toggle (keeps manual control synced too) */}
        <div className="mt-4 inline-flex rounded-full border border-wine-200 bg-wine-50 p-1 dark:border-wine-400/25 dark:bg-[#260A14]">
          <button
            type="button"
            onClick={() => handleTabClick("discover")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              screen === "discover"
                ? "bg-wine-gradient text-white shadow-xs"
                : "text-body hover:text-wine-500 dark:text-wine-200"
            }`}
          >
            Discover Feed
          </button>
          <button
            type="button"
            onClick={() => handleTabClick("places")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              screen === "places"
                ? "bg-wine-gradient text-white shadow-xs"
                : "text-body hover:text-wine-500 dark:text-wine-200"
            }`}
          >
            Trending Places
          </button>
        </div>

        {/* Large Wine-100 Container + Lighter Wine-50 Inner Panel */}
        <div className="relative mt-8 flex w-full max-w-[740px] items-center justify-center rounded-[32px] bg-wine-100 p-6 sm:p-10 dark:bg-[#2A0B16]">
          <div
            className="pointer-events-none absolute inset-6 rounded-[24px] bg-wine-50/70 dark:bg-[#1F0710]/65"
            aria-hidden="true"
          />

          {/* Desktop Floating Chips */}
          <div className="relative flex w-full items-center justify-center">
            {activeChips.map((chip, idx) => (
              <div
                key={`${screen}-${chip.name}`}
                ref={(el) => {
                  chipRefs.current[idx] = el;
                }}
                className={`${chip.anim} ${
                  USER_CHIPS[idx]?.pos ?? ""
                } absolute z-20 hidden lg:block`}
              >
                <Chip
                  image={chip.image}
                  title={chip.name}
                  subtitle={chip.subtitle}
                  shape={screen === "places" ? "landscape" : "circle"}
                />
              </div>
            ))}

            {/* Center PhoneMockup */}
            <div ref={phoneWrapRef} className="relative z-10">
              <PhoneMockup activeTab={screen} onTabChange={handleTabClick}>
                {screen === "discover" ? (
                  <div className="animate-message-pop relative h-full w-full">
                    <Image
                      src="/images/phone-portrait.jpg"
                      alt="Naina, 26"
                      fill
                      sizes="280px"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/85 via-transparent to-transparent"
                      aria-hidden="true"
                    />

                    {/* Right Edge Action Buttons */}
                    <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => handleTabClick("places")}
                        aria-label="Spark Naina"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow transition hover:scale-110"
                      >
                        <Zap className="h-3.5 w-3.5 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabClick("places")}
                        aria-label="Message Naina"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow transition hover:scale-110"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabClick("places")}
                        aria-label="Star Naina"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow transition hover:scale-110"
                      >
                        <Star className="h-3.5 w-3.5 fill-current" />
                      </button>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <div className="flex items-center gap-1.5">
                        <span className="text-lg font-bold">Naina 26</span>
                        <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
                      </div>
                      <p className="text-[11px] text-white/85">
                        2 kilometers away
                      </p>
                      <p className="text-[11px] text-white/85">
                        Visual Stylist in Mumbai
                      </p>
                      <p className="text-[11px] text-white/85">
                        Bandra West • 3 common places
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="animate-message-pop flex h-full flex-col gap-3 overflow-hidden p-3.5 text-left">
                    <p className="text-sm font-bold text-ink dark:text-white">
                      Trending Places
                    </p>

                    <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl">
                      <Image
                        src="/images/moment-beach.jpg"
                        alt="Sunset Beach Cove"
                        fill
                        sizes="260px"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, transparent 30%, rgba(58,12,27,0.85) 100%)",
                        }}
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                        <p className="text-sm font-bold">Sunset Beach Cove</p>
                        <p className="flex items-center gap-1 text-[11px] text-wine-200">
                          <MapPin className="h-3 w-3" /> Hangout • 14 nearby
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold text-ink dark:text-white">
                        Nearby Users
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="overflow-hidden rounded-2xl bg-white shadow-xs dark:bg-[#320C19]">
                          <div className="relative h-24 w-full">
                            <Image
                              src="/images/moment-steps.jpg"
                              alt="Kavya"
                              fill
                              sizes="120px"
                              className="object-cover"
                            />
                          </div>
                          <div className="p-2">
                            <p className="text-xs font-bold text-ink dark:text-white">
                              Kavya
                            </p>
                            <p className="text-[10px] text-wine-500 dark:text-wine-300">
                              500m away
                            </p>
                          </div>
                        </div>
                        <div className="overflow-hidden rounded-2xl bg-white shadow-xs dark:bg-[#320C19]">
                          <div className="relative h-24 w-full">
                            <Image
                              src="/images/moment-market.jpg"
                              alt="Siddharth"
                              fill
                              sizes="120px"
                              className="object-cover"
                            />
                          </div>
                          <div className="p-2">
                            <p className="text-xs font-bold text-ink dark:text-white">
                              Siddharth
                            </p>
                            <p className="text-[10px] text-wine-500 dark:text-wine-300">
                              500m away
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </PhoneMockup>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Chip Row (< lg) */}
        <div className="mt-6 flex w-full gap-3 overflow-x-auto pb-2 lg:hidden">
          {activeChips.map((chip) => (
            <Chip
              key={`mob-${screen}-${chip.name}`}
              image={chip.image}
              title={chip.name}
              subtitle={chip.subtitle}
              shape={screen === "places" ? "landscape" : "circle"}
              className="shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
