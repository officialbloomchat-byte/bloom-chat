"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";

const MOMENTS = [
  {
    image: "/images/moment-split.jpg",
    alt: "Woman on a sunlit balcony and man in an evening apartment smiling at their phones",
    tag: "Cross-City Chats",
    title: "Close the distance effortlessly",
    caption:
      "Start with a thoughtful prompt from your sunlit balcony or late-night kitchen.",
    liveBubble: "Still on for that video coffee?",
    href: "#experience",
  },
  {
    image: "/images/moment-beach.jpg",
    alt: "Friends gathered together on a beach blanket at sunset laughing over a phone",
    tag: "Shared Vibes",
    title: "Golden-hour beach plans",
    caption:
      "Turn online sparks into effortless group sunsets and coastal weekends.",
    liveBubble: "4 matches heading to Sunset Cove",
    href: "#waitlist",
  },
  {
    image: "/images/moment-steps.jpg",
    alt: "Man and woman sitting on stone steps smiling and sharing something on a phone",
    tag: "Real Meetups",
    title: "From first match to real laughs",
    caption:
      "Move naturally from text and audio into comfortable daytime meetups.",
    liveBubble: "Wait, listen to this track!",
    href: "#experience",
  },
  {
    image: "/images/moment-market.jpg",
    alt: "Two friends walking through an illuminated evening market looking at a phone",
    tag: "City Favorites",
    title: "Explore favorite local spots",
    caption:
      "Discover bustling evening markets, bookstores, and neighborhood gems together.",
    liveBubble: "Night Bazaar • 3 common spots",
    href: "#waitlist",
  },
];

function InteractiveMomentCard({
  item,
}: {
  item: (typeof MOMENTS)[number];
}) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setPos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }

  const rotateY = hovered ? (pos.x - 0.5) * 10 : 0;
  const rotateX = hovered ? (0.5 - pos.y) * 10 : 0;
  const imgX = hovered ? (0.5 - pos.x) * 10 : 0;
  const imgY = hovered ? (0.5 - pos.y) * 10 : 0;

  return (
    <a
      href={item.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPos({ x: 0.5, y: 0.5 });
      }}
      onMouseMove={handleMouseMove}
      style={{
        transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${
          hovered ? -6 : 0
        }px)`,
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm will-change-transform transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#8E1F42]/50 hover:shadow-2xl hover:shadow-[#8E1F42]/18 dark:border-[#E3B6A0]/20 dark:bg-[#260A14]"
    >
      <div className="relative aspect-[4/4.3] w-full overflow-hidden">
        {/* Story Progress Bar */}
        <div
          className="absolute inset-x-3 top-2.5 z-20 h-0.5 overflow-hidden rounded-full bg-white/30"
          aria-hidden="true"
        >
          <div
            className={`h-full rounded-full bg-white transition-all ease-linear ${
              hovered ? "w-full duration-[2600ms]" : "w-0 duration-200"
            }`}
          />
        </div>

        {/* Cursor-Reactive Image Pan & Zoom */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${imgX}px, ${imgY}px, 0) scale(${
              hovered ? 1.09 : 1
            })`,
          }}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        </div>

        {/* Cursor Spotlight Glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 0.85 : 0,
            background: `radial-gradient(240px circle at ${pos.x * 100}% ${
              pos.y * 100
            }%, rgba(244, 215, 223, 0.25), transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
          aria-hidden="true"
        />

        <span className="absolute left-3.5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          {hovered ? (
            <Play className="h-2.5 w-2.5 fill-current text-[#F4D7DF]" />
          ) : null}
          {item.tag}
        </span>

        <span className="absolute right-3.5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#8E1F42] opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>

        <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
          <div
            className={`mb-2 inline-block rounded-xl rounded-bl-sm bg-[#8E1F42]/90 px-2.5 py-1 text-[11px] font-medium text-white shadow backdrop-blur-md transition-all duration-300 ${
              hovered
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            {item.liveBubble}
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug">
            {item.title}
          </h3>
        </div>
      </div>

      <div className="flex-1 p-4">
        <p className="text-xs leading-relaxed text-zinc-600 dark:text-[#F4D7DF]/80">
          {item.caption}
        </p>
      </div>
    </a>
  );
}

export function LifestyleMoments() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8E1F42] dark:text-[#E3B6A0]">
            <Sparkles className="h-3.5 w-3.5" />
            Real-World Chemistry
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-zinc-900 dark:text-[#FFF9FA] sm:text-4xl">
            Moments Built For Real Life
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-600 dark:text-[#F4D7DF]/80">
          Move your cursor over any moment to preview the live vibe across
          evening markets, beach sunsets, and cross-city chats.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MOMENTS.map((item) => (
          <InteractiveMomentCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
