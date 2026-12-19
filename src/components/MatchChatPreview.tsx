"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  CheckCheck,
  Heart,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  SkipForward,
  Sparkles,
  Video,
} from "lucide-react";
import type { DiscoveryProfile } from "@/data/profiles";

interface ChatMessage {
  id: string;
  sender: "you" | "match";
  text: string;
  time: string;
}

const STARTER_CHIPS: Record<string, string[]> = {
  "anika-26": [
    "Favorite Bandra coffee spot?",
    "Any indie book recs?",
    "Hey Anika, love your prompt!",
  ],
  "karan-28": [
    "What's on your late-night playlist?",
    "Best street dosa spot?",
    "Hey Karan! Into vinyl too",
  ],
  "niharika-25": [
    "Which 35mm camera do you shoot on?",
    "Favorite golden hour spot in Delhi?",
    "Hey Niharika! Kashmiri kahwa sounds great",
  ],
};

const FOLLOW_UP_REPLIES: Record<string, string[]> = {
  "anika-26": [
    "Have you checked out the pour-over bar near Carter Road yet? Their Ethiopian roast is unreal.",
    "Lately I've been reading quiet fiction and design essays—always down to swap favorites over coffee!",
    "So nice chatting with someone who actually reads prompts properly. How's your week going?",
  ],
  "karan-28": [
    "Okay, now I need to know your go-to dosa spot! Drop a track you've had on repeat this week.",
    "I've been spinning some acoustic indie and jazz-hop records all week. Do you go to live gigs often?",
    "Haha appreciate that! Always fun meeting people who care about good sound and good food.",
  ],
  "niharika-25": [
    "Golden hour + warm kahwa is unbeatable! Where was your favorite recent photo walk or trip?",
    "I shoot mostly on an old Pentax K1000 with Portra 400—there's something special about waiting for film.",
    "That's such a vibe! Would love to hear what's been inspiring your weekends lately.",
  ],
};

function generateSmartReply(
  profile: DiscoveryProfile,
  userText: string,
  replyIndex: number
): string {
  const lower = userText.toLowerCase();

  if (/\b(hi|hello|hey|heyy|hii|namaste)\b/.test(lower)) {
    return `Hey! So glad you matched with me. What's the highlight of your week so far?`;
  }
  if (/\b(coffee|cafe|café|tea|chai|kahwa|dosa|food)\b/.test(lower)) {
    return profile.sampleReply;
  }
  if (/\b(music|song|playlist|vinyl|book|film|camera|photo)\b/.test(lower)) {
    const pool = FOLLOW_UP_REPLIES[profile.id] ?? [profile.sampleReply];
    return pool[1] ?? profile.sampleReply;
  }
  if (/\b(call|audio|video|meet)\b/.test(lower)) {
    return `Once we're mutual friends on Bloom Chat, we can hop on a quick audio or video hello anytime!`;
  }

  const pool = FOLLOW_UP_REPLIES[profile.id] ?? [profile.sampleReply];
  return pool[replyIndex % pool.length] ?? profile.sampleReply;
}

function createInitialThreads(
  profiles: DiscoveryProfile[]
): Record<string, ChatMessage[]> {
  const initial: Record<string, ChatMessage[]> = {};
  for (const profile of profiles) {
    initial[profile.id] = [
      {
        id: `${profile.id}-1`,
        sender: "match",
        text: `Hey there! I'm ${profile.name} from ${profile.city}. ${profile.promptQuestion}`,
        time: "Just now",
      },
    ];
  }
  return initial;
}

