"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { StoreButtons } from "@/components/StoreButtons";
import { WaitlistButton } from "@/components/WaitlistButton";

export function ConnectCtaSection() {
  return (
    <section
      id="waitlist"
      className="relative mx-auto max-w-[1200px] scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8 lg:py-36"
    >
      {/* Soft Radial Wine-100 Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine-100/80 blur-3xl dark:bg-wine-900/40"
        aria-hidden="true"
      />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
        <div className="text-center lg:col-span-7 lg:text-left">
          <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500 dark:text-wine-300">
            Early Access
          </p>
          <h2 className="mt-1 text-4xl font-bold tracking-[-0.02em] text-ink dark:text-white sm:text-5xl">
            Connect people
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-body dark:text-wine-200/90 lg:mx-0">
            Join the waitlist and be first in line when Bloom Chat opens in
            your city.
          </p>

          <div className="mt-7 flex flex-col items-center gap-5 lg:items-start">
            <WaitlistButton size="lg" variant="solid" />
            <StoreButtons size="sm" />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-[380px] overflow-hidden rounded-[28px] border border-wine-200/80 shadow-[0_20px_60px_rgba(27,18,24,0.12)] dark:border-wine-400/25">
            <Image
              src="/images/moment-split.jpg"
              alt="Two people connecting on Bloom Chat from different locations"
              fill
              sizes="380px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/80 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="bg-wine-gradient inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold">
                <Sparkles className="h-3 w-3" />
                Early Access Open
              </span>
              <p className="mt-2 text-lg font-bold leading-snug">
                Your next great conversation is one invite away
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
