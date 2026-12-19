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
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);
  const popItemsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 1,
          },
        });

        if (leftCardRef.current) {
          tl.fromTo(
            leftCardRef.current,
            { x: -100, rotate: -9 },
            { x: 10, rotate: -3, duration: 0.6, ease: "power2.out" },
            0
          );
        }

        if (rightCardRef.current) {
          tl.fromTo(
            rightCardRef.current,
            { x: 100, rotate: 9 },
            { x: -10, rotate: 3, duration: 0.6, ease: "power2.out" },
            0
          );
        }

        if (popItemsRef.current) {
          const items = popItemsRef.current.querySelectorAll(".pop-item");
          tl.fromTo(
            items,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              stagger: 0.06,
              duration: 0.35,
              ease: "back.out(1.7)",
            },
            0.35
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[640px] text-center">
        <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500 dark:text-wine-300">
          Match your lifestyle
        </p>
        <h2 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-ink dark:text-white sm:text-[40px]">
          Smart Match Feed
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-body dark:text-wine-200/90">
          Personalized feed based on your lifestyle &amp; preferences. The more
          you use Bloom Chat, the smarter it gets! Matching people based on just
          looks is now a thing of the past—we match people with similar
          lifestyles.
        </p>
      </div>

      {/* Wide Wine-50 Pill-Shaped Panel */}
      <div className="relative mx-auto mt-12 flex max-w-4xl flex-col items-center justify-center rounded-[48px] bg-wine-50 px-4 py-14 dark:bg-[#220811] sm:px-10">
        {/* Floating Lifestyle Items */}
        <div ref={popItemsRef} className="pointer-events-none hidden lg:block">
          <div className="pop-item animate-float-slow absolute left-10 top-12 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_20px_60px_rgba(27,18,24,0.08)]">
            🍿
          </div>

          <div className="pop-item animate-float-reverse absolute -left-4 top-40 flex items-center gap-2.5 rounded-full border border-wine-200/70 bg-white px-3.5 py-2 shadow-[0_20px_60px_rgba(27,18,24,0.08)] dark:border-wine-400/25 dark:bg-[#2C0B17]">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#1DB954]">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.62.62 0 0 1-.86.2c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 0 1-.28-1.22c3.82-.87 7.1-.5 9.74 1.12.29.18.38.57.2.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.16a.78.78 0 1 1-.46-1.49c3.63-1.1 8.15-.57 11.24 1.33.36.22.48.7.26 1.06Zm.1-2.83C14.7 8.93 9.37 8.75 6.3 9.69a.94.94 0 1 1-.55-1.8c3.53-1.07 9.4-.86 13.11 1.34a.94.94 0 0 1-.94 1.62Z" />
            </svg>
            <div className="leading-tight">
              <p className="text-xs font-bold text-ink dark:text-white">
                Spotify
              </p>
              <p className="text-[10px] font-medium text-wine-300">
                1 common song
              </p>
            </div>
          </div>

          <div className="pop-item animate-float-slow absolute left-14 bottom-16 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_20px_60px_rgba(27,18,24,0.08)]">
            🍷
          </div>

          <div className="pop-item animate-float-reverse absolute right-14 top-12 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_20px_60px_rgba(27,18,24,0.08)]">
            ☕
          </div>

          <div className="pop-item animate-float-slow absolute -right-4 top-40 flex items-center gap-2.5 rounded-full border border-wine-200/70 bg-white px-3.5 py-2 shadow-[0_20px_60px_rgba(27,18,24,0.08)] dark:border-wine-400/25 dark:bg-[#2C0B17]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E50914] text-xs font-black text-white">
              N
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold text-ink dark:text-white">
                Netflix
              </p>
              <p className="text-[10px] font-medium text-wine-300">
                1 common movie
              </p>
            </div>
          </div>

          <div className="pop-item animate-float-reverse absolute right-14 bottom-16 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-[0_20px_60px_rgba(27,18,24,0.08)]">
            🍣
          </div>

          <div className="pop-item animate-float-slow absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-wine-200/70 bg-white px-4 py-2 shadow-[0_20px_60px_rgba(27,18,24,0.1)] dark:border-wine-400/25 dark:bg-[#2C0B17]">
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
              <p className="text-xs font-bold text-ink dark:text-white">
                Favorite Places
              </p>
              <p className="text-[10px] font-medium text-wine-300">
                2 common places
              </p>
            </div>
          </div>
        </div>

        {/* Two Tilted ProfileCards */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-6 md:flex-row">
          <div ref={leftCardRef} className="-rotate-3 transition-transform hover:rotate-0">
            <ProfileCard
              image="/images/match-female.jpg"
              name="Aditi"
              age={25}
              metaLines={["7 kilometers away", "5 common places"]}
              className="h-[340px] w-[250px]"
              onAction={openModal}
            />
          </div>

          <div ref={rightCardRef} className="rotate-3 transition-transform hover:rotate-0">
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
    </section>
  );
}
