"use client";

import React, { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Check,
  FileText,
} from "lucide-react";
import ArcHeading from "@/components/common/ArcHeading";

export interface FaqFolderItem {
  id: string | number;
  question: string;
  answer: string;
  icon: React.ElementType;
  sheetTitle: string;
  sheetBadge?: string;
  sheetAccent?: string;
  fanRotation: number;
  fanX: number;
  fanY: number;
  renderSheet?: () => React.ReactNode;
}

export interface FaqFolderShowcaseProps {
  id?: string;
  badge: string;
  headline: string;
  subtitle: string;
  items: FaqFolderItem[];
  whatsappPrompt?: string;
  whatsappCta?: string;
  whatsappHref?: string;
}

const FOLDER_PATH =
  "M 0 34 A 34 34 0 0 1 34 0 L 154 0 C 174 0, 182 8, 190 27 C 198 46, 208 55, 226 55 L 346 55 A 34 34 0 0 1 380 89 L 380 281 A 34 34 0 0 1 346 315 L 34 315 A 34 34 0 0 1 0 281 Z";

function DefaultPaperSheet({
  item,
  index,
}: {
  item: FaqFolderItem;
  index: number;
}) {
  const accent = item.sheetAccent || "#8B77FF";
  const Icon = item.icon || FileText;
  const docCode = `SHEET-${String(index + 1).padStart(2, "0")}`;

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-1.5">
            <span
              className="flex h-5 w-5 items-center justify-center rounded-md text-white"
              style={{ backgroundColor: accent }}
            >
              <Icon className="h-3 w-3" />
            </span>
            <span className="font-mono text-[8px] font-bold tracking-wider text-slate-500">
              {docCode}
            </span>
          </div>
          {item.sheetBadge && (
            <span
              className="rounded px-1.5 py-0.5 text-[7px] font-extrabold uppercase tracking-wider text-white"
              style={{ backgroundColor: accent }}
            >
              {item.sheetBadge}
            </span>
          )}
        </div>

        <h4 className="mt-2.5 text-[11px] font-extrabold leading-snug text-slate-900 line-clamp-3">
          {item.question}
        </h4>

        <div className="mt-2.5 rounded-lg border border-slate-200/80 bg-slate-50/90 p-2.5">
          <p className="text-[9.5px] leading-relaxed text-slate-600 line-clamp-6">
            {item.answer}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[8px] font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1 text-emerald-700">
          <Check className="h-2.5 w-2.5" />
          Vinimay Verified
        </span>
        <span className="font-mono text-slate-400">100% FREE</span>
      </div>
    </div>
  );
}

