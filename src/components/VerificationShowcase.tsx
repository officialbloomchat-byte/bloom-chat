"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BadgeCheck, Star, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MESH_NODES = [
  [90, 22],
  [52, 44],
  [128, 44],
  [38, 86],
  [142, 86],
  [68, 72],
  [112, 72],
  [90, 62],
  [90, 96],
  [64, 114],
  [116, 114],
  [54, 134],
  [126, 134],
  [90, 158],
] as const;

export function VerificationShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const leftTextRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const subTextRef = useRef<HTMLParagraphElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const imageCardRef = useRef<HTMLDivElement | null>(null);
  const meshFrameRef = useRef<HTMLDivElement | null>(null);
  const meshSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1400",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        if (imageCardRef.current) {
          tl.fromTo(
            imageCardRef.current,
            { scale: 1.08 },
            { scale: 1, duration: 0.45, ease: "power2.out" },
            0
          );
        }

        if (backdropRef.current) {
          tl.fromTo(
            backdropRef.current,
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" },
            0.15
          );
        }

        if (leftTextRef.current) {
          tl.fromTo(
            leftTextRef.current,
            { y: 36, opacity: 0.5 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
            0.1
          );
        }

        if (badgeRef.current) {
          tl.fromTo(
            badgeRef.current,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)" },
            0.38
          );
        }

        if (subTextRef.current) {
          tl.fromTo(
            subTextRef.current,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
            0.42
          );
        }

        if (meshFrameRef.current) {
          tl.fromTo(
            meshFrameRef.current,
            { opacity: 0, scale: 0.92 },
            { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" },
            0.55
          );
        }

        if (meshSvgRef.current) {
          const lines = meshSvgRef.current.querySelectorAll("line, polygon, polyline");
          lines.forEach((line) => {
            const len = (line as SVGGeometryElement).getTotalLength?.() ?? 240;
            gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
            tl.to(
              line,
              { strokeDashoffset: 0, duration: 0.25, ease: "none" },
              0.65
            );
          });

          const dots = meshSvgRef.current.querySelectorAll("circle");
          tl.fromTo(
            dots,
            { scale: 0, transformOrigin: "center" },
            { scale: 1, stagger: 0.015, duration: 0.2, ease: "back.out(2)" },
            0.72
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
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="relative rounded-[32px] p-6 sm:p-10 lg:p-12">
        {/* Wine-50 Backdrop with Faint Wine-200 Curved Lines */}
        <div
          ref={backdropRef}
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px] bg-wine-50 dark:bg-[#220811]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 500"
            fill="none"
            className="h-full w-full opacity-40"
          >
            <path
              d="M-50 420C180 280 340 460 560 310C780 160 940 340 1260 120"
              stroke="#EBC3CF"
              strokeWidth="2"
            />
            <path
              d="M-40 140C220 260 440 80 680 220C920 360 1060 180 1260 280"
              stroke="#EBC3CF"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div ref={leftTextRef} className="lg:col-span-6">
            <h2
              ref={headingRef}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-ink dark:text-white sm:text-[44px]"
            >
              Only real verified{" "}
              <span
                ref={badgeRef}
                className="inline-flex align-middle"
              >
                <BadgeCheck
                  className="h-8 w-8 fill-[#3B82F6] text-white"
                  aria-label="Verified badge"
                />
              </span>
              <br />
              profiles are allowed
              <br />
              to join
            </h2>

            <p
              ref={subTextRef}
              className="mt-5 max-w-md text-base leading-relaxed text-body dark:text-wine-200/90"
            >
              State of art face recognition technology to verify profiles and
              photos—keeping every 18+ conversation authentic and safe.
            </p>
          </div>

          {/* Right Portrait Card + Animated 14-Dot Face-Mesh */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              ref={imageCardRef}
              className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-[24px] shadow-[0_20px_60px_rgba(27,18,24,0.14)]"
            >
              <Image
                src="/images/verify-portrait.jpg"
                alt="Zoya verified member holding smartphone at golden hour"
                fill
                sizes="420px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 40%, rgba(26,7,16,0.75) 100%)",
                }}
                aria-hidden="true"
              />

              {/* White Phone Frame Outline + Face-Recognition Mesh */}
              <div
                ref={meshFrameRef}
                className="absolute right-[10%] top-[8%] h-[68%] w-[52%] rounded-[24px] border-2 border-white/85 p-3 backdrop-blur-[0.5px]"
              >
                <svg
                  ref={meshSvgRef}
                  viewBox="0 0 180 180"
                  fill="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <polygon
                    points="90,22 52,44 38,86 54,134 90,158 126,134 142,86 128,44"
                    stroke="rgba(255,255,255,0.85)"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="90"
                    y1="22"
                    x2="90"
                    y2="158"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="1"
                  />
                  <line
                    x1="38"
                    y1="86"
                    x2="142"
                    y2="86"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="1"
                  />
                  <polyline
                    points="52,44 90,62 128,44"
                    stroke="rgba(235,195,207,0.9)"
                    strokeWidth="1"
                  />
                  <polyline
                    points="54,134 90,96 126,134"
                    stroke="rgba(235,195,207,0.9)"
                    strokeWidth="1"
                  />
                  {MESH_NODES.map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="3"
                      fill="#FFFFFF"
                      stroke="#C04A6E"
                      strokeWidth="1.3"
                    />
                  ))}
                </svg>

                {/* Mini Action Buttons */}
                <div className="absolute -right-3.5 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-wine-500 shadow">
                    <Zap className="h-3 w-3 fill-current" />
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#2F9BFF] shadow">
                    <Star className="h-3 w-3 fill-current" />
                  </span>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-bold">Zoya 25</span>
                  <BadgeCheck className="h-4 w-4 fill-[#3B82F6] text-white" />
                </div>
                <p className="text-xs text-white/85">
                  4 kilometers away • 3 common places
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
