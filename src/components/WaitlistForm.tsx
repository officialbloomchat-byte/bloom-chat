"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

interface WaitlistResponse {
  success?: boolean;
  alreadyRegistered?: boolean;
  message?: string;
  error?: string;
  totalSignups?: number;
}

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [lookingFor, setLookingFor] = useState("Long-term relationship");
  const [acceptedPolicies, setAcceptedPolicies] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!acceptedPolicies) {
      setFeedback({
        type: "error",
        text: "Please accept the Privacy Policy and Terms of Service to join.",
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, city, lookingFor }),
      });

      const data = (await res.json()) as WaitlistResponse;
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error ?? "Unable to register right now. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text: data.message ?? "You are on the Bloom Chat waitlist!",
      });
      if (!data.alreadyRegistered) {
        setName("");
        setEmail("");
        setCity("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while contacting the server. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/60 dark:border-[#E3B6A0]/25 dark:bg-gradient-to-br dark:from-[#360E1C] dark:via-[#280914] dark:to-[#1B060D] dark:shadow-black/40 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wl-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
          >
            Your Name
          </label>
          <input
            id="wl-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Priya Nair"
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
          />
        </div>

        <div>
          <label
            htmlFor="wl-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
          >
            Email Address
          </label>
          <input
            id="wl-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
          />
        </div>

        <div>
          <label
            htmlFor="wl-city"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
          >
            City
          </label>
          <input
            id="wl-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Mumbai, Delhi, Bengaluru"
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
          />
        </div>

        <div>
          <label
            htmlFor="wl-intent"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
          >
            Connection Goal
          </label>
          <select
            id="wl-intent"
            value={lookingFor}
            onChange={(e) => setLookingFor(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA]"
          >
            <option value="Long-term relationship">
              Long-term relationship
            </option>
            <option value="Meaningful connection">Meaningful connection</option>
            <option value="Getting to know new people">
              Getting to know new people
            </option>
          </select>
        </div>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 dark:text-[#F4D7DF]/85">
        <input
          type="checkbox"
          checked={acceptedPolicies}
          onChange={(e) => setAcceptedPolicies(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#8E1F42]"
        />
        <span>
          I confirm I am 18+ and agree to Bloom Chat&apos;s{" "}
          <Link
            href="/terms"
            className="font-medium text-[#8E1F42] underline dark:text-[#F6E6DD]"
          >
            Terms of Service &amp; Usage
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="font-medium text-[#8E1F42] underline dark:text-[#F6E6DD]"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {feedback ? (
        <div
          role="status"
          className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-950/60 dark:text-emerald-100"
              : "border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/40 dark:bg-rose-950/60 dark:text-rose-100"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
          ) : null}
          <span>{feedback.text}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#A82B52] via-[#8E1F42] to-[#6E1632] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8E1F42]/25 transition hover:brightness-110 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Reserving Your Spot...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 text-[#FBEFF2]" />
            Request Priority Invite
          </>
        )}
      </button>
    </form>
  );
}
