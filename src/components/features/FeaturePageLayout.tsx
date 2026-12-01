"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArcHeading from "@/components/common/ArcHeading";
import {
  ArrowDown,
  ArrowUpRight,
  Layers,
  Cpu,
  ShieldCheck,
  Sparkles,
  Package,
  Boxes,
  Receipt,
  Users,
  BarChart3,
  QrCode,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Home,
  FileText,
  PieChart,
  User,
  Download,
  Wifi,
  Battery,
  Signal,
  Bell,
  ChevronDown,
} from "lucide-react";

const MODULE_ICONS = [Layers, Cpu, ShieldCheck, Sparkles];

function stripLeadingEmoji(text: string): string {
  return text
    .replace(
      /^[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\s]+/gu,
      ""
    )
    .trim();
}

/* =========================================================================
   SHARED TYPES FOR REUSABLE SECTIONS
   ========================================================================= */

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
}

export interface CapabilitiesSectionData {
  headline: string;
  items: CapabilityItem[];
}

export interface LayoutWorkflowStep {
  id: string;
  title: string;
  category: string;
  badgeTime: string;
  badgeTag: string;
  previewVariant: "catalog" | "inventory" | "billing" | "parties" | "reports";
}

export interface WorkflowSectionData {
  titlePrefix: string;
  handwrittenScript?: string;
  titleSuffix?: string;
  subtitle?: string;
  steps: LayoutWorkflowStep[];
}

export interface FeaturePageLayoutProps {
  badge: string;
  title: string;
  lead?: string;
  trustChips?: string[];
  screenComponent?: React.ReactNode;
  capabilities?: CapabilitiesSectionData;
  workflow?: WorkflowSectionData;
  children?: React.ReactNode;
  backgroundImage?: string;
}

/* =========================================================================
   INTERNAL 1: PHONE SCREEN CARD CONTENT
   ========================================================================= */

