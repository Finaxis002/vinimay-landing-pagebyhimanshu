"use client";

/**
 * PinnedShowcase (desktop, lg+ only)
 * Interactive desktop + mobile mockup showcase synced with module copy.
 * Switches tabs strictly via user interaction (sidebar, phone tap, or indicator dots).
 */

import React, { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { OsmoRoll } from "../common/OsmoRoll";
import { DASHBOARD_TABS, type DashboardTab } from "@/content/dashboard-tabs";
import {
  VinimayAppShell,
  DashboardScreen,
  CompaniesScreen,
  InvoiceScreen,
  TripsScreen,
  RestaurantScreen,
  GymFitnessScreen,
  InventoryScreen,
  PropertiesScreen,
  UsersScreen,
  MobileMockupScreen,
} from "@/components/dashboard-mockup";

const TAB_KEYS = [
  "dashboard",
  "companies",
  "invoice",
  "trips",
  "attendo",
  "poss",
  "inventory",
  "properties",
  "users",
] as const;

export interface PinnedShowcaseProps {
  sectionRef?: RefObject<HTMLElement | null>;
  targetRef?: RefObject<HTMLDivElement | null>;
  stageRef?: RefObject<HTMLDivElement | null>;
  copyWrapRef?: RefObject<HTMLDivElement | null>;
  activeKey?: string;
  isLoading?: boolean;
  onNavigate?: (key: string) => void;
}

export default function PinnedShowcase({
  sectionRef: externalSectionRef,
  targetRef: externalTargetRef,
  stageRef: externalStageRef,
  copyWrapRef: externalCopyWrapRef,
  activeKey: controlledActiveKey,
  isLoading: controlledIsLoading,
  onNavigate: controlledOnNavigate,
}: PinnedShowcaseProps) {
  const [internalActiveKey, setInternalActiveKey] = useState<string>("dashboard");
  const [internalIsLoading, setInternalIsLoading] = useState<boolean>(false);

  const activeKey = controlledActiveKey ?? internalActiveKey;
  const isLoading = controlledIsLoading ?? internalIsLoading;

  const internalSectionRef = useRef<HTMLElement | null>(null);
  const internalTargetRef = useRef<HTMLDivElement | null>(null);
  const internalStageRef = useRef<HTMLDivElement | null>(null);
  const internalCopyWrapRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = externalSectionRef ?? internalSectionRef;
  const targetRef = externalTargetRef ?? internalTargetRef;
  const stageRef = externalStageRef ?? internalStageRef;
  const copyWrapRef = externalCopyWrapRef ?? internalCopyWrapRef;

  const copyRef = useRef<HTMLDivElement | null>(null);
  const isFirstCopyRender = useRef(true);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const tab: DashboardTab = DASHBOARD_TABS[activeKey] || DASHBOARD_TABS.dashboard;
  const currentIdx = TAB_KEYS.indexOf(activeKey as (typeof TAB_KEYS)[number]);

  const handleNavigate = (key: string) => {
    if (controlledOnNavigate) {
      controlledOnNavigate(key);
      return;
    }
    if (key === activeKey) return;
    setInternalIsLoading(true);
    setInternalActiveKey(key);

    if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
    loadingTimeoutRef.current = setTimeout(() => {
      setInternalIsLoading(false);
    }, 220);
  };

  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
    };
  }, []);

  // Pin the showcase cleanly once the hero mockup lands on the right (no scroll-driven tab changes or parallax)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=100%",
        pin: true,
        anticipatePin: 1,
        refreshPriority: 0,
      });
    });

    return () => {
      mm.revert();
    };
  }, [sectionRef]);

  // Text swaps in with a small slide each time the user picks a new tab
  useEffect(() => {
    if (isFirstCopyRender.current) {
      isFirstCopyRender.current = false;
      return;
    }
    if (!copyRef.current) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      copyRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", force3D: true },
    );
  }, [activeKey]);

  const getSlideClass = (key: string) => {
    const idx = TAB_KEYS.indexOf(key as (typeof TAB_KEYS)[number]);
    if (idx === currentIdx)
      return "opacity-100 [transform:translate3d(0,0,0)_scale(1)] z-10";
    if (idx < currentIdx)
      return "opacity-0 [transform:translate3d(-105%,0,0)_scale(0.9)] z-0 pointer-events-none";
    return "opacity-0 [transform:translate3d(105%,0,0)_scale(0.9)] z-0 pointer-events-none";
  };

  return (
    <section
      ref={sectionRef}
      id="pinned-showcase"
      className="relative z-10 hidden h-screen items-center overflow-hidden bg-white text-slate-900 lg:flex"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-10 px-8">
        {/* LEFT: text synced with the active screen */}
        <div ref={copyWrapRef}>
          <div ref={copyRef} className="text-left">
            <h2 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">
              {tab.heading}
            </h2>
            <p className="mb-6 max-w-md text-lg leading-relaxed text-slate-600">{tab.desc}</p>
            <a
              href="https://vinimay.sharda.co.in/knowledge-base"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 border-b-2 border-emerald-500 pb-0.5 font-bold text-emerald-600 hover:text-emerald-700"
            >
              <OsmoRoll>{tab.ctaText}</OsmoRoll>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* RIGHT: laptop + phone */}
        <div className="relative h-[380px] xl:h-[430px] 2xl:h-[460px] w-full">
          <div
            ref={stageRef}
            className="absolute left-0 top-0 w-[992px] origin-top-left scale-[0.58] xl:scale-[0.68] 2xl:scale-[0.74]"
          >
            <div ref={targetRef} className="relative">
              {/* Laptop */}
              <div className="relative">
                <div className="rounded-t-[2.2rem] border border-slate-700/80 bg-[#181a20] px-4 pb-4 pt-3.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
                  <div className="mb-2.5 flex items-center justify-center gap-2">
                    <div className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-slate-700 bg-slate-900 shadow-inner">
                      <div className="h-1 w-1 rounded-full bg-indigo-400/60" />
                    </div>
                  </div>
                  <div className="relative h-[520px] overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-2xl [contain:layout_style_paint]">
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/[0.06] via-transparent to-white/[0.02]" />
                    <VinimayAppShell
                      activeTabKey={activeKey}
                      companyName={
                        ["poss", "properties", "companies", "trips"].includes(activeKey)
                          ? "All Companies"
                          : "Dhurandhar Fitness"
                      }
                      isLoading={isLoading}
                      isPaused={true}
                      onNavigate={handleNavigate}
                    >
                      {activeKey === "dashboard" && <DashboardScreen />}
                      {activeKey === "companies" && <CompaniesScreen />}
                      {activeKey === "invoice" && <InvoiceScreen />}
                      {activeKey === "trips" && <TripsScreen />}
                      {activeKey === "attendo" && <GymFitnessScreen />}
                      {activeKey === "poss" && <RestaurantScreen />}
                      {activeKey === "inventory" && <InventoryScreen />}
                      {activeKey === "properties" && <PropertiesScreen />}
                      {activeKey === "users" && <UsersScreen />}
                    </VinimayAppShell>
                  </div>
                </div>
                <div className="relative -mt-0.5">
                  <div className="mx-auto h-1.5 w-[24%] rounded-b-sm bg-gradient-to-b from-[#11141c] to-[#1e2330] shadow-inner" />
                  <div className="relative -left-[1.5%] mx-auto flex h-5 w-[103%] items-start justify-center rounded-b-2xl border-t border-white/80 bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
                    <div className="h-1.5 w-28 rounded-b-md bg-slate-400/90 shadow-inner" />
                  </div>
                  <div className="pointer-events-none mx-auto -mt-2 h-8 w-[92%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.34)_0%,transparent_70%)]" />
                </div>
              </div>

              {/* Phone (click to cycle screens) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  const nextIdx = (currentIdx + 1) % TAB_KEYS.length;
                  handleNavigate(TAB_KEYS[nextIdx]);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    const nextIdx = (currentIdx + 1) % TAB_KEYS.length;
                    handleNavigate(TAB_KEYS[nextIdx]);
                  }
                }}
                title="Click to view next screen"
                aria-label="Next dashboard screen on mobile preview"
                className="absolute bottom-0 right-4 z-30 w-52 xl:right-6 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-[2.2rem]"
              >
                <div className="rounded-[2.2rem] border-[3px] border-slate-700/80 bg-[#111318] p-2 shadow-2xl ring-1 ring-white/10 hover:border-purple-400/60 transition-colors">
                  <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[1.8rem] bg-white">
                    <div className="absolute left-1/2 top-1.5 z-30 flex h-3 w-16 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2">
                      <div className="h-1 w-1 rounded-full border border-slate-800 bg-slate-900" />
                    </div>
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/[0.08] via-transparent to-white/[0.02]" />
                    <div className="relative h-full w-full overflow-hidden bg-slate-50 [contain:layout_style_paint]">
                      {TAB_KEYS.map((key, idx) => (
                        <div
                          key={key}
                          className={`absolute inset-0 flex h-full w-full flex-col bg-[#f8fafc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            Math.abs(idx - currentIdx) <= 1 ? "will-change-transform" : ""
                          } ${getSlideClass(key)}`}
                        >
                          <MobileMockupScreen activeTabKey={key} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive module indicator dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {TAB_KEYS.map((key, i) => {
          const isActive = i === currentIdx;
          const label = DASHBOARD_TABS[key]?.heading || key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleNavigate(key)}
              aria-label={`View ${label}`}
              aria-current={isActive ? "true" : undefined}
              className={`h-2 rounded-full transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                isActive
                  ? "w-8 bg-violet-500"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
