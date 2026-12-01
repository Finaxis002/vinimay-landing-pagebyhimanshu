"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface FeaturePageLayoutProps {
  badge: string;
  title: string;
  lead?: string;
  trustChips?: string[];
  screenComponent?: React.ReactNode;
  children?: React.ReactNode;
  backgroundImage?: string;
}

export default function FeaturePageLayout({
  badge,
  title,
  lead,
  trustChips = [
    "🛡 100% GST Compliant",
    "🖱 Easy to use",
    "✨ No accounting knowledge needed",
  ],
  screenComponent,
  children,
  backgroundImage,
}: FeaturePageLayoutProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const mediaBlockRef = useRef<HTMLDivElement | null>(null);
  const outerMediaRef = useRef<HTMLDivElement | null>(null);
  const innerMediaRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Guarantee the user always starts at the top of any feature page
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Top scroll reading progress bar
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
        // --- 1. Initial Page Load Reveals ---

        // Badge & Meta reveal
        const metaEl = heroRef.current?.querySelector(".hero-meta-reveal");
        if (metaEl) {
          gsap.fromTo(
            metaEl,
            { y: -14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.1 },
          );
        }

        // Headline: Rises smoothly from behind overflow mask
        const titleEl = heroRef.current?.querySelector(".feature-title-reveal");
        if (titleEl) {
          gsap.fromTo(
            titleEl,
            { y: "115%", opacity: 0 },
            {
              y: "0%",
              opacity: 1,
              duration: 0.9,
              ease: "power4.out",
              delay: 0.2,
            },
          );
        }

        // Lead subtitle
        const leadEl = heroRef.current?.querySelector(".feature-lead-reveal");
        if (leadEl) {
          gsap.fromTo(
            leadEl,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              delay: 0.42,
            },
          );
        }

        // Trust chips: Staggered entrance
        const chipEls = heroRef.current?.querySelectorAll(
          ".feature-chip-reveal",
        );
        if (chipEls && chipEls.length > 0) {
          gsap.fromTo(
            chipEls,
            { y: 16, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              stagger: 0.08,
              duration: 0.6,
              ease: "power3.out",
              delay: 0.55,
            },
          );
        }

        // --- 2. Scroll-Linked Expanding Media & Hero Parallax ---
        const mediaBlock = mediaBlockRef.current;
        const outerMedia = outerMediaRef.current;
        const innerMedia = innerMediaRef.current;
        const heroHeader = heroRef.current;

        if (mediaBlock && outerMedia && innerMedia && heroHeader) {
          // Hero Text: Parallax scale-down & fade-out on scroll
          gsap.fromTo(
            heroHeader,
            { scale: 1, opacity: 1, y: 0 },
            {
              scale: 0.88,
              opacity: 0,
              y: -50,
              ease: "none",
              scrollTrigger: {
                trigger: heroHeader,
                start: "top 15%",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );

          // Pinned Expansion Timeline:
          // Pin the media block in the viewport so the user watches it expand from card into 100% full bleed!
          const initialScale = 0.78;
          const inverseScale = 1 / initialScale; // 1.282051282

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: mediaBlock,
              start: "top 12%",
              end: "+=75%", // Pins for 75% of viewport height while scrub expands to full bleed
              pin: true,
              pinSpacing: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          // Outer Container: Expands from 78% card to 100% full bleed, corners flatten from 28px to 0px
          tl.fromTo(
            outerMedia,
            {
              scaleX: initialScale,
              borderRadius: "28px",
            },
            {
              scaleX: 1,
              borderRadius: "0px",
              ease: "none",
            },
            0,
          );

          // Inner Container: Counter-scales inversely so image never stretches or distorts
          tl.fromTo(
            innerMedia,
            { scaleX: inverseScale },
            {
              scaleX: 1,
              ease: "none",
            },
            0,
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const hasMedia = Boolean(backgroundImage || screenComponent);

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#fafafa] text-[#1d1b2e] min-h-screen overflow-x-clip selection:bg-primary selection:text-white"
    >
      {/* Top Reading Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 h-[3px] w-full bg-[#1fb487] origin-left scale-x-0 z-[120] pointer-events-none"
      />

      {/* --- HERO TEXT SECTION --- */}
      <div className="relative z-20 w-full px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 md:pt-36 pb-6 sm:pb-8 mx-auto flex flex-col items-center">
        {/* Soft Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[350px] bg-radial from-purple-200/40 via-purple-100/20 to-transparent blur-3xl pointer-events-none -z-10"
        />

        <header
          ref={heroRef}
          className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center will-change-transform"
        >
          {/* Pill Badge */}
          <div className="hero-meta-reveal">
            <span className="inline-flex items-center gap-1.5 font-bold rounded-full bg-purple-100 text-purple-800 border border-purple-300/80 px-4 py-1.5 text-xs sm:text-sm tracking-wide shadow-xs mb-3 sm:mb-4">
              {badge}
            </span>
          </div>

          {/* Headline - Masked Text Reveal Animation */}
          <h1 className="font-black tracking-tight text-[#1d1b2e] text-3xl sm:text-5xl md:text-6xl leading-[1.08] sm:leading-[1.04] max-w-4xl mx-auto px-2 mt-1 mb-4 sm:mb-6">
            <span className="block overflow-hidden py-0.5">
              <span className="feature-title-reveal block will-change-transform">
                {title}
              </span>
            </span>
          </h1>

          {/* Subtitle / Lead Paragraph */}
          {lead && (
            <p className="feature-lead-reveal text-slate-600 font-normal leading-relaxed text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 px-2 will-change-transform">
              {lead}
            </p>
          )}

          {/* Trust Chips */}
          {trustChips && trustChips.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 max-w-2xl mx-auto mb-4 sm:mb-6">
              {trustChips.map((chip, idx) => (
                <span
                  key={idx}
                  className="feature-chip-reveal inline-flex items-center bg-white/95 border border-slate-200 text-slate-800 shadow-xs font-medium rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm will-change-transform"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}

          {/* Action Button for Screenless / Non-media Pages */}
          {!hasMedia && (
            <div className="mt-2 sm:mt-4 flex items-center justify-center">
              <a
                href="#content-start"
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full bg-primary text-white font-bold text-xs sm:text-sm shadow-md hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <span>Explore Solutions</span>
                <span className="text-sm sm:text-base animate-bounce">↓</span>
              </a>
            </div>
          )}
        </header>
      </div>

      {/* --- EXPANDING SHOWCASE MEDIA (Pinned & Counter-Scaled Expansion) --- */}
      {hasMedia && (
        <section
          ref={mediaBlockRef}
          data-block="hero-media"
          className="relative w-full flex justify-center overflow-x-hidden pt-2 pb-12 sm:pb-16 md:pb-24"
        >
          {/* Outer Container: Initially styled at scaleX: 0.78, borderRadius: 28px to prevent any FOUC */}
          <div
            ref={outerMediaRef}
            data-image-container
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-[1452/700] max-h-[82vh] overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/60 bg-slate-100 will-change-transform"
            style={{
              transform: "scaleX(0.78)",
              borderRadius: "28px",
              transformOrigin: "50% 50%",
            }}
          >
            {/* Inner Container: Initially counter-scaled at 1.28205 to prevent any FOUC */}
            <div
              ref={innerMediaRef}
              data-image-container-inner
              className="absolute inset-0 w-full h-full will-change-transform flex items-center justify-center"
              style={{
                transform: "scaleX(1.28205128)",
                transformOrigin: "50% 50%",
              }}
            >
              {backgroundImage ? (
                <Image
                  src={backgroundImage}
                  alt={title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              ) : (
                screenComponent
              )}
            </div>
          </div>
        </section>
      )}

      {/* --- Children Content (Story, Bento, Dashboard, CTA) --- */}
      <div id="content-start" className="w-full relative z-10 pt-4 sm:pt-8 md:pt-12">
        {children}
      </div>
    </div>
  );
}