function PhoneScreenCard({
  item,
  isCenter,
}: {
  item: LayoutWorkflowStep;
  isCenter: boolean;
}) {
  const variant = item.previewVariant;

  const themes = {
    catalog: {
      accent: "text-violet-700",
      pill: "bg-violet-950/90 text-violet-100 border-violet-700/40",
      surface: "from-[#f4f1ea] via-[#ebe5d9] to-[#dfd7c8]",
      cardAccentBg: "bg-violet-600",
      Icon: Package,
      statusLabel: "ACTIVE CATALOG",
      metricLabel: "SKU & HSN Mapping",
      metricValue: "100% Verified",
      codeSnippet: "HSN 6802 • GST 18%",
    },
    inventory: {
      accent: "text-emerald-700",
      pill: "bg-emerald-950/90 text-emerald-100 border-emerald-700/40",
      surface: "from-[#eef3ef] via-[#e2ebe4] to-[#d3e0d6]",
      cardAccentBg: "bg-emerald-600",
      Icon: Boxes,
      statusLabel: "LIVE STOCK SYNC",
      metricLabel: "Auto Status Guard",
      metricValue: "Real-Time Sync",
      codeSnippet: "4,280 Units • 3 Warehouses",
    },
    billing: {
      accent: "text-indigo-700",
      pill: "bg-indigo-950/90 text-indigo-100 border-indigo-700/40",
      surface: "from-[#f0eff5] via-[#e4e2ee] to-[#d6d3e5]",
      cardAccentBg: "bg-indigo-600",
      Icon: Receipt,
      statusLabel: "E-INVOICE & GST",
      metricLabel: "WhatsApp PDF Dispatch",
      metricValue: "IRN & QR Ready",
      codeSnippet: "INV-2026-0842 • ₹1,48,500",
    },
    parties: {
      accent: "text-amber-700",
      pill: "bg-amber-950/90 text-amber-100 border-amber-700/40",
      surface: "from-[#f6f1e8] via-[#ede4d4] to-[#e2d5be]",
      cardAccentBg: "bg-amber-600",
      Icon: Users,
      statusLabel: "PARTY LEDGER",
      metricLabel: "Running Balance",
      metricValue: "Auto-Reconciled",
      codeSnippet: "Credit Limit • 0 Overdue",
    },
    reports: {
      accent: "text-teal-700",
      pill: "bg-teal-950/90 text-teal-100 border-teal-700/40",
      surface: "from-[#edf3f2] via-[#dfeae8] to-[#cfe0dd]",
      cardAccentBg: "bg-teal-600",
      Icon: BarChart3,
      statusLabel: "GSTR & AUDIT",
      metricLabel: "Trial Balance Check",
      metricValue: "JSON Export Ready",
      codeSnippet: "GSTR-1 & 3B • Matched",
    },
  };

  const theme = themes[variant] || themes.reports;
  const Icon = theme.Icon;

  return (
    <div
      className={`w-full h-full rounded-[24px] bg-gradient-to-br ${theme.surface} border ${
        isCenter
          ? "border-stone-300/80 shadow-[0_12px_32px_-8px_rgba(28,25,23,0.12)]"
          : "border-stone-300/50 shadow-md"
      } p-4 flex flex-col justify-between select-none relative overflow-hidden`}
    >
      {/* Subtle Ambient Architectural Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(255,255,255,0.9) 0%, transparent 55%), radial-gradient(circle at 15% 85%, rgba(120,113,108,0.14) 0%, transparent 50%)",
        }}
      />

      {/* Top Row inside Card */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-semibold tracking-wider uppercase border backdrop-blur-md ${theme.pill}`}
        >
          <Icon className="w-2.5 h-2.5" />
          {item.badgeTime}
        </span>

        <button
          type="button"
          aria-label="Download preview"
          className="w-7 h-7 rounded-full bg-stone-900/75 hover:bg-stone-900 text-white backdrop-blur-md flex items-center justify-center shadow-sm transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Editorial Visual Card */}
      <div className="relative z-10 my-auto py-2">
        <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white p-4 shadow-[0_10px_28px_-6px_rgba(28,25,23,0.08)]">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[9px] font-mono font-semibold uppercase tracking-[0.14em] text-stone-400">
              {theme.statusLabel}
            </span>
            <CheckCircle2 className={`w-4 h-4 ${theme.accent}`} />
          </div>

          <h4 className="text-[16px] font-bold text-stone-900 leading-snug mb-1 line-clamp-2">
            {item.title}
          </h4>

          <p className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">
            {item.category}
          </p>

          {/* Mini Live Data Strip */}
          <div className="mt-3 px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-200/70 flex items-center justify-between">
            <span className="text-[10px] font-mono text-stone-600 truncate">
              {theme.codeSnippet}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${theme.cardAccentBg} animate-pulse`}
            />
          </div>

          <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
            <div>
              <div className="text-[9px] uppercase tracking-wider text-stone-400">
                {theme.metricLabel}
              </div>
              <div className={`text-xs font-bold ${theme.accent}`}>
                {theme.metricValue}
              </div>
            </div>
            {variant === "billing" ? (
              <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100">
                <QrCode className="w-5 h-5 text-indigo-600" />
              </div>
            ) : (
              <div className="p-1.5 rounded-lg bg-stone-50 border border-stone-200/60">
                <TrendingUp className={`w-4 h-4 ${theme.accent}`} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Frosted Status Pill */}
      <div className="relative z-10 flex items-center justify-between text-[10px] text-stone-700 bg-white/85 backdrop-blur-md border border-white/90 rounded-xl px-3 py-2 shadow-2xs">
        <span className="font-semibold truncate">{item.badgeTag}</span>
        <span className="font-mono text-stone-950 font-bold shrink-0">
          Verified ✓
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   INTERNAL 2: FULL-WIDTH CENTER-PHONE PERSPECTIVE WORKFLOW CAROUSEL
   ========================================================================= */

function PhoneWorkflowCarousel({
  steps,
  industryBadge,
}: {
  steps: LayoutWorkflowStep[];
  industryBadge: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = steps.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeStep = steps[activeIndex];

  return (
    <div className="relative w-full py-4 sm:py-8">
      {/* Full-Bleed Wide Interactive Stage */}
      <div className="relative w-full max-w-[1440px] mx-auto h-[620px] sm:h-[670px] overflow-hidden">
        {/* Left Navigation Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous workflow step"
          className="absolute left-4 sm:left-10 lg:left-16 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/95 hover:bg-white text-stone-700 hover:text-stone-950 border border-stone-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 stroke-[1.75]" />
        </button>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next workflow step"
          className="absolute right-4 sm:right-10 lg:right-16 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/95 hover:bg-white text-stone-700 hover:text-stone-950 border border-stone-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 stroke-[1.75]" />
        </button>

        {/* LAYER 1: Wide Perspective Sliding Cards Track */}
        <div className="absolute inset-0 flex items-center justify-center">
          {steps.map((step, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            if (absOffset > 3) return null;

            const translateX = offset * 285;
            const scale = isCenter
              ? 1
              : absOffset === 1
                ? 0.91
                : absOffset === 2
                  ? 0.82
                  : 0.74;
            const blurPx = isCenter
              ? 0
              : absOffset === 1
                ? 1.5
                : absOffset === 2
                  ? 4.5
                  : 8;
            const opacity = isCenter
              ? 1
              : absOffset === 1
                ? 0.92
                : absOffset === 2
                  ? 0.65
                  : 0.35;
            const zIndex = isCenter ? 25 : 15 - absOffset;

            return (
              <div
                key={step.id}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale})`,
                  filter: `blur(${blurPx}px)`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[282px] sm:w-[300px] h-[355px] sm:h-[380px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCenter ? "pointer-events-auto" : "cursor-pointer"
                }`}
              >
                <PhoneScreenCard item={step} isCenter={isCenter} />
              </div>
            );
          })}
        </div>

        {/* LAYER 2: Ultra-Premium Titanium iPhone 16 Pro Mockup Shell */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          {/* Hardware Side Buttons */}
          <div className="hidden sm:block absolute -left-[3px] top-[115px] w-[3px] h-7 bg-gradient-to-b from-stone-400 via-stone-600 to-stone-400 rounded-l-sm" />
          <div className="hidden sm:block absolute -left-[3px] top-[162px] w-[3px] h-12 bg-gradient-to-b from-stone-400 via-stone-600 to-stone-400 rounded-l-sm" />
          <div className="hidden sm:block absolute -left-[3px] top-[222px] w-[3px] h-12 bg-gradient-to-b from-stone-400 via-stone-600 to-stone-400 rounded-l-sm" />
          <div className="hidden sm:block absolute -right-[3px] top-[178px] w-[3px] h-16 bg-gradient-to-b from-stone-400 via-stone-600 to-stone-400 rounded-r-sm" />

          {/* Outer Brushed Titanium Frame */}
          <div className="w-[314px] sm:w-[334px] h-[605px] sm:h-[645px] rounded-[54px] bg-gradient-to-b from-stone-400 via-stone-700 to-stone-500 p-[3px] shadow-[0_35px_90px_-15px_rgba(28,25,23,0.32),0_12px_30px_-8px_rgba(28,25,23,0.18)]">
            {/* Inner Obsidian Glass Bezel */}
            <div className="w-full h-full rounded-[51px] bg-stone-950 p-[9px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]">
              {/* Crisp White OLED Screen */}
              <div className="w-full h-full rounded-[42px] bg-white flex flex-col justify-between overflow-hidden relative">
                {/* Top Status Bar & Dynamic Island */}
                <div className="px-7 pt-3.5 pb-2 flex items-center justify-between text-[12px] font-semibold text-stone-950 bg-white z-30">
                  <span className="tracking-tight">9:41</span>

                  <div className="w-[92px] h-[25px] bg-black rounded-full flex items-center justify-end px-2.5 shadow-inner">
                    <div className="w-3 h-3 rounded-full bg-[#111827] border border-stone-800 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-indigo-400/50" />
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-stone-900">
                    <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
                    <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
                    <Battery className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>

                {/* App Header Inside Phone */}
                <div className="px-4 pt-1.5 pb-3 bg-white z-30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full border border-stone-200/90 bg-white flex items-center justify-center text-stone-700 text-sm shadow-2xs">
                        ‹
                      </span>
                      <span className="text-[17px] font-semibold text-stone-900 tracking-tight truncate max-w-[175px]">
                        {industryBadge}
                      </span>
                    </div>

                    <div className="relative w-7 h-7 rounded-full bg-stone-100 border border-stone-200/80 flex items-center justify-center text-stone-700">
                      <Bell className="w-3.5 h-3.5" />
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-white" />
                    </div>
                  </div>

                  {/* Horizontal Pill Filter Bar */}
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    {steps.slice(0, 3).map((s, i) => {
                      const active = i === activeIndex % 3;
                      return (
                        <span
                          key={s.id}
                          className={`px-2.5 py-1 rounded-full text-[9px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
                            active
                              ? "bg-white text-stone-950 border border-stone-900 shadow-2xs"
                              : "bg-stone-50/80 text-stone-500 border border-transparent"
                          }`}
                        >
                          {active ? `✦ ${s.badgeTag}` : `✧ ${s.badgeTag}`}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Center Viewport Window */}
                <div className="flex-1 w-full" />

                {/* Floating Capsule CTA + Bottom App Dock */}
                <div className="pt-2 bg-white z-30 flex flex-col items-center">
                  <div className="mb-1.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200/90 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.08)] text-[11px] font-medium text-stone-800">
                    <Sparkles className="w-3.5 h-3.5 text-stone-700" />
                    <span>{activeStep?.badgeTime || "Instant Sync"}</span>
                  </div>

                  <ChevronDown className="w-3 h-3 text-stone-300 mb-1.5" />

                  {/* Elevated Bottom Tab Navigation Bar */}
                  <div className="w-full pt-2.5 pb-2 px-3 rounded-t-[22px] bg-white border-t border-stone-100 shadow-[0_-6px_20px_rgba(0,0,0,0.03)] flex items-center justify-around text-[9px] font-medium text-stone-400">
                    <div className="flex flex-col items-center gap-1 text-stone-950 font-semibold">
                      <Home className="w-4 h-4 stroke-[2]" />
                      <span>Overview</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <FileText className="w-4 h-4 stroke-[1.75]" />
                      <span>Billing</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Boxes className="w-4 h-4 stroke-[1.75]" />
                      <span>Stock</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <PieChart className="w-4 h-4 stroke-[1.75]" />
                      <span>GSTR</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-4 h-4 rounded-full bg-stone-800 text-white flex items-center justify-center">
                        <User className="w-2.5 h-2.5" />
                      </div>
                      <span>Parties</span>
                    </div>
                  </div>

                  {/* iOS Home Indicator Bar */}
                  <div className="w-28 h-1 rounded-full bg-stone-950 mb-2 mt-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Luminous Step Selector Dots & Active Step Pill Below Phone */}
      <div className="max-w-lg mx-auto text-center mt-6 px-4">
        <div className="flex items-center justify-center gap-2 mb-3.5">
          {steps.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to step ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-[#8B77FF] shadow-[0_0_12px_#8B77FF]"
                  : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.07] border border-white/10 backdrop-blur-sm">
          <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300">
            Step 0{activeIndex + 1} / 0{total}
          </span>
          <span className="text-white/25">•</span>
          <span className="text-xs sm:text-sm text-white font-semibold">
            {activeStep?.title}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   MAIN REUSABLE FEATURE PAGE LAYOUT
   ========================================================================= */

   

export default function FeaturePageLayout({
  badge,
  title,
  lead,
  trustChips = [
    "100% GST Compliant",
    "Easy to use",
    "No accounting knowledge needed",
  ],
  screenComponent,
  capabilities,
  workflow,
  children,
}: FeaturePageLayoutProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const mediaBlockRef = useRef<HTMLDivElement | null>(null);
  const outerMediaRef = useRef<HTMLDivElement | null>(null);
  const innerMediaRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const validChips = (trustChips || []).filter(
    (chip) => chip?.trim().length > 0
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            scrub: 0.3,
            start: "top top",
            end: "max",
          },
        });
      }

      if (!prefersReducedMotion) {
        const metaEl = heroRef.current?.querySelector(".hero-meta-reveal");
        if (metaEl) {
          gsap.fromTo(
            metaEl,
            { y: -14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.1 }
          );
        }

        const titleEl = heroRef.current?.querySelector(".feature-title-reveal");
        if (titleEl) {
          gsap.fromTo(
            titleEl,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              delay: 0.18,
            }
          );
        }

        const leadEl = heroRef.current?.querySelector(".feature-lead-reveal");
        if (leadEl) {
          gsap.fromTo(
            leadEl,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              delay: 0.32,
            }
          );
        }

        const chipEls = heroRef.current?.querySelectorAll(
          ".feature-chip-reveal"
        );
        if (chipEls && chipEls.length > 0) {
          gsap.fromTo(
            chipEls,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              duration: 0.6,
              ease: "power3.out",
              delay: 0.42,
            }
          );
        }

        const screenEl = heroRef.current?.querySelector(
          ".feature-screen-reveal"
        );
        if (screenEl) {
          gsap.fromTo(
            screenEl,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              delay: 0.5,
            }
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const hasMedia = Boolean(backgroundImage || screenComponent);

  return (
    <div className="w-full bg-[#F8F6F1] text-stone-950 min-h-screen overflow-x-clip selection:bg-[#635CB7] selection:text-white">
      {/* Top Reading Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 h-[3px] w-full bg-[#1fb487] origin-left scale-x-0 z-[120] pointer-events-none"
      />

      {/* HERO SECTION (KEPT EXACTLY AS PROVIDED) */}
      <header
        ref={heroRef}
        className="relative w-full bg-[#F8F6F1] text-stone-950 border-b border-stone-900/10 overflow-hidden"
      >
        {/* Brand Indigo Header Strip for White Fixed Navbar */}
        <div
          aria-hidden="true"
          className="w-full h-24 sm:h-18 bg-[#8B77FF] border-b border-[#8B77FF] shadow-[0_8px_24px_-8px_rgba(99,92,183,0.45)] relative z-10"
        />

        {/* Subtle Architectural Hairlines & Ambient Violet Glow (#8B77FF) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-16 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#8B77FF]/25 blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[-5%] w-[520px] h-[520px] rounded-full bg-[#8B77FF]/12 blur-[110px]" />

          <div className="max-w-[1380px] mx-auto h-full border-x border-stone-900/[0.06] relative">
            <div className="hidden lg:block absolute top-0 bottom-0 left-[66.666%] w-px bg-stone-900/[0.06]" />
          </div>
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-16 sm:pb-24">
          {/* 1. Top Architectural Specification Bar */}
          <div className="hero-meta-reveal flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-stone-900/10">
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#635CB7] text-white text-[10px] font-mono font-bold">
                ✦
              </span>
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.22em] text-stone-800">
                {badge}
              </span>
            </div>

            <div className="flex items-center gap-6 text-[11px] font-mono uppercase tracking-[0.16em] text-stone-500">
              <span className="hidden sm:inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                Real-Time GST &amp; E-Way Sync
              </span>
              <span className="text-stone-400">/</span>
              <span className="text-stone-800 font-semibold">Edition 2026</span>
            </div>
          </div>

          {/* 2. Asymmetric Split-Rail Editorial Core */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left 8 Columns: Monumental Display Typography */}
            <div className="lg:col-span-8 lg:pr-10">
              <h1 className="feature-title-reveal text-[40px] sm:text-[60px] md:text-[72px] lg:text-[78px] font-bold tracking-[-0.04em] leading-[1.02] text-stone-950">
                {title}
              </h1>

              {/* Tactile Architectural Module Cards */}
              {validChips.length > 0 && (
                <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                  {validChips.map((chip, idx) => {
                    const Icon = MODULE_ICONS[idx % MODULE_ICONS.length];
                    const cleanLabel = stripLeadingEmoji(chip);

                    return (
                      <div
                        key={idx}
                        className="feature-chip-reveal group relative rounded-2xl bg-white/90 hover:bg-white border border-stone-900/[0.08] hover:border-[#635CB7]/40 p-4 sm:p-5 transition-all duration-300 shadow-[0_6px_20px_-8px_rgba(28,25,23,0.06)] hover:shadow-[0_14px_30px_-10px_rgba(99,92,183,0.18)] hover:-translate-y-0.5 flex flex-col justify-between min-h-[118px]"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="w-8 h-8 rounded-xl bg-[#635CB7]/10 group-hover:bg-[#635CB7] text-[#635CB7] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                            <Icon className="w-4 h-4 stroke-[2]" />
                          </span>

                          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-stone-400 group-hover:text-[#635CB7] transition-colors">
                            0{idx + 1}
                          </span>
                        </div>

                        <div className="flex items-end justify-between gap-2">
                          <span className="text-[13.5px] sm:text-[14px] font-semibold text-stone-900 leading-snug">
                            {cleanLabel}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-stone-300 group-hover:text-[#635CB7] transition-colors" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right 4 Columns: Editorial Lead + Tactile Action Card */}
            <div className="lg:col-span-4 lg:pl-6 flex flex-col justify-between h-full">
              <div className="rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-7 sm:p-8 shadow-[0_20px_50px_-20px_rgba(139,119,255,0.2)]">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-stone-400 mb-5">
                  <span>Executive Brief</span>
                  <span className="text-[#635CB7] font-semibold">● Live</span>
                </div>

                {lead && (
                  <p className="feature-lead-reveal text-[15px] sm:text-base text-stone-700 leading-[1.68] mb-8">
                    {lead}
                  </p>
                )}

                <div className="flex flex-col gap-3">
                  <a
                    href="#content-start"
                    className="group w-full inline-flex items-center justify-between gap-3 px-6 py-4 rounded-2xl bg-stone-950 hover:bg-[#635CB7] text-white text-sm font-semibold tracking-tight transition-all duration-300 shadow-[0_12px_28px_-8px_rgba(139,119,255,0.45)] hover:-translate-y-0.5"
                  >
                    <span className="text-left">Explore {badge} Flow</span>
                    <span className="w-7 h-7 shrink-0 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>

                <div className="mt-6 pt-5 border-t border-stone-200/70 flex items-center justify-between text-[11px] text-stone-500">
                  <span>Zero Manual Reconciliation</span>
                  <span className="font-mono font-semibold text-stone-900">
                    100% Audit-Ready
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Optional Screen Mockup Stage */}
          {screenComponent && (
            <div className="feature-screen-reveal w-full mt-14 sm:mt-20 relative z-30">
              {screenComponent}
            </div>
          )}
        </div>
      </header>

      {/* BUILT-IN REUSABLE CONTENT SECTIONS */}
      <div id="content-start" className="w-full relative z-10">
        {/* SECTION 1: ROYAL INDIGO STAGE — CENTER-PHONE WORKFLOW */}
        {workflow && workflow.steps?.length > 0 && (
          <section className="relative py-24 sm:py-32 bg-gradient-to-b from-[#171333] via-[#1F1A47] to-[#14112B] text-white border-t border-[#8B77FF]/25 overflow-hidden selection:bg-[#8B77FF] selection:text-white">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[860px] h-[540px] rounded-full bg-[#8B77FF]/30 blur-[140px]" />
              <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full bg-[#635CB7]/45 blur-[90px]" />
              <div className="max-w-[1380px] mx-auto h-full border-x border-white/[0.06]" />
            </div>

            <div className="max-w-4xl mx-auto px-6 sm:px-10 relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#8B77FF]/40 backdrop-blur-md mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8B77FF] animate-pulse" />
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-indigo-100">
                    Seamless Daily Flow
                  </span>
                </div>

                <ArcHeading
                  as="h2"
                  className="text-3xl sm:text-4xl md:text-[54px] font-bold text-white tracking-[-0.035em] leading-[1.08] mb-6"
                >
                  {workflow.titlePrefix}{" "}
                  {workflow.handwrittenScript && (
                    <span className="text-[#B5A8FF] italic font-serif font-normal">
                      {workflow.handwrittenScript}
                    </span>
                  )}{" "}
                  {workflow.titleSuffix}
                </ArcHeading>

                {workflow.subtitle && (
                  <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-5 py-2.5 rounded-2xl bg-white/[0.06] border border-white/12 backdrop-blur-md shadow-[0_8px_24px_-6px_rgba(0,0,0,0.3)]">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] px-2 py-0.5 rounded-md bg-[#635CB7] text-white">
                      CORE ENGINE
                    </span>
                    <p className="text-xs sm:text-sm text-indigo-100/90 font-medium tracking-tight">
                      {workflow.subtitle}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="relative z-10 w-full">
              <PhoneWorkflowCarousel
                steps={workflow.steps}
                industryBadge={badge}
              />
            </div>
          </section>
        )}

        {/* SECTION 2: LUMINOUS INDIGO CAPABILITIES BENTO GRID */}
        {capabilities && capabilities.items?.length > 0 && (
          <section className="relative py-24 sm:py-32 bg-white border-t border-[#635CB7]/12 overflow-hidden selection:bg-[#635CB7] selection:text-white">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
            >
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#8B77FF]/14 blur-[130px]" />
              <div className="max-w-[1380px] mx-auto h-full border-x border-[#635CB7]/[0.07]" />
            </div>

            <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 sm:mb-16 border-b border-[#635CB7]/12">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F4F2FF] border border-[#8B77FF]/25 mb-5">
                    <span className="w-2 h-2 rounded-full bg-[#635CB7]" />
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#635CB7]">
                      Built For {badge}
                    </span>
                  </div>

                  <ArcHeading
                    as="h2"
                    className="text-3xl sm:text-4xl md:text-[46px] font-bold text-[#14112B] tracking-[-0.03em] leading-[1.12]"
                  >
                    {capabilities.headline}
                  </ArcHeading>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-[#6B658E]">
                  <span>0{capabilities.items.length} Core Modules</span>
                  <span className="text-[#8B77FF]">/</span>
                  <span className="text-[#14112B] font-semibold">
                    Precision Engine
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {capabilities.items.map((item, idx) => {
                  const isFeatured = idx === 0;

                  return (
                    <div
                      key={item.number}
                      className={`group relative rounded-[28px] p-8 sm:p-10 transition-all duration-300 overflow-hidden flex flex-col justify-between hover:-translate-y-1 ${
                        isFeatured
                          ? "bg-gradient-to-br from-[#635CB7] via-[#534CA6] to-[#3B3480] text-white shadow-[0_24px_60px_-15px_rgba(99,92,183,0.45)] border border-[#8B77FF]/40"
                          : "bg-[#F7F5FF] hover:bg-white text-[#14112B] border border-[#635CB7]/15 hover:border-[#8B77FF]/50 shadow-[0_10px_30px_-15px_rgba(99,92,183,0.12)] hover:shadow-[0_24px_50px_-16px_rgba(139,119,255,0.25)]"
                      }`}
                    >
                      {isFeatured ? (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#8B77FF]/35 blur-3xl"
                        />
                      ) : (
                        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#635CB7] via-[#8B77FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      )}

                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute -right-3 -bottom-6 text-[115px] font-mono font-bold leading-none transition-colors duration-300 ${
                          isFeatured
                            ? "text-white/[0.08]"
                            : "text-[#635CB7]/[0.06] group-hover:text-[#8B77FF]/[0.12]"
                        }`}
                      >
                        {item.number}
                      </span>

                      <div>
                        <div className="flex items-center justify-between mb-8">
                          <span
                            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all duration-300 ${
                              isFeatured
                                ? "bg-white/15 text-white border border-white/25 backdrop-blur-md"
                                : "bg-white group-hover:bg-[#635CB7] text-[#635CB7] group-hover:text-white border border-[#635CB7]/20 group-hover:border-[#635CB7] shadow-2xs"
                            }`}
                          >
                            <span>MODULE</span>
                            <span>{item.number}</span>
                          </span>

                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              isFeatured
                                ? "bg-white/15 text-white border border-white/20"
                                : "bg-white border border-[#635CB7]/15 text-[#635CB7] group-hover:bg-[#F4F2FF]"
                            }`}
                          >
                            <span className="text-xs font-mono">↗</span>
                          </div>
                        </div>

                        <h3
                          className={`text-xl sm:text-[24px] font-bold tracking-[-0.02em] leading-snug mb-3.5 transition-colors ${
                            isFeatured
                              ? "text-white"
                              : "text-[#14112B] group-hover:text-[#635CB7]"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={`text-sm sm:text-[15.5px] leading-[1.68] relative z-10 max-w-md ${
                            isFeatured ? "text-indigo-100/90" : "text-[#4A446B]"
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>

                      <div
                        className={`relative z-10 mt-8 pt-5 border-t flex items-center justify-between text-[11px] font-mono uppercase tracking-wider ${
                          isFeatured
                            ? "border-white/15 text-indigo-200"
                            : "border-[#635CB7]/12 text-[#6B658E]"
                        }`}
                      >
                        <span>Automated Ledger Sync</span>
                        <span
                          className={`font-semibold transition-opacity ${
                            isFeatured
                              ? "text-white"
                              : "text-[#635CB7] opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          Active ✓
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* EXTRA PAGE-SPECIFIC SECTIONS (e.g. Blogs, FAQ, etc.) */}
        {children}
      </div>
    </div>
  );
}