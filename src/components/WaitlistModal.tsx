"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Sparkles, X } from "lucide-react";
import { WaitlistButton } from "@/components/WaitlistButton";
import { useWaitlistModal } from "@/components/WaitlistContext";
import { siteConfig } from "@/config/site";

export function WaitlistModal() {
  const { isOpen, closeModal } = useWaitlistModal();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  function handleClose() {
    setError(null);
    setSubmitted(false);
    closeModal();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const existingRaw = window.localStorage.getItem("bloom-waitlist-emails");
      const existing: string[] = existingRaw ? JSON.parse(existingRaw) : [];
      if (!existing.includes(trimmedEmail)) {
        window.localStorage.setItem(
          "bloom-waitlist-emails",
          JSON.stringify([trimmedEmail, ...existing])
        );
      }
    } catch {
      // Ignore storage availability issues
    }

    try {
      await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || "Waitlist Member",
          email: trimmedEmail,
          city: city.trim() || "India",
          lookingFor: "Meaningful connection",
        }),
      });
    } catch {
      // LocalStorage fallback already recorded above
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setEmail("");
      setName("");
      setCity("");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1A0710]/60 p-4 backdrop-blur-md animate-message-pop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-[28px] border border-wine-200 bg-white p-7 shadow-2xl dark:border-wine-400/25 dark:bg-[#230812]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close waitlist modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-wine-200 bg-wine-50 text-ink transition hover:bg-wine-100 dark:border-wine-400/30 dark:bg-[#320C19] dark:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-wine-100 text-wine-600 dark:bg-wine-900 dark:text-wine-200">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2
              id="waitlist-modal-title"
              className="mt-4 text-2xl font-bold tracking-tight text-ink dark:text-white"
            >
              You&apos;re on the list!
            </h2>
            <p className="mt-2 text-sm text-body dark:text-wine-200">
              We&apos;ll send your early-access invite to {siteConfig.name} as
              soon as spots open in your city.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-wine-100 px-6 text-sm font-semibold text-wine-700 transition hover:bg-wine-200 dark:bg-wine-900 dark:text-wine-100"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-wine-100 text-wine-600 dark:bg-wine-900 dark:text-wine-200">
              <Sparkles className="h-6 w-6" />
            </div>

            <h2
              id="waitlist-modal-title"
              className="mt-4 text-2xl font-bold tracking-tight text-ink dark:text-white"
            >
              Join the {siteConfig.name} waitlist
            </h2>
            <p className="mt-1.5 text-sm text-body dark:text-wine-200/90">
              Be the first to match your lifestyle when we launch.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <input
                ref={inputRef}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="h-12 w-full rounded-full border border-wine-200 bg-wine-50/50 px-5 text-sm text-ink placeholder:text-body/60 focus:border-wine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-wine-400/40 dark:border-wine-400/30 dark:bg-[#1A0710] dark:text-white dark:placeholder:text-wine-300/60"
              />

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First name (optional)"
                  aria-label="First name"
                  className="h-10 w-full rounded-full border border-wine-200 bg-wine-50/50 px-4 text-xs text-ink placeholder:text-body/60 focus:border-wine-500 focus:bg-white focus:outline-none dark:border-wine-400/30 dark:bg-[#1A0710] dark:text-white"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City (optional)"
                  aria-label="City"
                  className="h-10 w-full rounded-full border border-wine-200 bg-wine-50/50 px-4 text-xs text-ink placeholder:text-body/60 focus:border-wine-500 focus:bg-white focus:outline-none dark:border-wine-400/30 dark:bg-[#1A0710] dark:text-white"
                />
              </div>

              {error ? (
                <p className="px-2 text-xs font-medium text-wine-600 dark:text-wine-300">
                  {error}
                </p>
              ) : null}

              <WaitlistButton
                type="submit"
                size="md"
                disabled={submitting}
                className="w-full"
                label={submitting ? "Joining..." : "Join Waitlist"}
              />
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
