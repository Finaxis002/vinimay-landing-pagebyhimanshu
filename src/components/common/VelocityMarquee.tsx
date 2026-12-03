"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface VelocityMarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop at rest. Lower = faster. */
  duration?: number;
  /** -1 moves left, 1 moves right (before any scroll input). */
  direction?: 1 | -1;
  /** How strongly page scrolling speeds the marquee up. */
  sensitivity?: number;
  /** Must be an even number so the loop stays seamless. */
  copies?: number;
  className?: string;
  trackClassName?: string;
}
//dfd8f4
export function VelocityMarquee({
  children,
  duration = 70,
  direction = -1,
  sensitivity = 0.3,
  copies = 4,
  className,
  trackClassName,
}: VelocityMarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {}, rootRef);
    let timer: number | undefined;
    let onScroll: (() => void) | undefined;

    ctx.add(() => {
      const tween = gsap.fromTo(
        track,
        { xPercent: direction === -1 ? 0 : -50 },
        {
          xPercent: direction === -1 ? -50 : 0,
          duration,
          ease: "none",
          repeat: -1,
        }
      );

      if (reduceMotion) {
        tween.pause();
        return;
      }

      let lastY = window.scrollY;

      onScroll = () => {
        const y = window.scrollY;
        const delta = y - lastY;
        lastY = y;

        const speed =
          (delta >= 0 ? 1 : -1) * (1 + Math.min(Math.abs(delta), 50) * sensitivity);

        gsap.to(tween, { timeScale: speed, duration: 0.2, overwrite: true });

        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          gsap.to(tween, {
            timeScale: speed > 0 ? 1 : -1,
            duration: 0.8,
            overwrite: true,
          });
        }, 120);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
    });

    return () => {
      if (onScroll) window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [direction, duration, sensitivity, copies]);

  return (
    <div ref={rootRef} className={cn("overflow-hidden", className)}>
      <div
        ref={trackRef}
        className={cn("flex w-max flex-nowrap will-change-transform", trackClassName)}
      >
        {Array.from({ length: copies }).map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}