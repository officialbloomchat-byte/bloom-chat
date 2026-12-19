"use client";

import Image from "next/image";
import { BadgeCheck, Star, Zap } from "lucide-react";

interface ProfileCardProps {
  image: string;
  name: string;
  age: number;
  metaLines: string[];
  className?: string;
  onAction?: () => void;
}

export function ProfileCard({
  image,
  name,
  age,
  metaLines,
  className = "",
  onAction,
}: ProfileCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-[0_20px_60px_rgba(27,18,24,0.12)] dark:border-wine-900 dark:bg-[#260A14] ${className}`}
    >
      <div className="relative h-full w-full min-h-[320px]">
        <Image
          src={image}
          alt={`${name}, ${age}`}
          fill
          sizes="280px"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/85 via-[#1A0710]/15 to-transparent"
          aria-hidden="true"
        />

        {/* Action Buttons on Right Edge */}
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
          <button
            type="button"
            onClick={onAction}
            aria-label={`Spark ${name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-wine-500 shadow-md transition hover:scale-110"
          >
            <Zap className="h-3.5 w-3.5 fill-current" />
          </button>
          <button
            type="button"
            onClick={onAction}
            aria-label={`Star ${name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow-md transition hover:scale-110"
          >
            <Star className="h-3.5 w-3.5 fill-current" />
          </button>
        </div>

        {/* Bottom Info */}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-bold tracking-tight">
              {name} {age}
            </span>
            <BadgeCheck
              className="h-4 w-4 fill-[#3B82F6] text-white"
              aria-label="Verified"
            />
          </div>
          <div className="mt-0.5 space-y-0.5 text-[11px] text-white/85">
            {metaLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
