"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/content/testimonials";
import ArcHeading from "@/components/common/ArcHeading";

interface TestimonialItem {
  id: string | number;
  name: string;
  role: string;
  quote: string;
  image: string;
  highlight?: string;
  sector?: string;
}

export default function Testimonials() {
  const items = TESTIMONIALS as TestimonialItem[];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Subtle auto-advance that pauses immediately on hover/interaction
  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  const activeItem = items[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const getSplitQuote = (item: TestimonialItem) => {
    if (item.highlight) {
      return { headline: item.highlight, body: item.quote };
    }
    const match = item.quote.match(/^([^.!?]+[.!?])\s*(.*)$/);
    if (match && match[2].trim().length > 20) {
      return { headline: match[1], body: match[2] };
    }
    return { headline: null, body: item.quote };
  };

  if (!activeItem) return null;
  const { headline, body } = getSplitQuote(activeItem);

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-16 sm:py-24 px-4 sm:px-6 md:px-10 bg-white relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Compact Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-mono uppercase tracking-widest text-slate-600 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#504b85]" />
              Verified Client Records
            </div>
            <ArcHeading
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight leading-tight"
            >
              Hear from our clients
            </ArcHeading>
          </div>

          {/* Minimalist Counter + Step Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono text-xs text-slate-400 mr-1">
              <strong className="text-slate-900">
                {String(activeIndex + 1).padStart(2, "0")}
              </strong>{" "}
              / {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client"
              className="w-9 h-9 rounded-full border border-slate-200 text-slate-600 hover:border-[#504b85] hover:text-[#504b85] active:scale-95 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client"
              className="w-9 h-9 rounded-full border border-slate-200 text-slate-600 hover:border-[#504b85] hover:text-[#504b85] active:scale-95 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Single-Frame Interactive Stage (Fits comfortably in 1 viewport) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Tactile Fanned Folder Tabs (Client Selector) */}
          <div className="lg:col-span-5 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative text-left rounded-xl p-3.5 sm:p-4 transition-all duration-300 border shrink-0 w-[240px] sm:w-[270px] lg:w-full cursor-pointer ${
                    isSelected
                      ? "bg-[#FAFAFC] border-[#504b85]/40 lg:translate-x-2"
                      : "bg-white border-slate-200/70 hover:border-slate-300 opacity-70 hover:opacity-100"
                  }`}
                >
                  {/* Active Left Accent Indicator */}
                  <span
                    className={`hidden lg:block absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-all duration-300 ${
                      isSelected ? "bg-[#504b85]" : "bg-transparent"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={40}
                        height={40}
                        className={`w-10 h-10 rounded-lg object-cover shrink-0 border transition-all ${
                          isSelected
                            ? "border-[#504b85]/40 grayscale-0"
                            : "border-slate-200 grayscale group-hover:grayscale-0"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-slate-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] text-slate-400 shrink-0 hidden sm:inline">
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Active Editorial Proof Card */}
          <div className="lg:col-span-7 relative">
            {/* Subtle Stacked Paper Layer Effect Behind Active Card */}
            <div className="hidden sm:block absolute inset-x-4 -bottom-2.5 h-full rounded-2xl bg-slate-50 border border-slate-200/60 -z-10" />

            <div className="h-full rounded-2xl bg-[#FAFAFC] border border-slate-200/90 p-6 sm:p-10 flex flex-col justify-between min-h-[320px] sm:min-h-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  {/* Top Receipt Meta */}
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200/70">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white border border-slate-200/80 text-slate-600">
                          VCH-{String(activeIndex + 1).padStart(3, "0")}
                        </span>
                        {activeItem.sector && (
                          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-[#504b85]/10 text-[#504b85]">
                            {activeItem.sector}
                          </span>
                        )}
                      </div>
                      <Quote className="w-5 h-5 text-[#504b85]/40" />
                    </div>

                    {/* Pull-Quote Headline + Body */}
                    {headline && (
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight leading-snug mb-3.5">
                        “{headline}”
                      </h3>
                    )}
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {headline ? body : `“${body}”`}
                    </p>
                  </div>

                  {/* Bottom Verified Signature */}
                  <div className="flex items-center justify-between gap-4 pt-6 mt-8 border-t border-slate-200/70">
                    <div className="flex items-center gap-3.5">
                      <Image
                        src={activeItem.image}
                        alt={activeItem.name}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-white"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-slate-950 text-base">
                            {activeItem.name}
                          </h4>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium">
                          {activeItem.role}
                        </p>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-md">
                      Verified Client
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}