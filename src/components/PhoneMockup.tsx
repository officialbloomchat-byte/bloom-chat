"use client";

import { MessageCircle, SlidersHorizontal, User } from "lucide-react";
import { BloomLogo } from "@/components/BloomLogo";

export function PhoneMockup({
  children,
  activeTab = "discover",
  onTabChange,
}: {
  children: React.ReactNode;
  activeTab?: "discover" | "places";
  onTabChange?: (tab: "discover" | "places") => void;
}) {
  return (
    <div className="relative mx-auto flex h-[600px] w-[300px] flex-col justify-between rounded-[40px] border-[8px] border-[#1B1218] bg-white p-3 shadow-[0_24px_70px_rgba(27,18,24,0.18)] dark:border-zinc-800 dark:bg-[#1E0810]">
      {/* Status Bar */}
      <div className="flex items-center justify-between px-3 pt-0.5 text-[11px] font-semibold text-ink dark:text-white">
        <span>09:41</span>
        <div className="h-4 w-20 rounded-full bg-[#1B1218] dark:bg-black" />
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              onTabChange?.(activeTab === "discover" ? "places" : "discover")
            }
            aria-label="Toggle feed view"
            className="text-wine-500 transition hover:scale-110"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Screen Content */}
      <div className="relative my-2 flex-1 overflow-hidden rounded-[28px] bg-wine-50 dark:bg-[#260A14]">
        {children}
      </div>

      {/* Bottom Tab Bar */}
      <div className="flex flex-col items-center gap-2 pb-1 pt-1">
        <div className="flex w-full items-center justify-around px-4">
          <button
            type="button"
            onClick={() => onTabChange?.("discover")}
            aria-label="Profile tab"
            className="text-zinc-400 transition hover:text-wine-500"
          >
            <User className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onTabChange?.("discover")}
            aria-label="Bloom Feed tab"
            className={`flex h-8 w-8 items-center justify-center rounded-full font-bold transition ${
              activeTab === "discover"
                ? "bg-wine-100"
                : ""
            }`}
          >
            <BloomLogo className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onTabChange?.("places")}
            aria-label="Trending places tab"
            className="relative text-zinc-500 transition hover:text-wine-500 dark:text-wine-200"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-wine-500" />
          </button>
        </div>
        <div className="h-1 w-24 rounded-full bg-zinc-300 dark:bg-zinc-600" />
      </div>
    </div>
  );
}
