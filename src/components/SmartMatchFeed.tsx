"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProfileCard } from "@/components/ProfileCard";
import { useWaitlistModal } from "@/components/WaitlistContext";

gsap.registerPlugin(ScrollTrigger);

export function SmartMatchFeed() {
  const { openModal } = useWaitlistModal();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);

  const popcornRef = useRef<HTMLDivElement | null>(null);
  const spotifyRef = useRef<HTMLDivElement | null>(null);
  const wineRef = useRef<HTMLDivElement | null>(null);
  const coffeeRef = useRef<HTMLDivElement | null>(null);
  const netflixRef = useRef<HTMLDivElement | null>(null);
  const sushiRef = useRef<HTMLDivElement | null>(null);
  const placesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !pinWrapRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const badgeRefs = [
          { el: popcornRef.current, fromX: 85, fromY: 30 },
          { el: spotifyRef.current, fromX: 110, fromY: 0 },
          { el: wineRef.current, fromX: 85, fromY: -30 },
          { el: coffeeRef.current, fromX: -85, fromY: 30 },
          { el: netflixRef.current, fromX: -110, fromY: 0 },
          { el: sushiRef.current, fromX: -85, fromY: -30 },
          { el: placesRef.current, fromX: 0, fromY: -45 },
        ];

        badgeRefs.forEach(({ el, fromX, fromY }) => {
          if (el) {
            gsap.set(el, { x: fromX, y: fromY, scale: 0, opacity: 0 });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapRef.current,
            start: "top top",
            end: "+=560",
            scrub: 0.45,
            pin: true,
            anticipatePin: 1,
          },
        });

        // Stage 1 (0 -> 0.42): Heading clarifies + Cards come together & straighten
        if (headerRef.current) {
          tl.fromTo(
            headerRef.current,
            { opacity: 0.3, y: 18 },
            { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
            0
          );
        }

        if (leftCardRef.current) {
          tl.fromTo(
            leftCardRef.current,
            { x: -70, rotate: -7.5, scale: 0.95 },
            { x: 6, rotate: -1.5, scale: 1, duration: 0.42, ease: "power2.out" },
            0
          ).to(
            leftCardRef.current,
            { x: 0, rotate: -3.5, duration: 0.28, ease: "power1.inOut" },
            0.46
          );
        }

        if (rightCardRef.current) {
          tl.fromTo(
            rightCardRef.current,
            { x: 70, rotate: 7.5, scale: 0.95 },
            { x: -6, rotate: 1.5, scale: 1, duration: 0.42, ease: "power2.out" },
            0
          ).to(
            rightCardRef.current,
            { x: 0, rotate: 3.5, duration: 0.28, ease: "power1.inOut" },
            0.46
          );
        }

        // Stage 2 (0.45 -> 0.78): All 7 lifestyle badges shoot outward from behind the cards
        badgeRefs.forEach(({ el }, idx) => {
          if (!el) return;
          tl.to(
            el,
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.28,
              ease: "back.out(1.7)",
            },
            0.45 + idx * 0.025
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white">
      <div
        ref={pinWrapRef}
        className="mx-auto flex max-w-[1200px] flex-col items-center px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-24"
      >
        <div ref={headerRef} className="mx-auto max-w-[640px] text-center">
          <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500">
            Match your lifestyle
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[40px]">
            Smart Match Feed
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-body">
            Personalized feed based on your lifestyle &amp; preferences. The more
            you use Bloom Chat, the smarter it gets! Matching people based on
            just looks is now a thing of the past! Bloom Chat matches people
            with similar lifestyles.
          </p>
        </div>

        {/* Stage Sized Tightly Around the Two Cards */}
        <div className="relative mx-auto mt-10 flex w-full max-w-[740px] flex-col items-center justify-center pb-10 pt-4">
          {/* Subtle Wine-50 Rounded Pill Behind Lower Half of Cards */}
          <div
            className="pointer-events-none absolute inset-x-6 bottom-4 h-[230px] rounded-[40px] bg-wine-50"
            aria-hidden="true"
          />

          {/* 7 Floating Lifestyle Badges Bursting Out Around Card Edges */}
          <div className="pointer-events-none hidden md:block">
            <div
              ref={popcornRef}
              className="absolute left-14 top-10 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_14px_34px_rgba(27,18,24,0.1)]"
            >
              🍿
            </div>

            <div
              ref={spotifyRef}
              className="absolute left-0 top-40 z-20 flex items-center gap-2.5 rounded-full bg-white px-3.5 py-2 shadow-[0_18px_45px_rgba(27,18,24,0.1)]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#1DB954]">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.62.62 0 0 1-.86.2c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 0 1-.28-1.22c3.82-.87 7.1-.5 9.74 1.12.29.18.38.57.2.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.16a.78.78 0 1 1-.46-1.49c3.63-1.1 8.15-.57 11.24 1.33.36.22.48.7.26 1.06Zm.1-2.83C14.7 8.93 9.37 8.75 6.3 9.69a.94.94 0 1 1-.55-1.8c3.53-1.07 9.4-.86 13.11 1.34a.94.94 0 0 1-.94 1.62Z" />
              </svg>
              <div className="leading-tight">
                <p className="text-xs font-bold text-ink">Spotify</p>
                <p className="text-[10px] font-medium text-wine-400">
                  1 common song
                </p>
              </div>
            </div>

            <div
              ref={wineRef}
              className="absolute left-16 bottom-12 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_14px_34px_rgba(27,18,24,0.1)]"
            >
              🍷
            </div>

            <div
              ref={coffeeRef}
              className="absolute right-14 top-10 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_14px_34px_rgba(27,18,24,0.1)]"
            >
              ☕
            </div>

            <div
              ref={netflixRef}
              className="absolute right-0 top-40 z-20 flex items-center gap-2.5 rounded-full bg-white px-3.5 py-2 shadow-[0_18px_45px_rgba(27,18,24,0.1)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E50914] text-xs font-black text-white">
                N
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-ink">Netflix</p>
                <p className="text-[10px] font-medium text-wine-400">
                  1 common movie
                </p>
              </div>
            </div>

            <div
              ref={sushiRef}
              className="absolute right-16 bottom-12 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_14px_34px_rgba(27,18,24,0.1)]"
            >
              🍣
            </div>

            <div
              ref={placesRef}
              className="absolute bottom-1 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 shadow-[0_20px_50px_rgba(27,18,24,0.14)]"
            >
              <div className="relative h-8 w-8 overflow-hidden rounded-full">
                <Image
                  src="/images/moment-beach.jpg"
                  alt="Favorite Places"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-ink">Favorite Places</p>
                <p className="text-[10px] font-medium text-wine-400">
                  2 common places
                </p>
              </div>
            </div>
          </div>

          {/* Two Tilted ProfileCards */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-4 md:flex-row">
            <div ref={leftCardRef} className="-rotate-3">
              <ProfileCard
                image="/images/match-female.jpg"
                name="Aditi"
                age={25}
                metaLines={["7 kilometers away", "5 common places"]}
                className="h-[340px] w-[250px]"
                onAction={openModal}
              />
            </div>

            <div ref={rightCardRef} className="rotate-3">
              <ProfileCard
                image="/images/match-male.jpg"
                name="Reyansh"
                age={28}
                metaLines={["7 kilometers away", "5 common places"]}
                className="h-[340px] w-[250px]"
                onAction={openModal}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
