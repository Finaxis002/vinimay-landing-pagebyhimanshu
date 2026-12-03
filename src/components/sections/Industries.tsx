"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Utensils,
  Dumbbell,
  ShoppingBag,
  Truck,
  Factory,
  Building2,
  ArrowUpRight,
  Sparkles,
  Printer,
  Radio,
  MessageSquare,
  MapPin,
  Layers,
  CheckCircle2,
  Package,
  type LucideIcon,
} from "lucide-react";
import ArcHeading from "@/components/common/ArcHeading";

/* ------------------------------------------------------------------ */
/* Industry Data & Theme Configurations                               */
/* ------------------------------------------------------------------ */

interface IndustryConfig {
  id: string;
  num: string;
  title: string;
  badge: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  glowGradient: string;
  icon: LucideIcon;
  highlights: string[];
}

const INDUSTRIES: IndustryConfig[] = [
  {
    id: "restaurant",
    num: "01",
    title: "Restaurant & Cafe Billing Software",
    badge: "RESTAURANT POS & KITCHEN OS",
    description:
      "Fast table billing, thermal KOT printing, and automated recipe-based inventory deduction.",
    ctaLabel: "Explore Restaurant POS →",
    href: "/industries/restaurant",
    accent: "#7c3aed",
    accentBg: "bg-purple-50",
    accentBorder: "border-purple-200",
    accentText: "text-purple-700",
    glowGradient: "from-purple-500/12 via-indigo-500/5 to-transparent",
    icon: Utensils,
    highlights: [
      "Live Table & KOT Routing",
      "Aggregator Order Sync",
      "Recipe BOM Deduction",
    ],
  },
  {
    id: "gyms",
    num: "02",
    title: "Gym & Fitness Club Management",
    badge: "GYM & MEMBERSHIP SOFTWARE",
    description:
      "Automate membership renewals, recurring GST invoices, member check-ins, lead tracking, and trainer commissions.",
    ctaLabel: "Explore Gym Software →",
    href: "/industries/gyms",
    accent: "#db2777",
    accentBg: "bg-pink-50",
    accentBorder: "border-pink-200",
    accentText: "text-pink-700",
    glowGradient: "from-pink-500/12 via-rose-500/5 to-transparent",
    icon: Dumbbell,
    highlights: [
      "Short-Code Punch-In",
      "Auto Renewal Reminders",
      "Trainer Commission Splits",
    ],
  },
  {
    id: "kirana",
    num: "03",
    title: "Retail & Kirana Billing Software",
    badge: "RETAIL & WHOLESALE POS",
    description:
      "Fast barcode billing, low-stock alerts, purchase entries, WhatsApp invoices, and party-wise ledger tracking.",
    ctaLabel: "Explore Retail Billing →",
    href: "/industries/kirana",
    accent: "#059669",
    accentBg: "bg-emerald-50",
    accentBorder: "border-emerald-200",
    accentText: "text-emerald-700",
    glowGradient: "from-emerald-500/12 via-teal-500/5 to-transparent",
    icon: ShoppingBag,
    highlights: [
      "0.3s Laser Barcode Scan",
      "1-Tap WhatsApp PDF Bill",
      "Party Udhaar Tracking",
    ],
  },
  {
    id: "transportation",
    num: "04",
    title: "Transport, Travels & Trip Billing",
    badge: "FLEET & TRIP BILLING",
    description:
      "Manage fleet trips, From–To passenger or freight routes, fixed + per-km pricing, driver & fuel expenses, and GST e-way bills.",
    ctaLabel: "Explore Fleet & Trips →",
    href: "/industries/transportation",
    accent: "#2563eb",
    accentBg: "bg-blue-50",
    accentBorder: "border-blue-200",
    accentText: "text-blue-700",
    glowGradient: "from-blue-500/12 via-sky-500/5 to-transparent",
    icon: Truck,
    highlights: [
      "Route & Trip Sheets",
      "Fixed + Per-Km Billing",
      "Diesel, Toll & E-Way",
    ],
  },
  {
    id: "manufacturing",
    num: "05",
    title: "Manufacturing & Production",
    badge: "BOM & PRODUCTION",
    description:
      "Track Bill of Materials (BOM), raw material consumption, batch production logs, and finished-goods stock costing.",
    ctaLabel: "Explore Manufacturing ERP →",
    href: "/industries/manufacturing",
    accent: "#d97706",
    accentBg: "bg-amber-50",
    accentBorder: "border-amber-200",
    accentText: "text-amber-700",
    glowGradient: "from-amber-500/12 via-orange-500/5 to-transparent",
    icon: Factory,
    highlights: [
      "Auto Raw-Stock Deduction",
      "Batch Production Logs",
      "Real-Time Landed Cost",
    ],
  },
  {
    id: "properties",
    num: "06",
    title: "Real Estate & Property Billing",
    badge: "REAL ESTATE & UNIT MATRIX",
    description:
      "Manage projects, floor-by-floor unit availability, booking proformas, and GST invoices with automatic inventory sync.",
    ctaLabel: "Explore Property Suite →",
    href: "/industries/properties",
    accent: "#0891b2",
    accentBg: "bg-cyan-50",
    accentBorder: "border-cyan-200",
    accentText: "text-cyan-700",
    glowGradient: "from-cyan-500/12 via-sky-500/5 to-transparent",
    icon: Building2,
    highlights: [
      "Visual Unit Matrix",
      "Floor Layout Cloning",
      "Booking & GST Invoices",
    ],
  },
  {
    id: "courier",
    num: "07",
    title: "Courier & Parcel Billing Software",
    badge: "VOLUMETRIC & PARCEL POS",
    description:
      "Calculate L × W × H volumetric weight automatically, capture sender-receiver details, and send SAC 996812 GST bills on WhatsApp.",
    ctaLabel: "Explore Courier Billing →",
    href: "/industries/courier",
    accent: "#4f46e5",
    accentBg: "bg-indigo-50",
    accentBorder: "border-indigo-200",
    accentText: "text-indigo-700",
    glowGradient: "from-indigo-500/12 via-violet-500/5 to-transparent",
    icon: Package,
    highlights: [
      "Auto Volumetric Weight",
      "Sender & Receiver Logs",
      "SAC 996812 GST",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Interactive Live UI Showcase for Each Industry                     */
/* ------------------------------------------------------------------ */

function IndustryStagePreview({ idx }: { idx: number }) {
  switch (idx) {
    case 0:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Table #04 • Main Dining
                </p>
                <p className="text-[11px] text-slate-400">
                  4 Guests • Active 24m
                </p>
              </div>
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold text-amber-800">
              KOT #108
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 text-center">
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Running Table Total
            </span>
            <div className="mt-1 font-mono text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              ₹1,240
              <span className="text-base font-normal text-slate-400">.00</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Recipe Auto-Deducted: -2 Buns, -2 Patties, -40g Cheese
              </span>
            </span>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-700">
              <Printer className="h-3.5 w-3.5" /> Kitchen Thermal KOT Printed
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600">
              0.2s latency
            </span>
          </div>
        </div>
      );

    case 1:
      return (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-900 via-purple-950 to-pink-900 p-5 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-pink-200">
                Vinimay Digital Gym Pass
              </span>
              <Radio className="h-4 w-4 animate-pulse text-pink-300" />
            </div>

            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/60">
                  Active Member
                </p>
                <p className="mt-0.5 text-lg font-bold tracking-tight">
                  Himanshu Deshmukh
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-emerald-300">
                  Annual Pro Plan • Valid till Dec 2026
                </p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-right backdrop-blur-md">
                <span className="block text-[9px] uppercase text-white/60">
                  Short Code
                </span>
                <span className="font-mono text-sm font-black">#108</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-500" />
              <span className="font-bold text-slate-800">
                Front Desk Turnstile #01
              </span>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
              ✔ Attendance &amp; SMS Logged
            </span>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 text-center">
            <div className="pointer-events-none absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 animate-pulse bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.85)]" />

            <div className="mx-auto mb-3 flex h-14 max-w-55 items-center justify-center gap-1.5 opacity-90">
              <span className="h-full w-1 bg-slate-900" />
              <span className="h-full w-2.5 bg-slate-900" />
              <span className="h-full w-0.5 bg-slate-900" />
              <span className="h-full w-3 bg-slate-900" />
              <span className="h-full w-1 bg-slate-900" />
              <span className="h-full w-0.5 bg-slate-900" />
              <span className="h-full w-2 bg-slate-900" />
              <span className="h-full w-1 bg-slate-900" />
              <span className="h-full w-3 bg-slate-900" />
              <span className="h-full w-1.5 bg-slate-900" />
            </div>

            <div className="flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs">
              <span className="font-mono font-bold text-slate-700">
                EAN 8 901030 452912
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                0.3s Instant Scan
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
                <MessageSquare className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">
                  GST Invoice INV-1092.pdf
                </p>
                <p className="text-[11px] text-emerald-800">
                  Dispatched to Customer WhatsApp
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-extrabold text-emerald-700">
              ✓✓ 0.8s
            </span>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span>Delhi › Mumbai Freight Corridor</span>
            </div>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[11px] font-bold text-blue-700">
              1,420 KM
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3">
            <svg className="h-14 w-full" viewBox="0 0 280 56" fill="none">
              <path
                d="M 16 40 Q 90 8, 150 32 T 264 16"
                stroke="#cbd5e1"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 16 40 Q 90 8, 150 32 T 264 16"
                stroke="#2563eb"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
              <circle cx="16" cy="40" r="5" fill="#2563eb" />
              <circle
                cx="150"
                cy="32"
                r="7"
                fill="#9333ea"
                className="animate-ping opacity-40"
              />
              <circle cx="150" cy="32" r="5" fill="#9333ea" />
              <circle cx="264" cy="16" r="5" fill="#16a34a" />
            </svg>
            <div className="flex justify-between font-mono text-[10px] font-bold text-slate-500">
              <span>ORIGIN: DELHI HUB</span>
              <span className="text-purple-700">IN TRANSIT • LR #441</span>
              <span>DEST: JNPT MUMBAI</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <span className="block text-[10px] font-semibold uppercase text-slate-400">
                Freight Bill Total
              </span>
              <span className="mt-0.5 block font-mono text-base font-black text-emerald-700">
                ₹42,800
              </span>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <span className="block text-[10px] font-semibold uppercase text-slate-400">
                Diesel &amp; Toll Log
              </span>
              <span className="mt-0.5 block font-mono text-base font-black text-blue-700">
                ₹11,450
              </span>
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-500" />
              <span>Production Batch #BOM-2026</span>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800">
              85% Complete
            </span>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs">
            <div className="flex items-center justify-between font-semibold text-slate-700">
              <span>Raw Steel Coil + Polymer Resin</span>
              <span className="font-bold text-amber-700">Auto-Issued</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-[85%] rounded-full bg-linear-to-r from-amber-500 to-orange-500" />
            </div>
            <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
              <span>
                Scrap Variance:{" "}
                <strong className="text-emerald-700">0.8% (Optimal)</strong>
              </span>
              <span>
                Output: <strong className="text-slate-900">1,200 Units</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs">
            <span className="flex items-center gap-2 font-semibold text-slate-700">
              <Layers className="h-4 w-4 text-amber-600" />
              Calculated Unit Landed Cost
            </span>
            <span className="font-mono text-sm font-black text-emerald-700">
              ₹485.50 / pc
            </span>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <div>
                <p className="font-bold text-slate-900">
                  Tower B • Unit 402 (3BHK)
                </p>
                <p className="text-[11px] text-slate-500">
                  1,480 sq. ft. • Booking Contract
                </p>
              </div>
            </div>
            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 font-mono text-[11px] font-bold text-cyan-800">
              Booked
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-emerald-700">
              12 Available
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-amber-700">
              8 Booked
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-100 py-2.5 text-slate-700">
              24 Sold
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-cyan-200 bg-cyan-50/80 px-4 py-2.5 text-xs">
            <span className="font-semibold text-cyan-950">
              Proforma → GST Tax Invoice
            </span>
            <span className="font-mono font-bold text-emerald-700">
              Inventory Synced ✓
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Package className="h-4 w-4 text-indigo-600" />
              <span>Docket #COUR-2026 • SAC 996812</span>
            </div>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-[11px] font-bold text-indigo-700">
              3.2 kg Vol.
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
              <span className="block text-[10px] font-semibold uppercase text-slate-400">
                Sender
              </span>
              <span className="mt-0.5 block font-bold text-slate-900">
                Apex Traders, Delhi
              </span>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
              <span className="block text-[10px] font-semibold uppercase text-slate-400">
                Receiver
              </span>
              <span className="mt-0.5 block font-bold text-slate-900">
                Kiran Retail, Pune
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/80 px-4 py-2.5 text-xs">
            <span className="font-semibold text-indigo-950">
              Dimensions: 40 × 30 × 13 cm (L×W×H)
            </span>
            <span className="font-mono font-bold text-emerald-700">
              WhatsApp Sent ✓✓
            </span>
          </div>
        </div>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Main Editorial Split-Stage Component                               */
/* ------------------------------------------------------------------ */

export default function Industries() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIdxRef = useRef<number>(0);
  const transitionLockRef = useRef<number>(0);

  const activeIndustry = INDUSTRIES[activeIdx];
  const ActiveIcon = activeIndustry.icon;

  // Unified transition handler with debounce lock against rapid double-firing
  const transitionTo = useCallback((nextIdx: number) => {
    const current = activeIdxRef.current;
    if (nextIdx === current) return;

    const now = Date.now();
    if (now - transitionLockRef.current < 120) return;
    transitionLockRef.current = now;

    setDirection(nextIdx > current ? 1 : -1);
    activeIdxRef.current = nextIdx;
    setActiveIdx(nextIdx);
  }, []);

  // Scroll-driven synchronization with fixed-height rows (zero layout shift)
  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        ScrollTrigger.create({
          trigger: row,
          start: "top 46%",
          end: "bottom 46%",
          onEnter: () => transitionTo(idx),
          onEnterBack: () => transitionTo(idx),
        });
      });
    });

    // On phones the cards form a vertical list; use live bounding rects on scroll
    // so dynamic sections above never leave ScrollTrigger offsets stale.
    mm.add("(max-width: 1023px)", () => {
      let rafId = 0;

      const updateActiveFromScroll = () => {
        rafId = 0;
        const targetY = window.innerHeight * 0.48;
        let bestIdx = activeIdxRef.current;
        let bestDist = Infinity;

        rowRefs.current.forEach((row, idx) => {
          if (!row) return;
          const rect = row.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) return;
          const centerY = rect.top + rect.height / 2;
          const dist = Math.abs(centerY - targetY);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });

        if (bestIdx !== activeIdxRef.current) {
          setDirection(bestIdx > activeIdxRef.current ? 1 : -1);
          activeIdxRef.current = bestIdx;
          setActiveIdx(bestIdx);
        }
      };

      const onMobileScroll = () => {
        if (!rafId) {
          rafId = requestAnimationFrame(updateActiveFromScroll);
        }
      };

      window.addEventListener("scroll", onMobileScroll, { passive: true });
      updateActiveFromScroll();

      return () => {
        window.removeEventListener("scroll", onMobileScroll);
        if (rafId) cancelAnimationFrame(rafId);
      };
    });

    return () => mm.revert();
  }, [transitionTo]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 4,
      ry: (px - 0.5) * 5,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="industries"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-slate-100 bg-[#FAFAFC] py-20 text-slate-900 sm:py-28 lg:py-32"
    >
      {/* Dynamic Ambient Wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-linear-to-br ${activeIndustry.glowGradient} transition-all duration-700`}
      />

      <div className="relative z-10 mx-auto max-w-350 px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-purple-700 shadow-2xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-purple-600" />
            <span>BUILT FOR EVERY INDUSTRY</span>
          </div>

          <ArcHeading
            as="h2"
            className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl"
          >
            Free GST Billing &amp; POS Software Built for Your Business
          </ArcHeading>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-500 sm:text-lg">
            Flexible GST &amp; tax billing, inventory, and accounting built for
            every business model and trade worldwide—100% free forever.
          </p>
        </header>

        {/* Split Stage: Scrollable Left Column + Sticky Fixed Right Column */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN (6 Cols): Fixed-Height Rows Prevent Scroll Layout Shift */}
          <div className="space-y-4 lg:col-span-6">
            {INDUSTRIES.map((item, idx) => {
              const isActive = idx === activeIdx;
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    transitionTo(idx);
                  }}
                  onClick={() => transitionTo(idx)}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl border p-6 transition-all duration-500 sm:p-7 ${
                    isActive
                      ? "border-slate-300/90 bg-white shadow-[0_18px_40px_-15px_rgba(15,23,42,0.08)]"
                      : "border-slate-200/70 bg-white/55 opacity-60 hover:bg-white/90 hover:opacity-90"
                  }`}
                >
                  {/* Active Left Accent Indicator Pill */}
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: isActive ? item.accent : "transparent",
                    }}
                    className={`absolute inset-y-5 left-0 w-1 rounded-r-full transition-all duration-500 ${
                      isActive
                        ? "scale-y-100 opacity-100"
                        : "scale-y-50 opacity-0"
                    }`}
                  />

                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3 sm:items-center">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`shrink-0 font-mono text-xs font-bold tracking-wider transition-colors duration-300 ${
                          isActive ? item.accentText : "text-slate-400"
                        }`}
                      >
                        {item.num}
                      </span>

                      <h3
                        className={`text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl ${
                          isActive ? "text-slate-950" : "text-slate-700"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`hidden whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 sm:inline-block ${
                          isActive
                            ? `${item.accentBg} ${item.accentBorder} ${item.accentText}`
                            : "border-slate-200 bg-slate-100/80 text-slate-500"
                        }`}
                      >
                        {item.badge}
                      </span>

                      <Link
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Explore ${item.title}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-25 ${
                          isActive
                            ? "rotate-0 border-slate-900 bg-slate-900 text-white"
                            : "-rotate-45 border-slate-200 bg-white text-slate-400 group-hover:border-slate-300 group-hover:text-slate-700"
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Always-Mounted Description & Tags (No Height Jumping) */}
                  <div className="mt-3.5 pl-8">
                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-md bg-slate-100/90 px-2 py-1 text-[11px] font-semibold text-slate-700"
                          >
                            <CheckCircle2
                              style={{
                                color: isActive ? item.accent : "#94a3b8",
                              }}
                              className="h-3 w-3 shrink-0 transition-colors duration-300"
                            />
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          backgroundColor: isActive ? item.accent : "#f1f5f9",
                          color: isActive ? "#ffffff" : "#475569",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-2xs transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.ctaLabel}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN (6 Cols): Pinned / Sticky Dual-Layer Crossfade Stage */}
          <div className="hidden lg:block lg:sticky lg:top-28 lg:self-start lg:col-span-6">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="relative flex min-h-125 flex-col justify-between overflow-hidden rounded-4xl border border-slate-200/90 bg-white px-6 py-8 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08)] transition-transform duration-200 ease-out sm:min-h-135 sm:px-8 sm:py-10"
            >
              {/* Window Top Chrome Bar */}
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] font-semibold text-slate-400 transition-all duration-300">
                    vinimay.sharda.co.in / {activeIndustry.id}
                  </span>
                </div>

                <span
                  className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors duration-300 ${activeIndustry.accentBg} ${activeIndustry.accentBorder} ${activeIndustry.accentText}`}
                >
                  <ActiveIcon className="h-3.5 w-3.5" />
                  <span>{activeIndustry.badge}</span>
                </span>
              </div>

              {/* Stage Preview (Vertically Centered Inside Taller Card) */}
              <div className="relative my-auto py-4">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: direction * 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <IndustryStagePreview idx={activeIdx} />
                </motion.div>
              </div>

              {/* Bottom Stage Footer + Step Progress Dots */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-semibold text-slate-400">
                    {activeIndustry.num} / 0{INDUSTRIES.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {INDUSTRIES.map((ind, i) => (
                      <button
                        key={ind.id}
                        type="button"
                        aria-label={`Preview ${ind.title}`}
                        onClick={() => transitionTo(i)}
                        style={{
                          backgroundColor:
                            i === activeIdx ? activeIndustry.accent : "#e2e8f0",
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === activeIdx ? "w-5" : "w-1.5 hover:bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <Link
                  href={activeIndustry.href}
                  className={`inline-flex items-center gap-1 font-bold transition-colors duration-300 ${activeIndustry.accentText} hover:underline`}
                >
                  <span>Open Workspace</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