export default function FaqFolderShowcase({
  id = "faq",
  badge,
  headline,
  subtitle,
  items,
  whatsappPrompt = "Still have a question about Vinimay?",
  whatsappCta = "Chat with our team on WhatsApp",
  whatsappHref = "https://wa.me/919999999999?text=Hi%2C%20I%20have%20a%20question%20about%20Vinimay%20cloud%20billing",
}: FaqFolderShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const uid = useId().replace(/:/g, "");

  const clipId = `folder-glass-clip-${uid}`;
  const bevelId = `acrylic-3d-bevel-${uid}`;
  const rimGlowId = `rim-glow-${uid}`;
  const glassFillId = `purpleGlassFill-${uid}`;
  const sheenId = `specularSheen-${uid}`;
  const rimGradId = `purpleRimGradient-${uid}`;
  const innerTubeId = `innerTubeGradient-${uid}`;
  const backplateId = `backplateGradient-${uid}`;

  if (items.length === 0) return null;

  const safeIdx = Math.min(activeIdx, items.length - 1);
  const activeFAQ = items[safeIdx];

  const handleNextFolderSheet = () => {
    setActiveIdx((prev) => (prev + 1) % items.length);
  };

  const totalFormatted = String(items.length).padStart(2, "0");
  const currentFormatted = String(safeIdx + 1).padStart(2, "0");

  return (
    <section
      id={id}
      className="relative flex w-full flex-col justify-center overflow-hidden border-t border-slate-200/80 bg-[#F8F8FC] py-12 text-slate-900 sm:py-16 lg:min-h-screen lg:py-14"
    >
      {/* Hidden SVG ClipPath & Multi-Layered 3D Molded Acrylic Gradients */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0,0.1079 A 0.0895,0.1079 0 0 1 0.0895,0 L 0.4053,0 C 0.4579,0, 0.4789,0.0254, 0.5000,0.0857 C 0.5211,0.1460, 0.5474,0.1746, 0.5947,0.1746 L 0.9105,0.1746 A 0.0895,0.1079 0 0 1 1,0.2825 L 1,0.8921 A 0.0895,0.1079 0 0 1 0.9105,1 L 0.0895,1 A 0.0895,0.1079 0 0 1 0,0.8921 Z" />
          </clipPath>

          <filter id={bevelId} x="-10%" y="-10%" width="120%" height="120%">
            <feOffset dx="0" dy="3" />
            <feGaussianBlur stdDeviation="3.5" result="offset-blur" />
            <feComposite
              operator="out"
              in="SourceGraphic"
              in2="offset-blur"
              result="inverse"
            />
            <feFlood floodColor="#FFFFFF" floodOpacity="0.65" result="color" />
            <feComposite
              operator="in"
              in="color"
              in2="inverse"
              result="shadow"
            />
            <feComposite operator="over" in="shadow" in2="SourceGraphic" />
          </filter>

          <filter id={rimGlowId} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id={glassFillId} x1="0%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.62" />
            <stop offset="28%" stopColor="#A78BFA" stopOpacity="0.58" />
            <stop offset="65%" stopColor="#7C3AED" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.90" />
          </linearGradient>

          <linearGradient id={sheenId} x1="0%" y1="0%" x2="75%" y2="85%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="30%" stopColor="#E9D5FF" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#9333EA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E879F9" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id={innerTubeId} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#C4B5FD" stopOpacity="0.45" />
            <stop offset="85%" stopColor="#7E22CE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F5D0FE" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id={backplateId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="50%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft Ambient Glows */}
      <div
        className="pointer-events-none absolute top-1/4 -left-24 
      h-[440px] w-[440px] rounded-full bg-[#8B77FF]/[0.09] blur-[120px]"
      />
      <div className="pointer-events-none absolute right-0 bottom-10 h-[380px] w-[380px] rounded-full bg-[#3697c4]/[0.07] blur-[120px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-5 px-4 sm:px-6 lg:h-full lg:justify-center lg:gap-6">
        {/* ── Compact Single-Row Editorial Header ── */}
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200/80 pb-4 lg:flex-row lg:items-end lg:pb-4">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-100/80 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-purple-700">
              <span className="size-1.5 rounded-full bg-[#8B77FF]" />
              <span>{badge}</span>
            </div>

            <ArcHeading
              as="h2"
              className="select-none text-2xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-3xl lg:text-[2.45rem]"
            >
              {headline}
            </ArcHeading>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm lg:text-right">
            {subtitle}
          </p>
        </div>

        {/* ── Single-Frame 2-Column Interactive Layout ── */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN (5 Cols): 3D Molded Acrylic Folder + Upright Paper Sheets */}
          <div className="hidden lg:flex lg:flex-col lg:items-center lg:col-span-5">
            <div
              onClick={handleNextFolderSheet}
              className="group relative h-[465px] w-full max-w-[390px] cursor-pointer select-none sm:h-[490px] sm:max-w-[410px]"
              title="Click folder to pull next paper sheet"
            >
              {/* 1. Back Folder Plate */}
              <div className="absolute inset-x-3 bottom-2 h-[295px] drop-shadow-[0_24px_38px_rgba(76,29,149,0.26)] sm:inset-x-4 sm:h-[315px]">
                <svg
                  viewBox="0 0 380 315"
                  className="h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <path
                    d={FOLDER_PATH}
                    fill={`url(#${backplateId})`}
                    stroke="#C4B5FD"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* 2. Fanned Upright Portrait Paper Sheets */}
              <div className="pointer-events-auto absolute inset-x-0 top-2 bottom-10 flex items-end justify-center">
                {items.map((faq, index) => {
                  const isActive = index === safeIdx;

                  return (
                    <motion.div
                      key={faq.id}
                      animate={{
                        y: isActive ? -135 : -24 + faq.fanY,
                        x: isActive ? 0 : faq.fanX,
                        rotate: isActive ? 0 : faq.fanRotation,
                        scale: isActive ? 1.04 : 0.94,
                        zIndex: isActive ? 25 : 10 + index,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 290,
                        damping: 24,
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIdx(index);
                      }}
                      style={{
                        transformOrigin: "bottom center",
                      }}
                      className={`absolute h-[285px] w-[206px] overflow-hidden rounded-[4px] border bg-white p-3.5 text-slate-900 transition-shadow duration-300 sm:h-[305px] sm:w-[222px] ${
                        isActive
                          ? "border-slate-300 shadow-[0_22px_42px_-12px_rgba(15,23,42,0.34),0_4px_12px_rgba(0,0,0,0.08)] ring-1 ring-[#8B77FF]/45"
                          : "border-slate-200/95 shadow-[0_10px_22px_-6px_rgba(15,23,42,0.22)] hover:border-purple-300"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-transparent to-slate-100/70"
                      />
                      <div className="relative z-10 h-full w-full">
                        {faq.renderSheet ? (
                          faq.renderSheet()
                        ) : (
                          <DefaultPaperSheet item={faq} index={index} />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* 3. Front 3D Molded Translucent Acrylic Folder Pocket */}
              <div className="pointer-events-none absolute inset-x-3 bottom-2 z-30 h-[295px] drop-shadow-[0_24px_40px_rgba(88,28,135,0.35)] sm:inset-x-4 sm:h-[315px]">
                {/* Heavy Frosted Acrylic Blur */}
                <div
                  className="pointer-events-none absolute inset-0 bg-purple-400/10 backdrop-blur-[13px]"
                  style={{
                    clipPath: `url(#${clipId})`,
                    WebkitClipPath: `url(#${clipId})`,
                  }}
                />

                {/* Multi-Layered 3D Acrylic Rim, Refraction Tube & Specular Highlights */}
                <svg
                  viewBox="0 0 380 315"
                  className="relative z-10 h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <path
                    d={FOLDER_PATH}
                    fill={`url(#${glassFillId})`}
                    filter={`url(#${bevelId})`}
                  />
                  <path d={FOLDER_PATH} fill={`url(#${sheenId})`} />
                  <path
                    d={FOLDER_PATH}
                    fill="none"
                    stroke={`url(#${rimGradId})`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 5 35 A 29 29 0 0 1 34 5 L 153 5 C 171 5, 178 12, 186 29 C 194 47, 203 57, 225 57 L 346 57 A 29 29 0 0 1 375 86 L 375 280 A 29 29 0 0 1 346 310 L 34 310 A 29 29 0 0 1 5 280 Z"
                    fill="none"
                    stroke={`url(#${innerTubeId})`}
                    strokeWidth="2.4"
                    filter={`url(#${rimGlowId})`}
                  />
                  <path
                    d="M 10 37 A 24 24 0 0 1 34 10 L 151 10 C 168 10, 174 16, 182 33 C 190 50, 200 62, 224 62 L 346 62 A 24 24 0 0 1 370 86 L 370 278 A 24 24 0 0 1 346 304 L 34 304 A 24 24 0 0 1 10 278 Z"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.1"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M 14 294 L 366 294"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeOpacity="0.55"
                    strokeLinecap="round"
                    filter={`url(#${rimGlowId})`}
                  />
                  <path
                    d="M 16 298 L 364 298"
                    stroke="#2E1065"
                    strokeWidth="2.5"
                    strokeOpacity="0.5"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Bottom Status Bar Resting on the Molded Lip */}
                <div className="pointer-events-none absolute inset-x-6 bottom-5 z-20 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-white" />
                    </span>
                    <span className="text-xs font-extrabold tracking-wide drop-shadow-[0_1px_3px_rgba(30,10,75,0.85)]">
                      {activeFAQ.sheetTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-white/30 bg-black/30 px-2 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-sm">
                      {currentFormatted} / {totalFormatted}
                    </span>
                    <span className="text-[10px] font-medium text-white/95 drop-shadow-xs">
                      Click to cycle
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Helper Caption */}
            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <Sparkles className="size-3 text-[#8B77FF]" />
              <span>Select any question to pull out its document sheet</span>
            </div>
          </div>

          {/* RIGHT COLUMN (7 Cols): Compact Single-Frame FAQ Accordion */}
          <div className="flex w-full flex-col justify-center space-y-2 lg:col-span-7">
            {items.map((faq, index) => {
              const isOpen = index === safeIdx;
              const IconComponent = faq.icon;

              return (
                <div
                  key={faq.id}
                  onClick={() => setActiveIdx(index)}
                  className={`group cursor-pointer overflow-hidden rounded-xl border transition-all duration-200 ${
                    isOpen
                      ? "border-[#8B77FF] bg-purple-50/75 shadow-[0_6px_20px_rgba(139,119,255,0.10)]"
                      : "border-slate-200/90 bg-white hover:border-purple-200 hover:bg-slate-50/80"
                  }`}
                >
                  {/* Compact Accordion Header */}
                  <div className="flex items-center justify-between gap-2.5 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3">
                    <div className="flex flex-1 items-center gap-3">
                      <div
                        className={`flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isOpen
                            ? "border-[#8B77FF] bg-[#8B77FF] text-white"
                            : "border-slate-200 bg-slate-50 text-slate-500 group-hover:border-purple-200 group-hover:text-[#8B77FF]"
                        }`}
                      >
                        <IconComponent className="size-4" />
                      </div>

                      <h3
                        className={`text-xs sm:text-sm ${
                          isOpen
                            ? "font-bold text-slate-950"
                            : "font-semibold text-slate-800 group-hover:text-slate-950"
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>

                    <ChevronDown
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[#8B77FF]"
                          : "text-slate-400 group-hover:text-slate-700"
                      }`}
                    />
                  </div>

                  {/* Compact Expanded Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.24,
                          ease: [0.04, 0.62, 0.23, 0.98],
                        }}
                      >
                        <div className="ml-11 border-t border-purple-200/60 px-4 pt-2.5 pb-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Compact WhatsApp Support Strip */}
            {/* <div className="!mt-3 flex flex-col items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 sm:flex-row">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <MessageCircle className="size-3.5 text-[#8B77FF]" />
                <span>{whatsappPrompt}</span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#8B77FF] transition-colors hover:text-[#6D28D9]"
              >
                <span>{whatsappCta}</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
