"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import {
  FileCheck2,
  Zap,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Share2,
  Printer,
  ShieldCheck,
  Receipt,
  Building2,
  Package,
  Send,
  UserCheck,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import ArcHeading from "../common/ArcHeading";

/* ------------------------------------------------------------------ */
/* Types & YouTube IFrame API Declarations                            */
/* ------------------------------------------------------------------ */

export type BillType = "gst" | "nongst";

export type HowToCreateBillProps = {
  /** YouTube video ID for GST bill tutorial */
  gstVideoId?: string;
  /** YouTube video ID for Non-GST bill tutorial */
  nonGstVideoId?: string;
};

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getPlayerState: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number }) => void;
          };
        },
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface StepItem {
  number: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

interface BillModeConfig {
  id: BillType;
  name: string;
  shortName: string;
  tagline: string;
  defaultVideoId: string;
  pillBg: string;
  steps: StepItem[];
}

const BILL_MODES: Record<BillType, BillModeConfig> = {
  gst: {
    id: "gst",
    name: "GST Tax Invoice",
    shortName: "GST Bill",
    tagline: "B2B & B2C • CGST / SGST / IGST • PDF & WhatsApp",
    defaultVideoId: "MgagE62UP0U",
    pillBg: "bg-emerald-400/15 text-emerald-200 border-emerald-300/25",
    steps: [
      {
        number: "01",
        title: "Select a Saved Customer",
        desc: "Choose a customer to fill in their saved billing details and GSTIN.",
        icon: Building2,
      },
      {
        number: "02",
        title: "Add Products and Review Tax",
        desc: "Search for or select products. Vinimay calculates CGST/SGST or IGST using the transaction state details and configured item tax rates.",
        icon: Package,
      },
      {
        number: "03",
        title: "Download, Print, or Share",
        desc: "Create a PDF, print in A4, A5, or supported thermal formats, or share the bill through WhatsApp.",
        icon: Send,
      },
    ],
  },
  nongst: {
    id: "nongst",
    name: "Non-GST Retail Bill",
    shortName: "Non-GST Bill",
    tagline: "Retail Billing • Walk-In Customers • Thermal Receipts",
    defaultVideoId: "MgagE62UP0U",
    pillBg: "bg-amber-400/15 text-amber-200 border-amber-300/25",
    steps: [
      {
        number: "01",
        title: "Start a Retail Bill",
        desc: "Bill a walk-in customer or select a saved customer for the transaction.",
        icon: UserCheck,
      },
      {
        number: "02",
        title: "Scan or Add Products",
        desc: "Search for or select products and add the quantities for the bill.",
        icon: Package,
      },
      {
        number: "03",
        title: "Print or Share the Receipt",
        desc: "Print a supported thermal receipt or share the bill through WhatsApp. Stock updates from the transaction.",
        icon: Printer,
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Hover-Only Chromeless YouTube Laptop Screen                        */
/* ------------------------------------------------------------------ */

function HoverVideoScreen({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const screenRef = useRef<HTMLDivElement>(null);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const initPlayer = () => {
      if (!isMounted || !playerHostRef.current || !window.YT?.Player) return;

      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }

      playerRef.current = new window.YT.Player(playerHostRef.current, {
        videoId,
        playerVars: {
          controls: 0,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
          disablekb: 1,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            if (!isMounted) return;
            setIsMuted(e.target.isMuted());
          },
          onStateChange: (e) => {
            if (!isMounted) return;
            // 1 = PLAYING, 3 = BUFFERING
            setIsPlaying(e.data === 1 || e.data === 3);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };
    }

    return () => {
      isMounted = false;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      player.playVideo();
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const player = playerRef.current;
    if (!player) return;
    if (isMuted) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!screenRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      screenRef.current.requestFullscreen?.();
    }
  };

  // Controls are visible immediately when paused OR whenever cursor is over the screen
  const showControls = isHovered || !isPlaying;

  return (
    <div
      ref={screenRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={togglePlay}
      role="button"
      tabIndex={0}
      aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          togglePlay();
        }
      }}
      className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-[#0b0a14] select-none"
    >
      {/* YouTube Player Mount */}
      <div className="pointer-events-none absolute inset-0 h-full w-full">
        <div ref={playerHostRef} className="h-full w-full" />
      </div>

      {/* Bright Thumbnail Poster When Paused */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-250 ${
          !isPlaying ? "opacity-100" : "opacity-0"
        }`}
      >
        <img
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          className="h-full w-full object-cover brightness-105 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-slate-950/20" />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-md border border-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          01:45 • Watch Demo
        </span>
      </div>

      {/* Single Center Play / Pause Button */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          className={`flex h-16 w-16 items-center justify-center rounded-full shadow-[0_14px_35px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110 ${
            isPlaying
              ? "border border-white/30 bg-slate-950/75 text-white backdrop-blur-md"
              : "bg-white text-indigo-600 ring-4 ring-white/30"
          }`}
        >
          {isPlaying ? (
            <Pause className="h-6 w-6 fill-current" />
          ) : (
            <Play className="ml-1 h-7 w-7 fill-current" />
          )}
        </span>
      </div>

      {/* Bottom-Right Utility Controls (Mute & Fullscreen only) */}
      <div
        className={`absolute right-3 bottom-3 flex items-center gap-1.5 transition-opacity duration-200 ${
          showControls ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-black/70 text-white backdrop-blur-md transition hover:bg-indigo-600"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Fullscreen video"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-black/70 text-white backdrop-blur-md transition hover:bg-indigo-600"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
/* ------------------------------------------------------------------ */
/* Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function HowToCreateBill({
  gstVideoId,
  nonGstVideoId,
}: HowToCreateBillProps) {
  const [activeTab, setActiveTab] = useState<BillType>("gst");
  const [activeStep, setActiveStep] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stepsListRef = useRef<HTMLDivElement>(null);

  const currentMode = BILL_MODES[activeTab];
  const resolvedVideoId =
    activeTab === "gst"
      ? gstVideoId || currentMode.defaultVideoId
      : nonGstVideoId || currentMode.defaultVideoId;

  const handleModeKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;

    event.preventDefault();
    const nextTab =
      event.key === "Home"
        ? "gst"
        : event.key === "End"
          ? "nongst"
          : activeTab === "gst"
            ? "nongst"
            : "gst";

    setActiveTab(nextTab);
    document.getElementById(`bill-mode-${nextTab}-tab`)?.focus();
  };

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".htb-reveal",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setActiveStep(0);
    if (!stepsListRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".htb-step-card",
        { opacity: 0, x: 14 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }, stepsListRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      id="how-to-create-bill"
      aria-label="How to create GST and Non-GST bills in Vinimay"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#141030] via-[#0B0A16] to-[#0B0A16] px-4 py-14 text-white sm:px-6 sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute -top-32 left-1/2 h-[460px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.42)_0%,rgba(79,70,229,0.18)_45%,transparent_75%)] blur-3xl" />
        <div className="absolute -left-44 top-1/3 h-[340px] w-[340px] rounded-full bg-purple-600/30 blur-[120px]" />
        <div className="absolute -right-44 top-1/4 h-[360px] w-[360px] rounded-full bg-violet-600/30 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Compact Header + Inline Mode Toggle */}
        <header className="htb-reveal flex flex-col items-center text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-indigo-100 backdrop-blur-md">
            <Play className="h-2.5 w-2.5 fill-emerald-300 text-emerald-300" />
            <span>Billing Walkthrough</span>
          </div>

          <ArcHeading
            as="h2"
            className="text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-tight"
          >
            Create GST and Non-GST Invoices with Vinimay
          </ArcHeading>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-indigo-100/80 sm:text-base">
            Choose a GST invoice or a non-GST retail bill. Add a customer and
            products, review the tax calculation, then download, print, or share
            the bill through WhatsApp.
          </p>

          {/* Segmented Pill Switcher */}
          <div className="mt-5 flex flex-col items-center gap-2">
            <div
              role="tablist"
              aria-label="Select invoice tutorial type"
              className="relative inline-grid grid-cols-2 rounded-xl border border-white/20 bg-white/10 p-1 shadow-lg backdrop-blur-xl"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  activeTab === "nongst" ? "translate-x-full" : "translate-x-0"
                }`}
              />

              <button
                type="button"
                role="tab"
                id="bill-mode-gst-tab"
                aria-controls="bill-mode-panel"
                aria-selected={activeTab === "gst"}
                tabIndex={activeTab === "gst" ? 0 : -1}
                onKeyDown={handleModeKeyDown}
                onClick={() => setActiveTab("gst")}
                className={`relative z-10 flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-extrabold transition-colors duration-200 sm:px-6 sm:text-sm ${
                  activeTab === "gst"
                    ? "text-indigo-950"
                    : "text-white/85 hover:text-white"
                }`}
              >
                <FileCheck2
                  className={`h-4 w-4 ${
                    activeTab === "gst" ? "text-indigo-600" : "text-indigo-200"
                  }`}
                />
                <span>GST Tax Invoice</span>
              </button>

              <button
                type="button"
                role="tab"
                id="bill-mode-nongst-tab"
                aria-controls="bill-mode-panel"
                aria-selected={activeTab === "nongst"}
                tabIndex={activeTab === "nongst" ? 0 : -1}
                onKeyDown={handleModeKeyDown}
                onClick={() => setActiveTab("nongst")}
                className={`relative z-10 flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-extrabold transition-colors duration-200 sm:px-6 sm:text-sm ${
                  activeTab === "nongst"
                    ? "text-indigo-950"
                    : "text-white/85 hover:text-white"
                }`}
              >
                <Zap
                  className={`h-4 w-4 ${
                    activeTab === "nongst"
                      ? "text-purple-600"
                      : "text-indigo-200"
                  }`}
                />
                <span>Non-GST Retail Bill</span>
              </button>
            </div>

            <span
              className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wide ${currentMode.pillBg}`}
            >
              {currentMode.tagline}
            </span>
          </div>
        </header>

        {/* Side-by-Side Stage: Clean Laptop Left + 3 Steps Right */}
        <div
          id="bill-mode-panel"
          role="tabpanel"
          aria-labelledby={`bill-mode-${activeTab}-tab`}
          tabIndex={0}
          className="htb-reveal mt-8 grid grid-cols-1 items-center gap-6 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300/70 lg:mt-10 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Column (7 cols): Laptop Frame with Hover-Only Controls */}
          <div className="lg:col-span-7">
            <div className="mx-auto w-full">
              <div className="rounded-t-[18px] border border-white/20 bg-gradient-to-b from-[#232138] to-[#141224] p-2 shadow-[0_24px_60px_-15px_rgba(8,5,30,0.8)] sm:p-3">
                {/* Top Status Bar */}
                <div className="mb-2 flex items-center justify-between px-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-white/65">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    <span>vinimay.app • {currentMode.shortName}</span>
                  </div>
                  <div className="w-8" />
                </div>

                {/* Chromeless Hover-Only Video Container */}
                <HoverVideoScreen
                  key={`${activeTab}-${resolvedVideoId}`}
                  videoId={resolvedVideoId}
                  title={`${currentMode.name} Tutorial`}
                />
              </div>

              {/* Slim Metallic Laptop Base */}
              <div className="relative -mx-[2.5%]">
                <div className="relative h-2.5 rounded-b-[16px] rounded-t-[2px] bg-gradient-to-b from-[#f4f4f9] via-[#d2d3e2] to-[#9b9db5] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_20px_rgba(10,6,35,0.55)] sm:h-3">
                  <div className="absolute left-1/2 top-0 h-1 w-[14%] -translate-x-1/2 rounded-b-md bg-[#a8a9bf]" />
                </div>
                <div
                  aria-hidden="true"
                  className="mx-auto -mt-0.5 h-3.5 w-[85%] rounded-full bg-black/50 blur-lg"
                />
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive 3-Step List */}
          <div ref={stepsListRef} className="flex flex-col gap-3 lg:col-span-5">
            {currentMode.steps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep === idx;

              return (
                <button
                  key={`${activeTab}-${step.number}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`htb-step-card group relative cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1b1448] ${
                    isSelected
                      ? "-translate-y-0.5 border-indigo-200 bg-white text-slate-900 shadow-[0_16px_36px_-10px_rgba(12,8,45,0.65)] ring-1 ring-indigo-200/60"
                      : "border-white/20 bg-white/[0.08] text-white backdrop-blur-md hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.13]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : "bg-white/15 text-indigo-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-black tracking-wider ${
                            isSelected ? "text-indigo-600" : "text-emerald-300"
                          }`}
                        >
                          STEP {step.number}
                        </span>
                      </div>

                      <h3
                        className={`mt-1 text-sm font-extrabold leading-snug sm:text-base ${
                          isSelected ? "text-slate-900" : "text-white"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`mt-1 text-xs leading-relaxed sm:text-[13px] ${
                          isSelected ? "text-slate-600" : "text-indigo-100/75"
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Assurance Strip */}
        <footer className="htb-reveal mt-8 flex flex-col items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 backdrop-blur-md sm:mt-10 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-semibold text-indigo-100">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              100% Free Forever
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Printer className="h-3.5 w-3.5 text-indigo-300" />
              Thermal, A4 &amp; A5 Multi-Format
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Share2 className="h-3.5 w-3.5 text-sky-300" />
              Direct WhatsApp &amp; PDF Share
            </span>
          </div>

          <a
            href="#quick-inquiry-form"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-extrabold text-indigo-950 shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Receipt className="h-3.5 w-3.5 text-indigo-600" />
            <span>Ask About Free Billing</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-indigo-600" />
          </a>
        </footer>
      </div>
    </section>
  );
}
