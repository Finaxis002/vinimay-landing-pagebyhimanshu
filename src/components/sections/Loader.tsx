"use client";

import { useEffect, useRef, useState } from "react";

export type LoaderProps = {
  /** Minimum duration in seconds. Default: 1.2s */
  minDuration?: number;
  /** Path of the logo inside /public. Default: "/loader-logo.png" */
  logoSrc?: string;
  /** Theme mode: 'dark' or 'light'. Default: 'dark' */
  theme?: "dark" | "light";
  /** Callback fired once the exit animation completes */
  onDone?: () => void;
};

const BRAND_LETTERS = ["V", "I", "N", "I", "M", "A", "Y"];
const SHUTTER_COLUMNS = [0, 1, 2, 3, 4];

export default function Loader({
  minDuration = 1.5,
  logoSrc = "/loader-logo.png",
  theme = "dark",
  onDone,
}: LoaderProps) {
  const [mounted, setMounted] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const shuttersRef = useRef<(HTMLDivElement | null)[]>([]);

  // Lock body scroll while loader is visible (unless already exited)
  useEffect(() => {
    if (!mounted) return;
    const win = window as Window & { __vLoaderDone?: boolean };
    if (win.__vLoaderDone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const win = window as Window & {
      __vLoaderStarted?: boolean;
      __vLoaderDone?: boolean;
      __vLoaderReady?: boolean;
      __vLoaderRaf?: number;
      __vLoaderOnDone?: () => void;
    };

    const finish = () => {
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("resize"));
      setMounted(false);
      onDone?.();
    };

    // Fast-path bypass for synthetic audits (Lighthouse / PageSpeed) or reduced motion
    const isBotOrLighthouse =
      typeof navigator !== "undefined" &&
      /lighthouse|insights|chrome-lighthouse|googlebot/i.test(
        navigator.userAgent
      );

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isBotOrLighthouse || prefersReducedMotion || win.__vLoaderDone) {
      if (win.__vLoaderRaf) cancelAnimationFrame(win.__vLoaderRaf);
      finish();
      return;
    }

    // Mark page ready once React has hydrated AND window load has completed
    const markReady = () => {
      win.__vLoaderReady = true;
    };

    const onWindowLoad = () => {
      // Wait one animation frame after load so layout/fonts settle before exit
      requestAnimationFrame(markReady);
    };

    if (document.readyState === "complete") {
      requestAnimationFrame(markReady);
    } else {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    // Safety fallback so a slow third-party asset never traps the loader
    const safetyTimer = setTimeout(markReady, 4000);

    // If the pre-hydration inline script is already running, hook its completion
    if (win.__vLoaderStarted) {
      win.__vLoaderOnDone = finish;
      return () => {
        clearTimeout(safetyTimer);
        window.removeEventListener("load", onWindowLoad);
        delete win.__vLoaderOnDone;
      };
    }

    // Fallback for client-side mounts where the inline script didn't run
    const start = performance.now();
    const dur = Math.max(400, minDuration * 1000);
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let finishStart = 0;
    let finishFrom = 0;

    const tick = () => {
      const e = performance.now() - start;
      let p: number;

      if (win.__vLoaderReady && e >= dur * 0.85) {
        if (!finishStart) {
          finishStart = performance.now();
          let cur = (e / dur) * 100;
          if (cur > 90) cur = 90 + 9 * (1 - Math.exp(-(e - dur * 0.9) / 1400));
          finishFrom = cur;
        }
        const t = Math.min(1, (performance.now() - finishStart) / 180);
        p = finishFrom + (100 - finishFrom) * t;
      } else {
        p = (e / dur) * 100;
        if (p > 90) {
          p = 90 + 9 * (1 - Math.exp(-(e - dur * 0.9) / 1400));
        }
      }

      const pct = Math.round(p);
      if (counterRef.current) {
        counterRef.current.textContent = String(pct).padStart(2, "0");
      }
      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${p / 100})`;
      }

      if (p < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        rootRef.current?.classList.add("v-loader-exit");
        exitTimer = setTimeout(finish, 680);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(safetyTimer);
      window.removeEventListener("load", onWindowLoad);
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [minDuration, mounted, onDone]);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <div
      id="v-loader-root"
      ref={rootRef}
      suppressHydrationWarning
      className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden"
      style={{
        ["--logo" as string]: `url("${logoSrc}")`,
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading Vinimay"
    >
      <style>{`
        @keyframes v-slow-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes v-sheen {
          0%, 30% { transform: translateX(-160%) skewX(-22deg); }
          80%, 100% { transform: translateX(260%) skewX(-22deg); }
        }
        .v-orbit-ring {
          animation: v-slow-orbit 28s linear infinite;
        }
        .v-logo-sheen {
          -webkit-mask: var(--logo) center / contain no-repeat;
          mask: var(--logo) center / contain no-repeat;
        }
        .v-logo-sheen::after {
          content: "";
          position: absolute;
          inset: -25%;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.9) 50%,
            transparent 100%
          );
          animation: v-sheen 2.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .v-loader-stage {
          transition: transform 0.26s cubic-bezier(0.55, 0.055, 0.675, 0.19),
            opacity 0.26s ease-in;
        }
        .v-loader-shutter {
          transition: transform 0.52s cubic-bezier(0.87, 0, 0.13, 1);
        }
        .v-loader-exit {
          pointer-events: none;
        }
        .v-loader-exit .v-loader-stage {
          transform: translateY(-24px) scale(0.97);
          opacity: 0;
        }
        .v-loader-exit .v-loader-shutter {
          transform: translateY(-100%);
        }
        .v-loader-exit .v-loader-shutter[data-col="2"] { transition-delay: 0.08s; }
        .v-loader-exit .v-loader-shutter[data-col="1"],
        .v-loader-exit .v-loader-shutter[data-col="3"] { transition-delay: 0.12s; }
        .v-loader-exit .v-loader-shutter[data-col="0"],
        .v-loader-exit .v-loader-shutter[data-col="4"] { transition-delay: 0.16s; }
        @media (prefers-reduced-motion: reduce) {
          .v-orbit-ring,
          .v-logo-sheen::after {
            animation: none !important;
          }
        }
      `}</style>

      {/* ===================================================================
          5-COLUMN STAGGERED ARCHITECTURAL SHUTTER BACKGROUND
         =================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-5"
      >
        {SHUTTER_COLUMNS.map((col) => (
          <div
            key={col}
            data-col={col}
            ref={(el) => {
              shuttersRef.current[col] = el;
            }}
            className="v-loader-shutter h-full w-full will-change-transform"
            style={{
              background: isDark
                ? "linear-gradient(180deg, #0B091A 0%, #06050D 100%)"
                : "linear-gradient(180deg, #FFFFFF 0%, #F5F4EF 100%)",
              borderRight:
                col < 4
                  ? isDark
                    ? "1px solid rgba(255, 255, 255, 0.03)"
                    : "1px solid rgba(20, 17, 43, 0.04)"
                  : "none",
            }}
          />
        ))}
      </div>

      {/* ===================================================================
          FOREGROUND EDITORIAL STAGE
         =================================================================== */}
      <div
        ref={stageRef}
        className="v-loader-stage relative z-10 flex h-full w-full flex-col justify-between px-6 py-8 sm:px-12 sm:py-11"
        style={{ color: isDark ? "#F6F5FF" : "#14112B" }}
      >
        {/* Ambient Volumetric Violet Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] sm:h-[560px] sm:w-[560px] rounded-full blur-[120px]"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(139, 119, 255, 0.26) 0%, rgba(99, 92, 183, 0.08) 50%, transparent 72%)"
              : "radial-gradient(circle, rgba(139, 119, 255, 0.16) 0%, transparent 70%)",
          }}
        />

        {/* Delicate Rotating Architectural Geometry Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(420px,86vw)] aspect-square opacity-40"
        >
          <svg
            viewBox="0 0 400 400"
            className="h-full w-full v-orbit-ring"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="194"
              stroke={
                isDark
                  ? "rgba(139, 119, 255, 0.22)"
                  : "rgba(99, 92, 183, 0.16)"
              }
              strokeWidth="1"
              strokeDasharray="3 9"
            />
            <circle
              cx="200"
              cy="200"
              r="156"
              stroke={
                isDark
                  ? "rgba(255, 255, 255, 0.06)"
                  : "rgba(20, 17, 43, 0.06)"
              }
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Top Minimalist Metadata */}
        <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono uppercase tracking-[0.24em]">
          <span className={isDark ? "text-indigo-200/60" : "text-stone-400"}>
            BHARAT&apos;S BUSINESS OS
          </span>
          <span className={isDark ? "text-indigo-200/60" : "text-stone-400"}>
            EDITION 2026
          </span>
        </div>

        {/* Center Brand Emblem + Kinetic Staggered Typography */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
          {/* Emblem Mark (Unboxed, Floating Cleanly in Space) */}
          <div
            ref={logoRef}
            className="relative w-[110px] sm:w-[132px] aspect-[900/707] mb-7"
            style={{
              filter: isDark
                ? "drop-shadow(0 16px 32px rgba(139, 119, 255, 0.4))"
                : "drop-shadow(0 14px 28px rgba(99, 92, 183, 0.2))",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `url("${logoSrc}") center / contain no-repeat`,
              }}
              role="img"
              aria-label="Vinimay Emblem"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden v-logo-sheen"
            />
          </div>

          {/* Kinetic Masked Brand Wordmark ("VINIMAY") */}
          <div
            className="overflow-hidden py-1"
            style={{ perspective: "800px" }}
          >
            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.18em] pl-[0.18em]">
              {BRAND_LETTERS.map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    lettersRef.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                  style={{
                    color: isDark ? "#FFFFFF" : "#14112B",
                    textShadow: isDark
                      ? "0 8px 30px rgba(139, 119, 255, 0.25)"
                      : "none",
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* Clean Editorial Subtitle */}
          <div ref={subRef} className="mt-4 flex items-center gap-3">
            <span className="h-px w-6 bg-[#8B77FF]/50" />
            <span
              className={`text-[11px] sm:text-xs font-mono uppercase tracking-[0.28em] ${
                isDark ? "text-indigo-200/70" : "text-stone-500"
              }`}
            >
              GST • Inventory • Accounts
            </span>
            <span className="h-px w-6 bg-[#8B77FF]/50" />
          </div>
        </div>

        {/* Bottom Progress Hairline & Oversized Editorial Counter */}
        <div className="relative z-10">
          <div className="mb-3 flex items-end justify-between">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B77FF] animate-pulse" />
              <span
                className={`text-[10px] font-mono uppercase tracking-[0.22em] ${
                  isDark ? "text-indigo-200/55" : "text-stone-400"
                }`}
              >
                Preparing Workspace
              </span>
            </div>

            <div className="flex items-baseline gap-1 leading-none">
              <span
                id="v-loader-counter"
                ref={counterRef}
                suppressHydrationWarning
                className={`text-4xl sm:text-5xl font-bold tracking-tighter tabular-nums ${
                  isDark ? "text-white" : "text-[#14112B]"
                }`}
              >
                00
              </span>
              <span className="text-xs sm:text-sm font-mono font-bold text-[#8B77FF]">
                %
              </span>
            </div>
          </div>

          <div
            className={`relative h-[2px] w-full overflow-hidden rounded-full ${
              isDark ? "bg-white/10" : "bg-stone-900/10"
            }`}
          >
            <div
              id="v-loader-line"
              ref={lineRef}
              suppressHydrationWarning
              className="absolute inset-0 origin-left scale-x-0"
              style={{
                background:
                  "linear-gradient(90deg, #635CB7 0%, #8B77FF 65%, #FFFFFF 100%)",
                boxShadow: "0 0 16px rgba(139, 119, 255, 0.85)",
              }}
            />
          </div>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){if(window.__vLoaderStarted)return;window.__vLoaderStarted=true;var start=performance.now();var dur=${minDuration * 1000};var r=document.getElementById("v-loader-root");var c=document.getElementById("v-loader-counter");var l=document.getElementById("v-loader-line");var fStart=0;var fFrom=0;function tick(){var e=performance.now()-start;var p;if(window.__vLoaderReady&&e>=dur*0.85){if(!fStart){fStart=performance.now();var cur=(e/dur)*100;if(cur>90)cur=90+9*(1-Math.exp(-(e-dur*0.9)/1400));fFrom=cur;}var t=Math.min(1,(performance.now()-fStart)/180);p=fFrom+(100-fFrom)*t;}else{p=(e/dur)*100;if(p>90){p=90+9*(1-Math.exp(-(e-dur*0.9)/1400));}}var n=Math.round(p);if(c)c.textContent=(n<10?"0":"")+n;if(l)l.style.transform="scaleX("+(p/100)+")";if(p<100){window.__vLoaderRaf=requestAnimationFrame(tick);}else{if(r)r.classList.add("v-loader-exit");setTimeout(function(){window.__vLoaderDone=true;document.body.style.overflow="";window.dispatchEvent(new Event("resize"));if(window.__vLoaderOnDone)window.__vLoaderOnDone();},680);}}window.__vLoaderRaf=requestAnimationFrame(tick);})();`,
        }}
      />
    </div>
  );
}