export function MatchChatPreview({
  profiles,
}: {
  profiles: DiscoveryProfile[];
}) {
  const [selectedId, setSelectedId] = useState(profiles[0]?.id ?? "");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [typingForId, setTypingForId] = useState<string | null>(null);
  const [modeNotice, setModeNotice] = useState<string | null>(null);
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>(() =>
    createInitialThreads(profiles)
  );

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const activeProfile =
    profiles.find((p) => p.id === selectedId) ?? profiles[0];

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [threads, typingForId, selectedId]);

  if (!activeProfile) return null;

  const isLiked = likedIds.includes(activeProfile.id);
  const activeMessages = threads[activeProfile.id] ?? [];
  const isTypingHere = typingForId === activeProfile.id;
  const starterChips = STARTER_CHIPS[activeProfile.id] ?? [];

  function showModeNotice(label: string) {
    setModeNotice(label);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setModeNotice(null);
    }, 3200);
  }

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleNextProfile() {
    if (profiles.length < 2) return;
    const currentIdx = profiles.findIndex((p) => p.id === activeProfile.id);
    const nextProfile = profiles[(currentIdx + 1) % profiles.length];
    if (nextProfile) {
      setSelectedId(nextProfile.id);
      setModeNotice(null);
    }
  }

  function handleResetThread() {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setTypingForId(null);
    setThreads((prev) => ({
      ...prev,
      [activeProfile.id]: createInitialThreads([activeProfile])[
        activeProfile.id
      ],
    }));
  }

  function sendMessageText(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const targetProfile = activeProfile;
    const currentId = targetProfile.id;
    const nowLabel = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const matchMessageCount = (threads[currentId] ?? []).filter(
      (m) => m.sender === "match"
    ).length;

    setThreads((prev) => ({
      ...prev,
      [currentId]: [
        ...(prev[currentId] ?? []),
        {
          id: `you-${Date.now()}`,
          sender: "you",
          text: trimmed,
          time: nowLabel,
        },
      ],
    }));

    if (!likedIds.includes(currentId)) {
      setLikedIds((prev) => [...prev, currentId]);
    }
    setDraft("");

    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setTypingForId(currentId);

    replyTimerRef.current = window.setTimeout(() => {
      const replyText = generateSmartReply(
        targetProfile,
        trimmed,
        matchMessageCount - 1
      );
      const replyTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setThreads((prev) => ({
        ...prev,
        [currentId]: [
          ...(prev[currentId] ?? []),
          {
            id: `match-${Date.now()}`,
            sender: "match",
            text: replyText,
            time: replyTime,
          },
        ],
      }));
      setTypingForId((prev) => (prev === currentId ? null : prev));
    }, 700);
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessageText(draft);
  }

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xl shadow-zinc-200/60 transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#8E1F42]/10 dark:border-[#E3B6A0]/25 dark:bg-gradient-to-br dark:from-[#360E1C] dark:via-[#280914] dark:to-[#1B060D] dark:shadow-black/40 sm:p-6">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-[#E3B6A0]/20">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E1F42] dark:text-[#E3B6A0]">
            Interactive Live Chat Preview
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {profiles.map((profile) => {
            const active = profile.id === activeProfile.id;
            const liked = likedIds.includes(profile.id);
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => {
                  setSelectedId(profile.id);
                  setModeNotice(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#8E1F42] text-white shadow-sm"
                    : "bg-zinc-100 text-zinc-700 hover:bg-rose-50 hover:text-[#8E1F42] dark:bg-[#481425] dark:text-[#F4D7DF]/85 dark:hover:bg-[#5E1A31]"
                }`}
              >
                <span>{profile.name}</span>
                {liked ? (
                  <Heart className="h-3 w-3 fill-current opacity-90" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        {/* Left Profile Card */}
        <div
          key={activeProfile.id}
          className={`animate-message-pop flex flex-col justify-between rounded-2xl bg-gradient-to-br ${activeProfile.accentGradient} p-5 text-white shadow-lg ring-1 ring-[#8E1F42]/20 lg:col-span-5`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F6E6DD]/45 bg-black/25 font-display text-xl font-semibold text-[#FFF9FA]">
                  {activeProfile.initials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {activeProfile.name}, {activeProfile.age}
                    </h3>
                    {activeProfile.verified ? (
                      <BadgeCheck
                        className="h-4 w-4 text-[#F6E6DD]"
                        aria-label="Verified profile"
                      />
                    ) : null}
                  </div>
                  <p className="flex items-center gap-1 text-xs text-[#F4D7DF]">
                    <MapPin className="h-3 w-3 text-[#E3B6A0]" />
                    {activeProfile.city} • {activeProfile.role}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-medium text-[#F6E6DD] ring-1 ring-white/20">
              <Sparkles className="h-3 w-3 text-[#E3B6A0]" />
              {activeProfile.intent}
            </div>

            <div className="mt-4 rounded-xl bg-black/25 p-3.5 ring-1 ring-white/15">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F6E6DD]">
                {activeProfile.promptQuestion}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/95">
                &ldquo;{activeProfile.promptAnswer}&rdquo;
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeProfile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/25 bg-black/20 px-2.5 py-0.5 text-[11px] text-[#FFF9FA]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => toggleLike(activeProfile.id)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                isLiked
                  ? "bg-white text-[#781D3B] shadow-md"
                  : "bg-white/15 text-white ring-1 ring-white/35 hover:bg-white/25"
              }`}
            >
              <Heart
                className={`h-4 w-4 transition-transform duration-300 ${
                  isLiked ? "scale-110 fill-[#8E1F42] text-[#8E1F42]" : ""
                }`}
              />
              {isLiked ? "Bloomed!" : `Bloom ${activeProfile.name}`}
            </button>

            <button
              type="button"
              onClick={handleNextProfile}
              title="Skip to next profile"
              aria-label="Next profile"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-black/25 px-3.5 py-2.5 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-black/40 active:scale-95"
            >
              <SkipForward className="h-4 w-4" />
              <span className="hidden sm:inline">Next</span>
            </button>
          </div>
        </div>

        {/* Right Live Chat Window */}
        <div className="flex min-h-[380px] flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-[#E3B6A0]/20 dark:bg-[#210811] lg:col-span-7">
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-3 dark:border-[#E3B6A0]/15">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8E1F42] font-display text-sm font-semibold text-white">
                {activeProfile.initials}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-zinc-900 dark:text-[#FFF9FA]">
                    {activeProfile.name}
                  </span>
                  <BadgeCheck className="h-3.5 w-3.5 text-[#8E1F42] dark:text-[#E3B6A0]" />
                </div>
                <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {isTypingHere ? "Typing..." : "Online now"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  showModeNotice(
                    `Audio calls with ${activeProfile.name} unlock once both members accept a connection.`
                  )
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-[#8E1F42]/40 hover:text-[#8E1F42] dark:border-[#E3B6A0]/25 dark:bg-[#320C19] dark:text-[#F6E6DD]"
                title="Preview Audio Call"
                aria-label="Preview Audio Call"
              >
                <Phone className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  showModeNotice(
                    `Live Video sessions route safely through Bloom Chat relays with camera preview.`
                  )
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-[#8E1F42]/40 hover:text-[#8E1F42] dark:border-[#E3B6A0]/25 dark:bg-[#320C19] dark:text-[#F6E6DD]"
                title="Preview Video Call"
                aria-label="Preview Video Call"
              >
                <Video className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetThread}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-[#8E1F42]/40 hover:text-[#8E1F42] dark:border-[#E3B6A0]/25 dark:bg-[#320C19] dark:text-[#F6E6DD]"
                title="Reset chat"
                aria-label="Reset chat"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {modeNotice ? (
            <div className="animate-message-pop mt-2.5 rounded-xl border border-[#8E1F42]/20 bg-[#FDF2F5] px-3 py-2 text-xs font-medium text-[#8E1F42] dark:border-[#E3B6A0]/25 dark:bg-[#3A0F1E] dark:text-[#F6E6DD]">
              {modeNotice}
            </div>
          ) : null}

          {/* Messages Scroll Area */}
          <div
            ref={messagesContainerRef}
            className="my-3 flex flex-1 flex-col gap-2.5 overflow-y-auto pr-1 max-h-60 min-h-[190px]"
          >
            {activeMessages.map((msg) => (
              <div
                key={msg.id}
                className={`animate-message-pop flex flex-col ${
                  msg.sender === "you" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.sender === "you"
                      ? "rounded-br-sm bg-gradient-to-r from-[#9E2449] to-[#781D3B] text-white shadow-xs"
                      : "rounded-bl-sm border border-zinc-200 bg-white text-zinc-800 shadow-2xs dark:border-[#E3B6A0]/20 dark:bg-[#3A0F1E] dark:text-[#FFF9FA]"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 inline-flex items-center gap-1 px-1 text-[10px] text-zinc-400 dark:text-[#F4D7DF]/55">
                  {msg.time}
                  {msg.sender === "you" ? (
                    <CheckCheck className="h-3 w-3 text-[#8E1F42] dark:text-[#E3B6A0]" />
                  ) : null}
                </span>
              </div>
            ))}

            {isTypingHere ? (
              <div className="animate-message-pop self-start rounded-2xl rounded-bl-sm border border-zinc-200 bg-white px-4 py-3 dark:border-[#E3B6A0]/20 dark:bg-[#3A0F1E]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#8E1F42] [animation-delay:-0.3s] dark:bg-[#E3B6A0]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#8E1F42] [animation-delay:-0.15s] dark:bg-[#E3B6A0]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#8E1F42] dark:bg-[#E3B6A0]" />
                </div>
              </div>
            ) : null}
          </div>

          {/* Quick Icebreaker Chips */}
          {starterChips.length > 0 ? (
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {starterChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessageText(chip)}
                  className="rounded-full border border-[#8E1F42]/20 bg-white px-3 py-1 text-[11px] font-medium text-[#8E1F42] transition hover:border-[#8E1F42] hover:bg-[#FDF2F5] active:scale-95 dark:border-[#E3B6A0]/25 dark:bg-[#320C19] dark:text-[#F6E6DD] dark:hover:bg-[#481425]"
                >
                  {chip}
                </button>
              ))}
            </div>
          ) : null}

          {/* Message Input */}
          <form onSubmit={handleFormSubmit} className="flex gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message ${activeProfile.name}...`}
              className="flex-1 rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-[#8E1F42] focus:outline-none dark:border-[#E3B6A0]/30 dark:bg-[#2F0B17] dark:text-[#FFF9FA] dark:placeholder:text-[#F4D7DF]/45"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#8E1F42] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#781D3B] active:scale-95 disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
