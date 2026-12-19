"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BadgeCheck, Star, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MESH_NODES = [
  [90, 24],
  [54, 46],
  [126, 46],
  [40, 86],
  [140, 86],
  [68, 74],
  [112, 74],
  [90, 62],
  [90, 96],
  [64, 114],
  [116, 114],
  [56, 134],
  [124, 134],
  [90, 156],
] as const;

export function VerificationShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const winePanelRef = useRef<HTMLDivElement | null>(null);
  const photoBoxRef = useRef<HTMLDivElement | null>(null);
  const photoImgRef = useRef<HTMLDivElement | null>(null);
  const headingWrapRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const meshFrameRef = useRef<HTMLDivElement | null>(null);
  const meshSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        if (winePanelRef.current) gsap.set(winePanelRef.current, { opacity: 0 });
        if (badgeRef.current) gsap.set(badgeRef.current, { scale: 0, opacity: 0 });
        if (subRef.current) gsap.set(subRef.current, { y: 18, opacity: 0 });
        if (meshFrameRef.current) {
          gsap.set(meshFrameRef.current, { opacity: 0, scale: 0.92 });
        }
        if (photoBoxRef.current) {
          gsap.set(photoBoxRef.current, {
            width: "100%",
            height: 520,
            right: 0,
            top: 0,
            borderRadius: 32,
          });
        }
        if (headingWrapRef.current) {
          gsap.set(headingWrapRef.current, {
            left: 56,
            top: 290,
          });
        }
        if (headingRef.current) {
          gsap.set(headingRef.current, { color: "#FFFFFF" });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1400",
            scrub: 1.25,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 0-30%: subtle zoom
        if (photoImgRef.current) {
          tl.fromTo(
            photoImgRef.current,
            { scale: 1.07 },
            { scale: 1, duration: 0.35, ease: "power2.out" },
            0
          );
        }

        // 30-70%: Shrink full-bleed card into 420x420 on RIGHT; move heading smoothly to top-left & turn dark
        if (photoBoxRef.current) {
          tl.to(
            photoBoxRef.current,
            {
              width: 420,
              height: 420,
              top: 50,
              right: 48,
              borderRadius: 24,
              duration: 0.42,
              ease: "power2.inOut",
            },
            0.3
          );
        }

        if (winePanelRef.current) {
          tl.to(
            winePanelRef.current,
            { opacity: 1, duration: 0.35, ease: "power2.out" },
            0.35
          );
        }

        if (headingWrapRef.current && headingRef.current) {
          tl.to(
            headingWrapRef.current,
            {
              top: 135,
              left: 56,
              duration: 0.42,
              ease: "power2.inOut",
            },
            0.3
          ).to(
            headingRef.current,
            { color: "#1B1218", duration: 0.3, ease: "none" },
            0.42
          );
        }

        if (badgeRef.current) {
          tl.to(
            badgeRef.current,
            { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2)" },
            0.62
          );
        }

        if (subRef.current) {
          tl.to(
            subRef.current,
            { y: 0, opacity: 1, duration: 0.24, ease: "power2.out" },
            0.62
          );
        }

        // 70-100%: Draw face-recognition frame & 14-dot SVG mesh dead-center on Zoya's face
        if (meshFrameRef.current) {
          tl.to(
            meshFrameRef.current,
            { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" },
            0.7
          );
        }

        if (meshSvgRef.current) {
          const lines = meshSvgRef.current.querySelectorAll(
            "line, polygon, polyline"
          );
          lines.forEach((line) => {
            const len = (line as SVGGeometryElement).getTotalLength?.() ?? 240;
            gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
            tl.to(
              line,
              { strokeDashoffset: 0, duration: 0.22, ease: "none" },
              0.74
            );
          });

          const dots = meshSvgRef.current.querySelectorAll("circle");
          tl.fromTo(
            dots,
            { scale: 0, transformOrigin: "center" },
            { scale: 1, stagger: 0.012, duration: 0.16, ease: "back.out(2)" },
            0.8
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
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Desktop Pinned Stage */}
      <div className="relative hidden h-[520px] w-full lg:block">
        {/* Wine-50 Backdrop with Faint Wine-200 Curved Lines */}
        <div
          ref={winePanelRef}
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px] bg-wine-50"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 520"
            fill="none"
            className="h-full w-full opacity-40"
          >
            <path
              d="M-40 430C190 290 360 470 590 320C820 170 960 350 1250 130"
              stroke="#EBC3CF"
              strokeWidth="2.5"
            />
            <path
              d="M-40 150C240 270 460 90 700 230C940 370 1080 190 1260 290"
              stroke="#EBC3CF"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Shrinking Portrait Card */}
        <div
          ref={photoBoxRef}
          className="absolute z-10 overflow-hidden shadow-[0_20px_60px_rgba(27,18,24,0.14)]"
        >
          <div ref={photoImgRef} className="relative h-full w-full">
            <Image
              src="/images/verify-portrait.jpg"
              alt="Zoya verified member holding smartphone at sunset"
              fill
              sizes="(max-width: 1200px) 100vw, 1140px"
              className="object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, transparent 35%, rgba(26,7,16,0.75) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Face-Recognition Phone Outline + 14-Dot Mesh Centered on Zoya's Face */}
          <div
            ref={meshFrameRef}
            className="absolute left-[26%] top-[10%] h-[70%] w-[48%] rounded-[24px] border-2 border-white/85 p-3"
          >
            <svg
              ref={meshSvgRef}
              viewBox="0 0 180 180"
              fill="none"
              className="h-[72%] w-full"
              aria-hidden="true"
            >
              <polygon
                points="90,24 54,46 40,86 56,134 90,156 124,134 140,86 126,46"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.2"
              />
              <line
                x1="90"
                y1="24"
                x2="90"
                y2="156"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="1"
              />
              <line
                x1="40"
                y1="86"
                x2="140"
                y2="86"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="1"
              />
              <polyline
                points="54,46 90,62 126,46"
                stroke="rgba(235,195,207,0.9)"
                strokeWidth="1"
              />
              <polyline
                points="56,134 90,96 124,134"
                stroke="rgba(235,195,207,0.9)"
                strokeWidth="1"
              />
              {MESH_NODES.map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="3.2"
                  fill="#FFFFFF"
                  stroke="#C04A6E"
                  strokeWidth="1.4"
                />
              ))}
            </svg>

            <div className="absolute -right-3.5 bottom-6 flex flex-col gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-wine-500 shadow">
                <Zap className="h-3 w-3 fill-current" />
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow">
                <Star className="h-3 w-3 fill-current" />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-3 px-3 text-white drop-shadow">
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold">Zoya 25</span>
                <BadgeCheck className="h-3.5 w-3.5 fill-[#3B82F6] text-white" />
              </div>
              <p className="text-[10px] text-white/90">
                4 kilometers away • 3 common places
              </p>
            </div>
          </div>
        </div>

        {/* Animated Heading & Sub-text */}
        <div
          ref={headingWrapRef}
          className="pointer-events-none absolute z-20 max-w-[460px]"
        >
          <h2
            ref={headingRef}
            className="text-[44px] font-bold leading-[1.1] tracking-[-0.02em]"
          >
            Only real verified{" "}
            <span ref={badgeRef} className="inline-flex align-middle">
              <BadgeCheck className="h-8 w-8 fill-[#3B82F6] text-white" />
            </span>
            <br />
            profiles are allowed
            <br />
            to join
          </h2>
          <p ref={subRef} className="mt-4 text-sm leading-relaxed text-body">
            Live liveness checks and encrypted face-matching keep every profile
            authentic before entering the feed.
          </p>
        </div>
      </div>

      {/* Mobile / Tablet Layout */}
      <div className="rounded-[32px] bg-wine-50 p-6 sm:p-8 lg:hidden">
        <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-ink">
          Only real verified{" "}
          <BadgeCheck className="inline h-6 w-6 fill-[#3B82F6] text-white" />{" "}
          profiles are allowed to join
        </h2>
        <p className="mt-3 text-sm text-body">
          Live liveness checks and encrypted face-matching keep every profile
          authentic before entering the feed.
        </p>

        <div className="relative mt-6 aspect-square max-w-[420px] overflow-hidden rounded-[24px] shadow-lg">
          <Image
            src="/images/verify-portrait.jpg"
            alt="Zoya verified member"
            fill
            sizes="420px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0710]/75 via-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold">Zoya 25</span>
              <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
            </div>
            <p className="text-xs text-white/85">
              4 kilometers away • 3 common places
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
