"use client";

import { Sparkles } from "lucide-react";
import { useWaitlistModal } from "@/components/WaitlistContext";

interface WaitlistButtonProps {
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "light";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  label?: string;
}

const SIZE_CLASSES: Record<NonNullable<WaitlistButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-lg",
};

export function WaitlistButton({
  size = "md",
  variant = "solid",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  label = "Join Waitlist",
}: WaitlistButtonProps) {
  const { openModal } = useWaitlistModal();

  function handleClick() {
    if (onClick) {
      onClick();
    } else if (type === "button") {
      openModal();
    }
  }

  const variantClasses =
    variant === "light"
      ? "bg-white text-wine-600 border border-wine-200/60 shadow-[0_10px_30px_rgba(27,18,24,0.16)] hover:shadow-[0_14px_34px_rgba(27,18,24,0.24)]"
      : "bg-wine-gradient text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_30px_rgba(139,30,65,0.35)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_38px_rgba(139,30,65,0.48)] active:bg-wine-700";

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-wine-300 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 ${SIZE_CLASSES[size]} ${variantClasses} ${className}`}
    >
      <Sparkles
        className={`h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:rotate-15 group-hover:scale-110 ${
          variant === "light" ? "text-wine-600" : "text-white"
        }`}
      />
      <span>{label}</span>
    </button>
  );
}
