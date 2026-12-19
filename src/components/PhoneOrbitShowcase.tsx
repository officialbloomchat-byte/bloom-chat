"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BloomLogo } from "@/components/BloomLogo";
import {
  BadgeCheck,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  Send,
  Star,
  User,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FLIP_CHIPS = [
  {
    front: {
      title: "Sana 24",
      subtitle: "1 common places",
      image: "/images/moment-split.jpg",
    },
    back: {
      title: "Sunset Beach Cove",
      subtitle: "3 common places",
      image: "/images/moment-beach.jpg",
    },
    pos: "lg:-left-10 lg:top-16",
    anim: "animate-float-slow",
    fromX: -80,
  },
  {
    front: {
      title: "Vikram 29",
      subtitle: "4 common places",
      image: "/images/moment-steps.jpg",
    },
    back: {
      title: "Heritage Steps Cafe",
      subtitle: "1 common places",
      image: "/images/moment-steps.jpg",
    },
    pos: "lg:-left-14 lg:bottom-20",
    anim: "animate-float-reverse",
    fromX: -90,
  },
  {
    front: {
      title: "Diya 25",
      subtitle: "2 common places",
      image: "/images/moment-market.jpg",
    },
    back: {
      title: "Bandra Night Bazaar",
      subtitle: "4 common places",
      image: "/images/moment-market.jpg",
    },
    pos: "lg:-right-10 lg:top-20",
    anim: "animate-float-reverse",
    fromX: 80,
  },
  {
    front: {
      title: "Ishaan 30",
      subtitle: "4 common places",
      image: "/images/moment-beach.jpg",
    },
    back: {
      title: "Jaipur Rooftop Terrace",
      subtitle: "2 common places",
      image: "/images/moment-split.jpg",
    },
    pos: "lg:-right-14 lg:bottom-16",
    anim: "animate-float-slow",
    fromX: 90,
  },
];

export function PhoneOrbitShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const screenARef = useRef<HTMLDivElement | null>(null);
  const screenBRef = useRef<HTMLDivElement | null>(null);
  const tabDiscoverRef = useRef<HTMLSpanElement | null>(null);
  const tabPlacesRef = useRef<HTMLSpanElement | null>(null);
  const chipWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontFaceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backFaceRefs = useRef<(HTMLDivElement | null)[]>([]);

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

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1400",
            scrub: 1.25,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 0-35%: Phone rises and chips fly in from sides
        if (phoneRef.current) {
          tl.fromTo(
            phoneRef.current,
            { y: 120, opacity: 0.2 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
            0
          );
        }

        chipWrapRefs.current.forEach((chip, idx) => {
          if (!chip) return;
          tl.fromTo(
            chip,
            { x: FLIP_CHIPS[idx]?.fromX ?? 0, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.32, ease: "power2.out" },
            idx * 0.04
          );
        });

        // 40-60%: Screen A slides left, Screen B slides in from right
        if (screenARef.current && screenBRef.current) {
          tl.to(
            screenARef.current,
            { xPercent: -100, opacity: 0, duration: 0.22, ease: "power2.inOut" },
            0.4
          ).to(
            screenBRef.current,
            { xPercent: 0, opacity: 1, duration: 0.22, ease: "power2.inOut" },
            0.4
          );
        }

        if (tabDiscoverRef.current && tabPlacesRef.current) {
          tl.to(
            tabDiscoverRef.current,
            { backgroundColor: "transparent", color: "#6E6168", duration: 0.1 },
            0.44
          ).to(
            tabPlacesRef.current,
            { backgroundColor: "#F6E2E8", color: "#A02A4F", duration: 0.1 },
            0.44
          );
        }

        // Clean 0->90 / -90->0 flip with zero mirrored text
        frontFaceRefs.current.forEach((front, idx) => {
          const back = backFaceRefs.current[idx];
          if (!front || !back) return;
          const start = 0.4 + idx * 0.02;
          tl.to(
            front,
            { rotateY: 90, opacity: 0, duration: 0.11, ease: "power1.in" },
            start
          ).to(
            back,
            { rotateY: 0, opacity: 1, duration: 0.12, ease: "power1.out" },
            start + 0.11
          );
        });

        // 78-100%: Stage subtly scales down as section ends
        tl.to(
          stageRef.current,
          { scale: 0.92, opacity: 0.78, duration: 0.22, ease: "power1.in" },
          0.78
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-12 sm:py-16"
    >
      <div
        ref={stageRef}
        className="mx-auto flex max-w-[1140px] flex-col items-center px-4 sm:px-6 lg:px-8"
      >
        <p className="max-w-md text-center text-xs text-body sm:text-sm">
          Personalized feed to match people with similar lifestyle.
        </p>

        {/* Stage wide enough so chips float cleanly in white space outside pink box */}
        <div className="relative mt-8 flex w-full max-w-[1040px] items-center justify-center">
          {/* Wine-100 Rounded Container Behind Center Phone */}
          <div
            className="pointer-events-none absolute inset-y-4 mx-auto w-[92%] max-w-[580px] rounded-[32px] bg-wine-100/75"
            aria-hidden="true"
          >
            <div className="absolute inset-6 rounded-[24px] bg-wine-50/85" />
          </div>

          {/* 4 Floating Chips Outside Pink Container (Desktop) */}
          {FLIP_CHIPS.map((chip, idx) => (
            <div
              key={chip.front.title}
              ref={(el) => {
                chipWrapRefs.current[idx] = el;
              }}
              className={`${chip.pos} ${chip.anim} absolute z-20 hidden lg:block`}
              style={{ perspective: "900px", transformStyle: "preserve-3d" }}
            >
              <div className="relative flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
                {/* Front Face: User Chip */}
                <div
                  ref={(el) => {
                    frontFaceRefs.current[idx] = el;
                  }}
                  style={{ backfaceVisibility: "hidden" }}
                  className="will-change-transform flex items-center gap-3 rounded-full border border-wine-200/70 bg-white px-3.5 py-2 shadow-[0_20px_60px_rgba(27,18,24,0.08)]"
                >
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={chip.front.image}
                      alt={chip.front.title}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="pr-1 leading-tight">
                    <p className="whitespace-nowrap text-sm font-bold text-ink">
                      {chip.front.title}
                    </p>
                    <p className="whitespace-nowrap text-[11px] text-wine-300">
                      {chip.front.subtitle}
                    </p>
                  </div>
                </div>

                {/* Back Face: Place Card with Landscape Photo on Top */}
                <div
                  ref={(el) => {
                    backFaceRefs.current[idx] = el;
                  }}
                  className="will-change-transform absolute overflow-hidden rounded-2xl border border-wine-200/70 bg-white p-2 shadow-[0_20px_60px_rgba(27,18,24,0.1)]"
                  style={{ width: "188px", backfaceVisibility: "hidden" }}
                >
                  <div className="relative h-20 w-full overflow-hidden rounded-xl">
                    <Image
                      src={chip.back.image}
                      alt={chip.back.title}
                      fill
                      sizes="188px"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-1 pt-2 leading-tight">
                    <p className="truncate text-xs font-bold text-ink">
                      {chip.back.title}
                    </p>
                    <p className="text-[10px] text-wine-300">
                      {chip.back.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Center White iPhone Mockup */}
          <div
            ref={phoneRef}
            className="relative z-10 flex h-[590px] w-[296px] flex-col justify-between rounded-[40px] border-[8px] border-[#1B1218] bg-white p-3 shadow-[0_24px_70px_rgba(27,18,24,0.16)]"
          >
            <div>
              <div className="flex items-center justify-between px-3 text-[11px] font-semibold text-ink">
                <span>09:41</span>
                <span className="h-3.5 w-16 rounded-full bg-[#1B1218]" />
                <span className="text-[10px] text-body">5G</span>
              </div>

              <div className="mt-2 flex items-center justify-center gap-1">
                <span
                  ref={tabDiscoverRef}
                  className="inline-flex h-6 w-8 items-center justify-center rounded-full bg-wine-100 text-wine-500"
                >
                  <Layers className="h-3.5 w-3.5" />
                </span>
                <span
                  ref={tabPlacesRef}
                  className="inline-flex h-6 w-8 items-center justify-center rounded-full text-body"
                >
                  <Compass className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            {/* Dual-Screen Slide Container */}
            <div className="relative my-2 flex-1 overflow-hidden rounded-[26px] bg-wine-50">
              {/* SCREEN A: Naina 26 */}
              <div ref={screenARef} className="absolute inset-0">
                <Image
                  src="/images/phone-portrait.jpg"
                  alt="Naina 26"
                  fill
                  sizes="270px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute right-2.5 top-[58%] flex -translate-y-1/2 flex-col gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow">
                    <Zap className="h-3.5 w-3.5 fill-current" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow">
                    <Send className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow">
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg font-bold">Naina 26</span>
                    <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
                  </div>
                  <p className="text-[11px] text-white/85">2 kilometers away</p>
                  <p className="text-[11px] text-white/85">
                    Visual Stylist in Mumbai
                  </p>
                  <p className="text-[11px] text-white/85">
                    Bandra West • 3 common places
                  </p>
                </div>
              </div>

              {/* SCREEN B: Trending Places + Nearby Users */}
              <div
                ref={screenBRef}
                className="absolute inset-0 flex flex-col gap-2.5 bg-white p-3"
              >
                <p className="text-sm font-bold text-ink">Trending Places</p>

                <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/moment-beach.jpg"
                    alt="Sunset Beach Cove"
                    fill
                    sizes="250px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(58,12,27,0.8) 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <p className="text-sm font-bold">Sunset Beach Cove</p>
                    <p className="flex items-center gap-1 text-[10px] text-wine-200">
                      <MapPin className="h-3 w-3" /> Hangout
                    </p>
                  </div>
                </div>

                <p className="text-xs font-bold text-ink">Nearby Users</p>
                <div className="grid flex-1 grid-cols-2 gap-2 overflow-hidden">
                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src="/images/moment-steps.jpg"
                      alt="Kavya"
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2 text-white">
                      <p className="text-[11px] font-bold">Kavya</p>
                      <p className="text-[9px] text-white/80">500m away</p>
                    </div>
                  </div>
                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src="/images/moment-market.jpg"
                      alt="Siddharth"
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2 text-white">
                      <p className="text-[11px] font-bold">Siddharth</p>
                      <p className="text-[9px] text-white/80">500m away</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Tab Bar */}
            <div className="flex flex-col items-center gap-2 pt-1">
              <div className="flex w-full items-center justify-around px-4">
                <User className="h-5 w-5 text-zinc-400" />
                <BloomLogo className="h-6 w-6" />
                <span className="relative text-zinc-400">
                  <MessageCircle className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-wine-500" />
                </span>
              </div>
              <div className="h-1 w-24 rounded-full bg-zinc-300" />
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Chip Row */}
        <div className="mt-6 flex w-full gap-3 overflow-x-auto pb-2 lg:hidden">
          {FLIP_CHIPS.map((chip) => (
            <div
              key={`mob-${chip.front.title}`}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-wine-200/70 bg-white px-3 py-2 shadow-sm"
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
                <p className="text-[10px] text-wine-300">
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
