"use client";
import { getAppUrl } from "@/lib/app-url";

import React, { useState, useEffect, useRef, useCallback } from "react";
import HeroWaveCanvas from "../common/HeroWaveCanvas";
import { OsmoRoll } from "../common/OsmoRoll";
import {
  ArrowUpRight,
  Play,
  Check,
  ShieldCheck,
  Award,
  BadgeCheck,
  CloudCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  VinimayAppShell,
  DashboardScreen,
  CompaniesScreen,
  RestaurantScreen,
  GymFitnessScreen,
  InvoiceScreen,
  InventoryScreen,
  PropertiesScreen,
  UsersScreen,
  MobileMockupScreen,
  TripsScreen,
} from "@/components/dashboard-mockup";
import TrustedBrandsCloud from "./TrustedBrandsCloud";
import PinnedShowcase from "./PinnedShowcase";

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

const MOBILE_TRUST_SEALS = [
  { label: "100% Free", Icon: BadgeCheck },
  { label: "CA Built", Icon: ShieldCheck },
  { label: "GST Ready", Icon: Check },
  { label: "Cloud Sync", Icon: CloudCheck },
  { label: "Verified", Icon: Award },
] as const;

export default function Hero() {
  const [activeTabKey, setActiveTabKey] = useState<string>("dashboard");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHeroVisible, setIsHeroVisible] = useState<boolean>(true);
  const [isInShowcase, setIsInShowcase] = useState<boolean>(false);
  const activeTabKeyRef = useRef<string>("dashboard");
  const heroOuterRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroSlotRef = useRef<HTMLDivElement | null>(null);
  const laptopRef = useRef<HTMLDivElement | null>(null);
  const laptopEntranceRef = useRef<HTMLDivElement | null>(null);
  const heroPhoneRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const pinnedSectionRef = useRef<HTMLElement | null>(null);
  const pinnedTargetRef = useRef<HTMLDivElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const pinnedCopyWrapRef = useRef<HTMLDivElement | null>(null);
  const state1Ref = useRef<HTMLDivElement | null>(null);
  const state2Ref = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    activeTabKeyRef.current = activeTabKey;
  }, [activeTabKey]);

  const currentTabIdx = TAB_KEYS.indexOf(
    activeTabKey as (typeof TAB_KEYS)[number],
  );

  const handleNavigate = useCallback(
    (key: string) => {
      if (key === activeTabKey) return;
      setIsLoading(true);
      setActiveTabKey(key);
      setIsPaused(true);

      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = setTimeout(() => {
        setIsLoading(false);
      }, 260);

      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 8000);
    },
    [activeTabKey],
  );

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setIsHeroVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isHeroVisible || isInShowcase) return;
    if (typeof window !== "undefined" && window.innerWidth < 768) return;

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setActiveTabKey((prevKey) => {
        const idx = TAB_KEYS.indexOf(prevKey as (typeof TAB_KEYS)[number]);
        const nextIdx = (idx + 1) % TAB_KEYS.length;

        setIsLoading(true);
        if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = setTimeout(() => {
          setIsLoading(false);
        }, 260);

        return TAB_KEYS[nextIdx];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, isHeroVisible, isInShowcase]);

  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const hero = heroRef.current;
    const laptop = laptopRef.current;
    const laptopEntrance = laptopEntranceRef.current;
    if (!hero || !laptop) return;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (hero.querySelector("#hero-badge")) {
        tl.from("#hero-badge", { scale: 0.8, opacity: 0, duration: 0.5 });
      }
      if (state1Ref.current) {
        tl.from(state1Ref.current, { y: 16, opacity: 0, duration: 0.35 }, "-=0.15");
      }
      if (hero.querySelector("#hero-ctas")) {
        tl.from("#hero-ctas", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4");
      }
      if (hero.querySelector("#hero-trust")) {
        tl.from("#hero-trust", { opacity: 0, duration: 0.6 }, "-=0.3");
      }
      if (window.innerWidth >= 768 && laptopEntrance) {
        tl.from(laptopEntrance, { y: 40, opacity: 0, duration: 0.6 }, "-=0.3");
      }

      if (!prefersReducedMotion) {
        const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
        const text1 = state1Ref.current;
        const text2 = state2Ref.current;
        if (!text1 || !text2 || letters.length === 0) return;

        gsap.set(letters, { yPercent: 115 });
        gsap.set(text2, { opacity: 0 });

        const loopTl = gsap.timeline({
          repeat: -1,
          delay: 3.5,
        });

        loopTl
          .to(text1, {
            y: -35,
            opacity: 0,
            duration: 0.65,
            ease: "power3.inOut",
          })
          .set(text2, { opacity: 1, pointerEvents: "auto" })
          .to(
            letters,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.05,
              ease: "power4.out",
            },
            "-=0.1",
          )
          .to({}, { duration: 3.5 })
          .to(letters, {
            yPercent: -115,
            opacity: 0,
            duration: 0.6,
            stagger: 0.03,
            ease: "power3.inOut",
          })
          .set(text2, { opacity: 0, pointerEvents: "none" })
          .set(letters, { yPercent: 115 })
          .fromTo(
            text1,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power4.out",
            },
            "-=0.1",
          )
          .to({}, { duration: 3.5 });
      }
    }, hero);

    return () => ctx.revert();
  }, []);

  // Scroll morph & seamless handoff from center Hero mockup into PinnedShowcase (lg+ only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const heroOuter = heroOuterRef.current;
        const heroSlot = heroSlotRef.current;
        const heroMockup = laptopRef.current;
        const heroPhone = heroPhoneRef.current;
        const heroGlow = glowRef.current;
        const pinnedSection = pinnedSectionRef.current;
        const pinnedTarget = pinnedTargetRef.current;
        const pinnedStage = pinnedStageRef.current;
        const pinnedCopyWrap = pinnedCopyWrapRef.current;

        if (
          !heroOuter ||
          !heroSlot ||
          !heroMockup ||
          !pinnedSection ||
          !pinnedTarget ||
          !pinnedStage
        ) {
          return;
        }

        let cachedMetrics = { x: 0, y: 0, scale: 0.75 };
        let metricsDirty = true;
        const invalidateMetrics = () => {
          metricsDirty = true;
        };
        ScrollTrigger.addEventListener("refreshInit", invalidateMetrics);

        const getMetrics = () => {
          if (metricsDirty) {
            const heroRect = heroSlot.getBoundingClientRect();
            const targetRect = pinnedTarget.getBoundingClientRect();
            cachedMetrics = {
              x: targetRect.left - heroRect.left,
              y: targetRect.top - heroRect.top,
              scale: heroRect.width > 0 ? targetRect.width / heroRect.width : 0.75,
            };
            metricsDirty = false;
          }
          return cachedMetrics;
        };

        const syncVisibility = (handedOff: boolean) => {
          gsap.set(heroMockup, {
            autoAlpha: handedOff ? 0 : 1,
            pointerEvents: handedOff ? "none" : "auto",
          });
          gsap.set(pinnedStage, {
            autoAlpha: handedOff ? 1 : 0,
            pointerEvents: handedOff ? "auto" : "none",
          });
        };

        gsap.set(heroMockup, {
          transformOrigin: "top left",
          force3D: true,
        });
        syncVisibility(false);

        let isHandedOff = false;
        let isScrollPaused = false;

        const morphTl = gsap.timeline({
          defaults: { ease: "none", force3D: true },
          scrollTrigger: {
            trigger: heroOuter,
            start: "top top",
            endTrigger: pinnedSection,
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (p > 0.02 && !isScrollPaused) {
                isScrollPaused = true;
                setIsPaused(true);
                setIsInShowcase(true);
              } else if (p <= 0.02 && isScrollPaused) {
                isScrollPaused = false;
                setIsPaused(false);
                setIsInShowcase(false);
              }

              const shouldHandOff = p >= 0.999;
              if (shouldHandOff !== isHandedOff) {
                isHandedOff = shouldHandOff;
                syncVisibility(shouldHandOff);
              }
            },
            onLeave: () => {
              isHandedOff = true;
              syncVisibility(true);
            },
            onEnterBack: () => {
              isHandedOff = false;
              syncVisibility(false);
            },
            onRefresh: (self) => {
              const shouldHandOff = self.progress >= 0.999;
              isHandedOff = shouldHandOff;
              syncVisibility(shouldHandOff);
            },
          },
        });

        morphTl
          .to(
            heroMockup,
            {
              y: () => getMetrics().y,
              duration: 1,
              ease: "none",
            },
            0,
          )
          .to(
            heroMockup,
            {
              x: () => getMetrics().x,
              scale: () => getMetrics().scale,
              duration: 1,
              ease: "power2.out",
            },
            0,
          );

        if (heroPhone) {
          morphTl
            .to(
              heroPhone,
              {
                x: 56,
                y: -44,
                rotation: 4.5,
                duration: 0.5,
                ease: "sine.out",
              },
              0,
            )
            .to(
              heroPhone,
              {
                x: 0,
                y: 0,
                rotation: 0,
                duration: 0.5,
                ease: "sine.inOut",
              },
              0.5,
            );
        }

        if (pinnedCopyWrap) {
          const summonEls = pinnedCopyWrap.querySelectorAll("h2, p, a");
          if (summonEls.length > 0) {
            morphTl.fromTo(
              summonEls,
              { y: 36, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.38,
                stagger: 0.08,
                ease: "power2.out",
                force3D: true,
              },
              0.46,
            );
          }
        }

        if (heroGlow) {
          morphTl.to(heroGlow, { opacity: 0, duration: 1 }, 0);
        }

        ScrollTrigger.sort();
        ScrollTrigger.refresh(true);

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", invalidateMetrics);
        };
      },
    );

    return () => mm.revert();
  }, []);

  const getSlideClass = (key: string) => {
    const idx = TAB_KEYS.indexOf(key as (typeof TAB_KEYS)[number]);
    if (idx === currentTabIdx) {
      return "opacity-100 [transform:translate3d(0,0,0)_rotateY(0deg)_scale(1)] pointer-events-auto z-10";
    }
    if (idx < currentTabIdx) {
      return "opacity-0 [transform:translate3d(-105%,0,-140px)_rotateY(-22deg)_scale(0.86)] pointer-events-none z-0";
    }
    return "opacity-0 [transform:translate3d(105%,0,-140px)_rotateY(22deg)_scale(0.86)] pointer-events-none z-0";
  };

  return (
    <>
      <div
        ref={heroOuterRef}
        className="relative z-20 w-full pb-0 md:pb-6 mx-auto"
      >
        {/* Hero Interactive Content & Mockup */}
        <section
          id="hero"
          ref={heroRef}
          className="relative z-10 w-full min-h-[92svh] md:min-h-0 rounded-b-none md:rounded-b-[2.5rem] bg-gradient-to-b from-[#695CE6] via-[#8077EC] to-[#D4CEFA] md:bg-[#8077EC] md:bg-none text-white flex flex-col items-center text-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 md:pt-36 pb-8 md:pb-0 md:justify-start shadow-none md:shadow-2xl md:border md:border-white/20 overflow-hidden md:overflow-visible"
        >
          {/* 3D Waving Flag Background Canvas */}
          <div
            aria-hidden="true"
            className="absolute inset-0 md:rounded-b-[2.5rem] overflow-hidden pointer-events-none z-0 opacity-75 md:opacity-100"
          >
            <HeroWaveCanvas speed={1} />
          </div>

          {/* Sweeping Ribbon Waves Pattern */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 md:rounded-b-[2.5rem] overflow-hidden pointer-events-none z-0"
          >
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1000 1600"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="hero-ribbon-top-arc"
                  x1="100%"
                  y1="100%"
                  x2="30%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.22" />
                </linearGradient>

                <linearGradient
                  id="hero-ribbon-bottom-arc"
                  x1="0%"
                  y1="0%"
                  x2="90%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.20" />
                </linearGradient>

                <linearGradient
                  id="hero-ribbon-main-scurve"
                  x1="20%"
                  y1="0%"
                  x2="80%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.28" />
                  <stop offset="45%" stopColor="#ffffff" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.26" />
                </linearGradient>

                <filter
                  id="hero-ribbon-depth"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feDropShadow
                    dx="-8"
                    dy="14"
                    stdDeviation="18"
                    floodColor="rgba(30, 10, 80, 0.45)"
                  />
                </filter>
              </defs>

              <path
                d="M 1120 540 C 840 500 580 280 520 -50"
                stroke="url(#hero-ribbon-top-arc)"
                strokeWidth="175"
                strokeLinecap="round"
              />
              <path
                d="M -90 950 C 220 900 480 1060 620 1650"
                stroke="url(#hero-ribbon-bottom-arc)"
                strokeWidth="175"
                strokeLinecap="round"
              />
              <path
                d="M 520 -60 C 180 170 170 470 320 780 C 470 1090 790 1260 760 1660"
                stroke="url(#hero-ribbon-main-scurve)"
                strokeWidth="185"
                strokeLinecap="round"
                filter="url(#hero-ribbon-depth)"
              />
            </svg>
          </div>

          {/* Smooth bottom fade into white section on mobile */}
          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white z-0"
          />

          {/* Content Group */}
          <div className="w-full flex flex-col items-center my-0 md:shrink-0 max-w-5xl mx-auto z-10">
            {/* Top Pill Announcement Badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 border border-white/25 shadow-xs text-xs font-semibold text-white mb-3.5 sm:mb-4 md:mb-5 backdrop-blur-md"
            >
              <span className="bg-white text-primary font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                No Cost
              </span>
            </div>

            {/* Hero Main Heading */}
            <h1
              id="hero-title"
              className="hero-title relative w-full max-w-5xl mx-auto min-h-[76px] sm:min-h-[120px] md:min-h-[145px] lg:min-h-[170px] flex items-center justify-center select-none my-0.5 sm:my-2"
            >
              <div
                ref={state1Ref}
                className="w-full text-center text-[27px] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.16] sm:leading-[1.06] will-change-transform"
              >
                <span className="block font-heading">
                  All that your business
                </span>
                <span className="block text-white/95 mt-0.5 sm:mt-1">
                  needs for 100%{" "}
                  <span className="group cursor-pointer free-text inline-block font-black -translate-y-0.5 sm:-translate-y-3">
                    <OsmoRoll>Free!</OsmoRoll>
                  </span>
                </span>
              </div>
            </h1>

            {/* Mobile Trust Line directly under Headline (matches reference mockup) */}
            <p className="md:hidden mt-2.5 text-[11px] font-medium text-white/90 tracking-wide">
              Built by Chartered Accountants • 100% Secure Cloud Backup
            </p>

            {/* Split CTAs */}
            <div
              id="hero-ctas"
              className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-2 sm:px-0"
            >
              <Link
                href={getAppUrl("/client-signup")}
                target="_blank"
                className="w-full max-w-[330px] sm:max-w-none sm:w-auto bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-xl shadow-purple-950/25 flex items-center justify-center gap-3 transition-all hover:scale-105 group"
              >
                <span>Start Billing Free</span>
                <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <a
                href="#the-features"
                rel="noopener noreferrer"
                className="w-auto text-white hover:text-white/90 sm:bg-white/10 sm:hover:bg-white/20 sm:border sm:border-white/25 sm:backdrop-blur-md font-semibold text-sm sm:text-base px-5 sm:px-6 py-2 sm:py-3.5 rounded-full flex items-center justify-center gap-2 transition-all"
              >
                <span>See What&apos;s Included</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/50 sm:border-none">
                  <Play className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-white text-white ml-0.5 sm:ml-0" />
                </span>
              </a>
            </div>

            {/* Desktop Trust Strip */}
            <p
              id="hero-trust"
              className="hidden md:block mt-4 text-xs sm:text-sm font-medium text-white/85 tracking-wide"
            >
              Built by Chartered Accountants • 100% Secure Cloud Backup
            </p>
          </div>

          {/* MOBILE COMPOSITE SHOWCASE (Dashboard Card + Overlapping Phone + 5 Seals) */}
          <div className="md:hidden relative z-20 w-full max-w-[360px] mx-auto mt-5">
            {/* Scaled Real Desktop Dashboard Card */}
            <div className="relative rounded-2xl bg-white p-1.5 shadow-[0_20px_50px_-12px_rgba(30,27,75,0.28)] border border-white/80">
              <div className="relative h-[196px] w-full overflow-hidden rounded-xl bg-slate-50">
                <div className="origin-top-left scale-[0.37] w-[920px] h-[530px] pointer-events-none select-none">
                  <VinimayAppShell
                    activeTabKey={activeTabKey}
                    companyName={
                      activeTabKey === "poss" ||
                      activeTabKey === "properties" ||
                      activeTabKey === "companies" ||
                      activeTabKey === "trips"
                        ? "All Companies"
                        : "Dhurandhar Fitness"
                    }
                    isLoading={false}
                    isPaused={true}
                    onNavigate={handleNavigate}
                  >
                    {activeTabKey === "dashboard" && <DashboardScreen />}
                    {activeTabKey === "companies" && <CompaniesScreen />}
                    {activeTabKey === "invoice" && <InvoiceScreen />}
                    {activeTabKey === "trips" && <TripsScreen />}
                    {activeTabKey === "attendo" && <GymFitnessScreen />}
                    {activeTabKey === "poss" && <RestaurantScreen />}
                    {activeTabKey === "inventory" && <InventoryScreen />}
                    {activeTabKey === "properties" && <PropertiesScreen />}
                    {activeTabKey === "users" && <UsersScreen />}
                  </VinimayAppShell>
                </div>
              </div>

              {/* Overlapping Interactive Mini Phone Mockup (Bottom Right) */}
              <div
                onClick={() => {
                  const nextIdx = (currentTabIdx + 1) % TAB_KEYS.length;
                  handleNavigate(TAB_KEYS[nextIdx]);
                }}
                title="Tap to switch module preview"
                className="absolute -bottom-3 right-2.5 w-[78px] cursor-pointer select-none z-30"
              >
                <div className="rounded-[1.1rem] border-[2px] border-slate-800 bg-[#111318] p-[3px] shadow-xl">
                  <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[0.85rem] bg-white">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-black rounded-full z-20" />
                    <div className="origin-top-left scale-[0.36] w-[205px] h-[435px] pointer-events-none">
                      <MobileMockupScreen activeTabKey={activeTabKey} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust & Compliance Single-Row Strip */}
            <div className="no-scrollbar mt-5 flex items-center justify-start gap-4 overflow-x-auto px-2 text-[11px] font-medium text-white/90">
              {MOBILE_TRUST_SEALS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap"
                >
                  <Icon className="h-3.5 w-3.5 text-white/80" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3D HARDWARE SHOWCASE: LAPTOP & SMARTPHONE MOCKUP (Desktop Only) */}
          <div
            id="dashboard-trigger"
            className="hidden md:block dashboard-perspective-wrapper mt-2 sm:mt-3 md:mt-4 w-full max-w-5xl mx-auto px-2 sm:px-4 relative z-30 -mb-28 sm:-mb-36 md:-mb-52 lg:-mb-60"
          >
            <div ref={glowRef} className="ambient-glow" />

            <div ref={heroSlotRef} className="relative max-w-5xl mx-auto">
              <div
                id="dashboard-mockup"
                ref={laptopRef}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="dashboard-panel-3d relative z-10 select-none w-full will-change-transform"
              >
                <div ref={laptopEntranceRef} className="relative">
                  {/* Laptop Screen Lid */}
                  <div className="hidden md:block relative bg-[#181a20] rounded-t-[1.6rem] sm:rounded-t-[2.2rem] pt-2.5 sm:pt-3.5 px-2.5 sm:px-4 pb-2.5 sm:pb-4 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] border border-slate-700/80 ring-1 ring-white/10">
                    <div className="flex items-center justify-center gap-2 mb-2 sm:mb-2.5">
                      <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-inner">
                        <div className="w-1 h-1 rounded-full bg-indigo-400/60" />
                      </div>
                    </div>

                    <div className="relative bg-slate-950 rounded-lg sm:rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                      <div className="relative w-full h-[370px] sm:h-[470px] md:h-[520px] overflow-hidden bg-slate-950 [contain:layout_style_paint]">
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/[0.06] via-transparent to-white/[0.02] z-20" />

                        <VinimayAppShell
                          activeTabKey={activeTabKey}
                          companyName={
                            activeTabKey === "poss" ||
                            activeTabKey === "properties" ||
                            activeTabKey === "companies" ||
                            activeTabKey === "trips"
                              ? "All Companies"
                              : "Dhurandhar Fitness"
                          }
                          isLoading={isLoading}
                          isPaused={isPaused}
                          onNavigate={handleNavigate}
                        >
                          {activeTabKey === "dashboard" && <DashboardScreen />}
                          {activeTabKey === "companies" && <CompaniesScreen />}
                          {activeTabKey === "invoice" && <InvoiceScreen />}
                          {activeTabKey === "trips" && <TripsScreen />}
                          {activeTabKey === "attendo" && <GymFitnessScreen />}
                          {activeTabKey === "poss" && <RestaurantScreen />}
                          {activeTabKey === "inventory" && <InventoryScreen />}
                          {activeTabKey === "properties" && <PropertiesScreen />}
                          {activeTabKey === "users" && <UsersScreen />}
                        </VinimayAppShell>
                      </div>
                    </div>
                  </div>

                  {/* Laptop Hinge & Base Lip */}
                  <div className="hidden md:block relative -mt-0.5">
                    <div className="mx-auto w-[24%] h-1 sm:h-1.5 bg-gradient-to-b from-[#11141c] to-[#1e2330] rounded-b-sm shadow-inner" />
                    <div className="relative mx-auto w-[103%] -left-[1.5%] h-3.5 sm:h-5 bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] rounded-b-xl sm:rounded-b-2xl shadow-[0_25px_50px_rgba(0,0,0,0.5)] border-t border-white/80 flex items-start justify-center">
                      <div className="w-20 sm:w-28 h-1 sm:h-1.5 bg-slate-400/90 rounded-b-md shadow-inner" />
                    </div>
                    <div className="mx-auto w-[92%] h-5 sm:h-8 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.34)_0%,transparent_70%)] rounded-full -mt-2 pointer-events-none" />
                  </div>

                  {/* Desktop Companion Smartphone Mockup */}
                  <div
                    id="hero-phone-mockup"
                    ref={heroPhoneRef}
                    onClick={() => {
                      const nextIdx = (currentTabIdx + 1) % TAB_KEYS.length;
                      handleNavigate(TAB_KEYS[nextIdx]);
                    }}
                    className="relative mx-auto w-[240px] sm:w-[265px] md:w-40 lg:w-52 md:absolute md:right-2 lg:right-4 xl:right-6 md:bottom-0 z-30 select-none text-left mt-1 md:mt-0 cursor-pointer will-change-transform"
                    title="Tap to view next screen"
                  >
                    <div className="relative bg-[#111318] p-2 rounded-[2.2rem] border-[3px] border-slate-700/80 shadow-2xl ring-1 ring-white/10 hover:border-purple-400/50 transition-colors">
                      <div className="relative rounded-[1.8rem] overflow-hidden bg-white aspect-[9/19] flex flex-col">
                        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-full z-30 flex items-center justify-end px-2">
                          <div className="w-1 h-1 rounded-full bg-slate-900 border border-slate-800" />
                        </div>
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/[0.08] via-transparent to-white/[0.02] z-20" />
                        <div className="relative w-full h-full overflow-hidden bg-slate-50 [perspective:1200px] [transform-style:preserve-3d] [contain:layout_style_paint]">
                          {TAB_KEYS.map((key, idx) => (
                            <div
                              key={key}
                              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] [backface-visibility:hidden] ${
                                Math.abs(idx - currentTabIdx) <= 1 ? "will-change-transform" : ""
                              } bg-[#f8fafc] flex flex-col ${getSlideClass(
                                key,
                              )}`}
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
        </section>
      </div>

      {/* LAPTOP SHOWCASE & TRUSTED BY CLIENTS STRIP */}
      <PinnedShowcase
        sectionRef={pinnedSectionRef}
        targetRef={pinnedTargetRef}
        stageRef={pinnedStageRef}
        copyWrapRef={pinnedCopyWrapRef}
        activeKey={activeTabKey}
        isLoading={isLoading}
        onNavigate={handleNavigate}
      />
      <section
        id="laptop-showcase"
        className="relative bg-white text-slate-900 pt-2 sm:pt-8 md:pt-56 lg:pt-12 pb-20 px-4 sm:px-6 border-b border-slate-100 z-10"
      >
        <div className="max-w-6xl mx-auto text-center">
          <TrustedBrandsCloud />
        </div>
      </section>
    </>
  );
}