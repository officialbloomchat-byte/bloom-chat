"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

interface ContactApiResponse {
  success?: boolean;
  ticketId?: string;
  message?: string;
  error?: string;
}

const TOPICS = [
  "General Support",
  "Account & Safety",
  "Privacy & Data Request",
  "Terms & Legal Inquiry",
  "Press & Partnerships",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    text: string;
    ticketId?: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const data = (await res.json()) as ContactApiResponse;
      if (!res.ok) {
        setResult({
          type: "error",
          text: data.error ?? "Could not send message. Please check your input.",
        });
        return;
      }

      setResult({
        type: "success",
        text: data.message ?? "Your inquiry has been received.",
        ticketId: data.ticketId,
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setResult({
        type: "error",
        text: "Network error. Please try again in a moment.",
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
      <h3 className="font-display text-2xl font-semibold text-zinc-900 dark:text-[#FFF9FA]">
        Send Us a Message
      </h3>
      <p className="mt-1.5 text-sm text-zinc-600 dark:text-[#F4D7DF]/80">
        Our Trust, Support, and Legal teams respond within one business day.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA]"
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:text-[#E3B6A0]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="w-full rounded-xl border border-zinc-300 bg-zinc-50/70 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#8E1F42] focus:bg-white focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#230812] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
        />
      </div>

      {result ? (
        <div
          role="status"
          className={`mt-4 rounded-xl px-4 py-3 text-sm ${
            result.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-950/60 dark:text-emerald-100"
              : "border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/40 dark:bg-rose-950/60 dark:text-rose-100"
          }`}
        >
          <div className="flex items-center gap-2 font-medium">
            {result.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
            ) : null}
            <span>{result.text}</span>
          </div>
          {result.ticketId ? (
            <p className="mt-1 text-xs opacity-85">
              Reference Ticket ID: <strong>{result.ticketId}</strong>
            </p>
          ) : null}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="bg-wine-gradient mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(139,30,65,0.35)] transition hover:scale-[1.01] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-[#FBEFF2]" />
            Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}
