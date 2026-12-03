"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Schedules a ScrollTrigger.refresh() on the next animation frame so layout
 * measurements settle after DOM/tab updates. Returns a cleanup function.
 */
export function scheduleScrollTriggerRefresh(): () => void {
  if (typeof window === "undefined") return () => {};
  const rafId = window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
  return () => {
    window.cancelAnimationFrame(rafId);
  };
}

/**
 * Refreshes ScrollTrigger on the next frame and again once web fonts finish
 * loading, preventing stale pin start/end offsets. Returns a cleanup function.
 */
export function refreshScrollTriggerAfterLayout(): () => void {
  const cancelFrame = scheduleScrollTriggerRefresh();
  let cancelled = false;

  if (typeof document !== "undefined" && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
  }

  return () => {
    cancelled = true;
    cancelFrame();
  };
}

export { gsap, ScrollTrigger };
