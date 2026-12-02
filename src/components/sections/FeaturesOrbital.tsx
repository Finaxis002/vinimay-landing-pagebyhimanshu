"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FileText,
  Package,
  ScanBarcode,
  Users,
  Building2,
  ArrowLeftRight,
  Truck,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Zap,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  QrCode,
  BellRing,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { OsmoRoll } from "../common/OsmoRoll";
import ArcHeading from "@/components/common/ArcHeading";

/* ------------------------------------------------------------------ */
/* Types & Module Definitions (All 7 Vinimay Suites)                  */
/* ------------------------------------------------------------------ */

interface FeatureSuite {
  id: string;
  num: string;
  title: string;
  dockLabel: string;
  tag: string;
  headline: string;
  description: string;
  statValue: string;
  statLabel: string;
  secondaryStatValue: string;
  secondaryStatLabel: string;
  accent: string;
  accentSoft: string;
  glowRgba: string;
  gradientClass: string;
  icon: LucideIcon;
  bullets: string[];
}

const SUITES: FeatureSuite[] = [
  {
    id: "gst-billing",
    num: "01",
    title: "GST Billing & Invoicing",
    dockLabel: "GST Billing",
    tag: "TAX & COMPLIANCE ENGINE",
    headline: "Zero-error GST invoices in 12 seconds.",
    description:
      "Auto-verify buyer GSTINs, split CGST/SGST vs. IGST by state code, generate E-Way bills, and export CA-ready GSTR-1 & GSTR-3B JSONs.",
    statValue: "0.4s",
    statLabel: "Auto Tax Split",
    secondaryStatValue: "100%",
    secondaryStatLabel: "GSTR-1 & 3B Ready",
    accent: "#7c3aed",
    accentSoft: "#f3e8ff",
    glowRgba: "rgba(124, 58, 237, 0.22)",
    gradientClass: "from-[#7c3aed] via-[#6d28d9] to-[#4c1d95]",
    icon: FileText,
    bullets: [
      "Instant GSTIN lookup & state auto-detection",
      "A4, A5 & 3-inch thermal print layouts",
      "1-click WhatsApp PDF & payment link share",
    ],
  },
  {
    id: "inventory",
    num: "02",
    title: "Inventory Management",
    dockLabel: "Inventory",
    tag: "MULTI-GODOWN LIVE STOCK",
    headline: "Every SKU, batch & godown synced live.",
    description:
      "Monitor stock levels across warehouses in real time with automated low-stock alerts, barcode labels, and batch expiry tracking.",
    statValue: "1,420",
    statLabel: "Live SKUs Tracked",
    secondaryStatValue: "Zero",
    secondaryStatLabel: "Stockout Surprises",
    accent: "#059669",
    accentSoft: "#d1fae5",
    glowRgba: "rgba(5, 150, 105, 0.22)",
    gradientClass: "from-[#059669] via-[#047857] to-[#064e3b]",
    icon: Package,
    bullets: [
      "Real-time stock deduction on every bill",
      "Custom units (sq. ft., box, kg, pcs, batch)",
      "Instant low-stock & expiry reorder alerts",
    ],
  },
  {
    id: "pos-billing",
    num: "03",
    title: "POS Billing",
    dockLabel: "POS Counter",
    tag: "0.8S RETAIL CHECKOUT",
    headline: "Built for rush-hour retail counters.",
    description:
      "Scan barcodes rapidly, accept split Cash + UPI payments, apply instant item discounts, and fire 80mm thermal receipts without lag.",
    statValue: "0.8s",
    statLabel: "Barcode Scan Speed",
    secondaryStatValue: "Cash+UPI",
    secondaryStatLabel: "Split Tender Ready",
    accent: "#2563eb",
    accentSoft: "#dbeafe",
    glowRgba: "rgba(37, 99, 235, 0.22)",
    gradientClass: "from-[#2563eb] via-[#1d4ed8] to-[#1e3a8a]",
    icon: ScanBarcode,
    bullets: [
      "Keyboard-first rapid billing shortcuts",
      "Split Cash, UPI QR & Card tender modes",
      "Direct Bluetooth & USB thermal printing",
    ],
  },
  {
    id: "customers",
    num: "04",
    title: "Customer Management",
    dockLabel: "Customers",
    tag: "SMART KHATA & CRM",
    headline: "Collect udhaar 3x faster on WhatsApp.",
    description:
      "Track party-wise credit limits, monitor aging receivables, and send automated WhatsApp ledger reminders with instant payment links.",
    statValue: "3.2x",
    statLabel: "Faster Collections",
    secondaryStatValue: "₹50k+",
    secondaryStatLabel: "Credit Guardrails",
    accent: "#4f46e5",
    accentSoft: "#e0e7ff",
    glowRgba: "rgba(79, 70, 229, 0.22)",
    gradientClass: "from-[#4f46e5] via-[#4338ca] to-[#312e81]",
    icon: Users,
    bullets: [
      "Party credit limit locks & overdue alerts",
      "Automated WhatsApp payment nudges",
      "1-click customer statement PDF download",
    ],
  },
  {
    id: "vendors",
    num: "05",
    title: "Vendor Management",
    dockLabel: "Vendors",
    tag: "PROCUREMENT & ITC",
    headline: "Supplier POs to ITC reconciliation.",
    description:
      "Convert purchase orders into GRNs and supplier bills in one click, track payable due dates, and ensure 100% GSTR-2B Input Tax Credit.",
    statValue: "100%",
    statLabel: "GSTR-2B ITC Match",
    secondaryStatValue: "1-Click",
    secondaryStatLabel: "PO to Bill Convert",
    accent: "#d97706",
    accentSoft: "#fef3c7",
    glowRgba: "rgba(217, 119, 6, 0.22)",
    gradientClass: "from-[#d97706] via-[#b45309] to-[#78350f]",
    icon: Building2,
    bullets: [
      "Purchase Orders, GRN & Debit Notes",
      "Supplier-wise payable aging calendar",
      "Input Tax Credit (ITC) mismatch alerts",
    ],
  },
  {
    id: "transactions",
    num: "06",
    title: "Transaction Management",
    dockLabel: "Accounting",
    tag: "DOUBLE-ENTRY LEDGERS",
    headline: "CA-grade books without hiring an army.",
    description:
      "Every invoice, receipt, contra transfer, and journal voucher posts automatically to balanced ledgers, Trial Balance, P&L, and Balance Sheet.",
    statValue: "Auto",
    statLabel: "Double-Entry Sync",
    secondaryStatValue: "CA-Ready",
    secondaryStatLabel: "P&L & Balance Sheet",
    accent: "#0d9488",
accentSoft: "#ccfbf1",
glowRgba: "rgba(13, 148, 136, 0.22)",
gradientClass: "from-[#0d9488] via-[#0f766e] to-[#134e4a]",
    icon: ArrowLeftRight,
    bullets: [
      "Sales, Purchases, Receipts, Payments & Journals",
      "Bank & UPI contra entry reconciliation",
      "Instant Tally, Excel & PDF audit exports",
    ],
  },
  {
    id: "logistics",
    num: "07",
    title: "Trip & Transportation",
    dockLabel: "Fleet & Trips",
    tag: "LR / BILTI & E-WAY SUITE",
    headline: "Know your net profit on every single trip.",
    description:
      "Assign trucks and drivers, generate LR/bilti & GST e-way bills, log diesel and toll expenses, and bill party freight in seconds.",
    statValue: "29.6%",
    statLabel: "Avg Trip Margin",
    secondaryStatValue: "1-Tap",
    secondaryStatLabel: "LR / Bilti & E-Way",
    accent: "#0284c7",
    accentSoft: "#e0f2fe",
    glowRgba: "rgba(2, 132, 199, 0.22)",
    gradientClass: "from-[#0284c7] via-[#0369a1] to-[#0c4a6e]",
    icon: Truck,
    bullets: [
      "Instant LR / Bilti & E-Way bill generation",
      "Trip-wise diesel, toll & driver expense log",
      "Real-time trip profitability & freight ledger",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Interactive Live Micro-App Canvas inside the 3D Stage              */
/* ------------------------------------------------------------------ */

function LiveModuleCanvas({ activeIdx }: { activeIdx: number }) {
  // Interactive mini-states so users can actually click inside the UI preview!
  const [gstSupplyType, setGstSupplyType] = useState<"intra" | "inter">("intra");
  const [posItemsCount, setPosItemsCount] = useState<number>(3);
  const [reminderSent, setReminderSent] = useState<boolean>(false);
  const [tripDiesel, setTripDiesel] = useState<number>(18500);

  // Reset interactive states cleanly when switching modules
  useEffect(() => {
    setReminderSent(false);
  }, [activeIdx]);

  switch (activeIdx) {
    case 0: {
      // GST Billing Live Interactive Tax Splitter
      const base = 10000;
      const tax = 1800;
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setGstSupplyType("intra")}
              className={`flex-1 rounded-lg py-1.5 text-[11px] font-extrabold transition-all ${
                gstSupplyType === "intra"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Intra-State (Delhi → Delhi)
            </button>
            <button
              type="button"
              onClick={() => setGstSupplyType("inter")}
              className={`flex-1 rounded-lg py-1.5 text-[11px] font-extrabold transition-all ${
                gstSupplyType === "inter"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Inter-State (Delhi → Mumbai)
            </button>
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white">
                Sharma Traders • #INV-0842
              </span>
              <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                ✔ GSTIN Verified
              </span>
            </div>

            <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-xs">
              <div className="flex justify-between text-white/75">
                <span>Taxable Value (HSN 8471)</span>
                <span>₹{base.toLocaleString("en-IN")}.00</span>
              </div>
              {gstSupplyType === "intra" ? (
                <>
                  <div className="flex justify-between text-purple-200">
                    <span>CGST (9.0%)</span>
                    <span>₹{(tax / 2).toLocaleString("en-IN")}.00</span>
                  </div>
                  <div className="flex justify-between text-purple-200">
                    <span>SGST (9.0%)</span>
                    <span>₹{(tax / 2).toLocaleString("en-IN")}.00</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-amber-200">
                  <span>IGST (18.0%)</span>
                  <span>₹{tax.toLocaleString("en-IN")}.00</span>
                </div>
              )}
              <div className="flex justify-between border-t border-white/15 pt-2 text-sm font-black text-white">
                <span>Invoice Total</span>
                <span className="text-emerald-300">
                  ₹{(base + tax).toLocaleString("en-IN")}.00
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 1: {
      // Inventory Live Stock Pulse
      return (
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white">
              Main Godown • Live SKU Feed
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-300" />
              SYNCED
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
              <div>
                <p className="font-bold text-white">Industrial Valve Set</p>
                <p className="text-[10px] text-white/65">Batch #B29 • Rack A4</p>
              </div>
              <span className="font-mono font-extrabold text-emerald-300">
                840 pcs
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-amber-300/30 bg-amber-500/15 px-3 py-2">
              <div>
                <p className="font-bold text-white">Copper Winding Coil</p>
                <p className="text-[10px] text-amber-200">
                  Reorder threshold: 60 units
                </p>
              </div>
              <span className="font-mono font-extrabold text-amber-200">
                ⚠ 50 left
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 2: {
      // POS Interactive Barcode Scanner Counter
      const total = posItemsCount * 580;
      return (
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <QrCode className="h-4 w-4 text-sky-300" />
              <span>Counter POS #01</span>
            </div>
            <button
              type="button"
              onClick={() => setPosItemsCount((c) => (c >= 9 ? 1 : c + 1))}
              className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-extrabold text-blue-950 shadow-sm transition hover:scale-105 active:scale-95"
            >
              + Scan Item (0.8s)
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white/10 p-2.5">
              <span className="text-[10px] text-white/65">Scanned Items</span>
              <p className="font-mono text-base font-black text-white">
                {posItemsCount} Items
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-2.5">
              <span className="text-[10px] text-white/65">Split UPI + Cash</span>
              <p className="font-mono text-base font-black text-emerald-300">
                ₹{total.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      );
    }

    case 3: {
      // Customer Management Interactive WhatsApp Reminder
      return (
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-white">Rajesh Enterprises</p>
              <p className="text-[10px] text-white/70">
                Credit Limit: ₹50,000 • Net 15
              </p>
            </div>
            <span className="font-mono text-sm font-black text-amber-200">
              ₹12,400 Due
            </span>
          </div>

          <button
            type="button"
            onClick={() => setReminderSent(true)}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition-all ${
              reminderSent
                ? "bg-emerald-400 text-slate-950"
                : "bg-white text-indigo-950 hover:bg-indigo-50"
            }`}
          >
            <BellRing className="h-3.5 w-3.5" />
            <span>
              {reminderSent
                ? "✔ WhatsApp Payment Link Sent!"
                : "Send 1-Tap WhatsApp Reminder"}
            </span>
          </button>
        </div>
      );
    }

    case 4: {
      // Vendor Management
      return (
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white">
              Bharat Chemical Corp (PO #204)
            </span>
            <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
              GRN Matched
            </span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-2 font-mono">
            <span className="text-white/75">GSTR-2B ITC Claimable</span>
            <span className="font-bold text-emerald-300">₹10,449.00</span>
          </div>
          <div className="flex justify-between font-mono">
            <span className="text-white/75">Payable (Due in 12d)</span>
            <span className="font-bold text-amber-200">₹68,500.00</span>
          </div>
        </div>
      );
    }

    case 5: {
      // Transaction Management
      return (
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white">
              Journal Voucher #JV-401
            </span>
            <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
              ✔ Balanced
            </span>
          </div>
          <div className="space-y-1 border-t border-white/10 pt-2 font-mono text-[11px]">
            <div className="flex justify-between text-emerald-200">
              <span>Dr. HDFC Current A/c</span>
              <span>₹1,45,200.00</span>
            </div>
            <div className="flex justify-between text-rose-200">
              <span>Cr. Trade Receivables</span>
              <span>₹1,45,200.00</span>
            </div>
          </div>
        </div>
      );
    }

    default: {
      // Trip & Transportation Live Profit Simulator
      const freight = 48000;
      const tollAndDriver = 15300;
      const netProfit = freight - tripDiesel - tollAndDriver;
      return (
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white">
              Trip #TR-882 • Delhi → Mumbai
            </span>
            <span className="font-mono text-[11px] font-bold text-sky-200">
              1,418 km
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-[11px] text-white/75">
              Diesel Cost: ₹{tripDiesel.toLocaleString("en-IN")}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setTripDiesel((d) => Math.max(12000, d - 1500))}
                className="rounded bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold hover:bg-white/25"
              >
                -₹1.5k
              </button>
              <button
                type="button"
                onClick={() => setTripDiesel((d) => Math.min(26000, d + 1500))}
                className="rounded bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold hover:bg-white/25"
              >
                +₹1.5k
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono">
            <span className="text-white/80">Freight: ₹48,000</span>
            <span className="text-sm font-black text-emerald-300">
              Net Profit: ₹{netProfit.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      );
    }
  }
}

/* ------------------------------------------------------------------ */
/* Main Awwwards-Style Kinetic Bento + 3D Dock Component              */
/* ------------------------------------------------------------------ */

export default function FeaturesOrbital() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [dragX, setDragX] = useState<number>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [dockMouseX, setDockMouseX] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const dockItemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSuite = SUITES[activeIdx];

  const selectSuite = useCallback((idx: number) => {
    const next = ((idx % SUITES.length) + SUITES.length) % SUITES.length;
    setActiveIdx(next);
  }, []);

// Infinite Kinetic Marquee & ScrollTrigger Entrance
  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (marqueeTrackRef.current) {
        gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          duration: 34,
          ease: "none",
          repeat: -1,
        });
      }

      gsap.fromTo(
        ".bento-reveal",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Morph transition whenever module changes
  useEffect(() => {
    if (!heroStageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".suite-morph",
        { opacity: 0, y: 16, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.45,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "filter,transform",
        },
      );
    }, heroStageRef);

    return () => ctx.revert();
  }, [activeIdx]);

  // 3D Perspective Card Tilt + Specular Glare
  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetCardTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  // macOS Dock proximity scale calculator
  const getDockItemScale = (idx: number) => {
    if (dockMouseX === null) return activeIdx === idx ? 1.08 : 1;
    const el = dockItemRefs.current[idx];
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(dockMouseX - center);
    const maxDist = 150;
    if (distance > maxDist) return activeIdx === idx ? 1.06 : 1;
    const boost = (1 - distance / maxDist) * 0.24;
    return 1 + boost;
  };

  return (
    <section
      ref={sectionRef}
      id="the-features"
      aria-labelledby="features-heading"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#0B0A16] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Dynamic Mood Aura that Shifts Color With Active Suite */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          style={{
            background: `radial-gradient(ellipse 65% 55% at 50% 42%, ${activeSuite.glowRgba} 0%, rgba(15,14,32,0) 72%)`,
          }}
          className="absolute inset-0 transition-all duration-700"
        />
        <div className="absolute -left-44 top-1/3 h-[360px] w-[360px] rounded-full bg-purple-600/30 blur-[120px]" />
        <div className="absolute -right-44 top-1/4 h-[380px] w-[380px] rounded-full bg-violet-600/30 blur-[120px]" />

        {/* Giant Kinetic Background Typography Marquee */}
        <div className="absolute top-28 left-0 flex w-max select-none opacity-[0.035]">
          <div
            ref={marqueeTrackRef}
            className="flex whitespace-nowrap font-black text-[110px] uppercase tracking-tighter sm:text-[170px]"
          >
            <span className="mx-8">
              GST BILLING • INVENTORY • POS • KHATA • VENDORS • JOURNALS • FLEET •
            </span>
            <span className="mx-8">
              GST BILLING • INVENTORY • POS • KHATA • VENDORS • JOURNALS • FLEET •
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <header className="bento-reveal mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span>Zero Cost • 100% Free Forever • 40,000+ Businesses</span>
          </div>

          <ArcHeading
            id="features-heading"
            as="h2"
            splitBy="chars"
            className="select-none text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Features
          </ArcHeading>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/80 sm:text-base lg:text-lg">
            Seven enterprise modules engineered into one zero-cost operating
            system. Interact with any suite below or try the live previews.
          </p>
        </header>

         {/* Magnetic Floating macOS-Style Module Dock */}
        <div className="bento-reveal mt-10 flex justify-center sm:mt-12">
          <div
            onMouseMove={(e) => setDockMouseX(e.clientX)}
            onMouseLeave={() => setDockMouseX(null)}
            role="tablist"
            aria-label="Select Vinimay feature suite"
            className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto px-1 py-1 sm:rounded-3xl sm:border sm:border-white/15 sm:bg-white/[0.07] sm:p-2 sm:px-3 sm:shadow-[0_20px_50px_rgba(0,0,0,0.5)] sm:backdrop-blur-2xl sm:gap-2.5"
          >
            {SUITES.map((suite, idx) => {
              const Icon = suite.icon;
              const isSelected = activeIdx === idx;
              const scale = getDockItemScale(idx);

              return (
                <button
                  key={suite.id}
                  ref={(el) => {
                    dockItemRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectSuite(idx)}
                  style={{
                    transform: `scale(${scale})`,
                  }}
                  className={`group relative flex shrink-0 items-center gap-2 rounded-2xl px-3 py-2 text-xs font-bold transition-all duration-200 ease-out sm:px-4 sm:py-2.5 ${
                    isSelected
                      ? "bg-white text-slate-950 shadow-lg"
                      : "bg-white/[0.07] text-slate-300 hover:bg-white/10 hover:text-white sm:bg-transparent"
                  }`}
                >
                  <span
                    style={{
                      backgroundColor: isSelected
                        ? suite.accent
                        : "rgba(255,255,255,0.12)",
                    }}
                    className={`flex h-7 w-7 items-center justify-center rounded-xl transition-colors ${
                      isSelected ? "text-white" : "text-slate-200"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="whitespace-nowrap">{suite.dockLabel}</span>

                  {/* Active Dot Indicator */}
                  {isSelected && (
                    <span
                      style={{ backgroundColor: suite.accent }}
                      className="hidden sm:block absolute -bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Awwwards Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {/* LEFT BENTO COLUMN (3 Cols): Live Metrics + Quick Module Index */}
          <div className="bento-reveal flex flex-col gap-3 lg:gap-5 lg:col-span-3">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
              {/* Metric Tile 1 */}
              <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl border border-white/10 bg-white/[0.04] p-4 lg:p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] lg:text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Performance
                  </span>
                  <Zap
                    style={{ color: activeSuite.accent }}
                    className="h-4 w-4 transition-colors duration-500"
                  />
                </div>
                <p className="mt-2 lg:mt-4 font-mono text-2xl lg:text-4xl font-black tracking-tight text-white">
                  {activeSuite.statValue}
                </p>
                <p className="mt-1 text-[11px] lg:text-xs font-semibold text-slate-400">
                  {activeSuite.statLabel}
                </p>
              </div>

              {/* Metric Tile 2 */}
              <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl border border-white/10 bg-white/[0.04] p-4 lg:p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] lg:text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Compliance
                  </span>
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 lg:mt-4 font-mono text-2xl lg:text-4xl font-black tracking-tight text-emerald-300">
                  {activeSuite.secondaryStatValue}
                </p>
                <p className="mt-1 text-[11px] lg:text-xs font-semibold text-slate-400">
                  {activeSuite.secondaryStatLabel}
                </p>
              </div>
            </div>

            {/* Suite Counter & Prev/Next Stepper */}
            <div className="mt-auto flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-xl">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Active Module
                </span>
                <span className="font-mono text-lg font-black text-white">
                  {activeSuite.num}{" "}
                  <span className="text-sm font-medium text-slate-500">
                    / 07
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectSuite(activeIdx - 1)}
                  aria-label="Previous feature module"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white hover:text-slate-950 active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectSuite(activeIdx + 1)}
                  aria-label="Next feature module"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white hover:text-slate-950 active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* CENTERPIECE 3D TILT HERO STAGE (6 Cols) */}
          <div className="bento-reveal lg:col-span-6">
            <div
              ref={heroStageRef}
              onPointerDown={(e) => {
                if (typeof window !== "undefined" && window.innerWidth >= 1024) return;
                e.currentTarget.dataset.dragStartX = String(e.clientX);
              }}
              onPointerUp={(e) => {
                const startX = Number(e.currentTarget.dataset.dragStartX);
                delete e.currentTarget.dataset.dragStartX;
                if (!Number.isNaN(startX)) {
                  const dx = e.clientX - startX;
                  if (dx < -40) {
                    selectSuite(activeIdx + 1);
                    setDragX(140);
                    requestAnimationFrame(() => requestAnimationFrame(() => setDragX(0)));
                    return;
                  }
                  if (dx > 40) {
                    selectSuite(activeIdx - 1);
                    setDragX(-140);
                    requestAnimationFrame(() => requestAnimationFrame(() => setDragX(0)));
                    return;
                  }
                }
                setDragX(0);
              }}
              onPointerCancel={(e) => {
                delete e.currentTarget.dataset.dragStartX;
                setDragX(0);
              }}
              onPointerMove={(e) => {
                const startX = e.currentTarget.dataset.dragStartX;
                if (startX !== undefined) {
                  setDragX(e.clientX - Number(startX));
                } else {
                  handleCardPointerMove(e);
                }
              }}
              onPointerLeave={(e) => {
                delete e.currentTarget.dataset.dragStartX;
                setDragX(0);
                resetCardTilt();
              }}
              style={{
                transform: `perspective(1100px) translateX(${dragX}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                opacity: dragX !== 0 ? Math.max(0.45, 1 - Math.abs(dragX) / 260) : 1,
              }}
              className={`relative flex h-full min-h-[450px] touch-pan-y select-none flex-col justify-between overflow-hidden rounded-[2.2rem] border border-white/20 bg-gradient-to-br p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] ${dragX === 0 ? "transition-all duration-300 ease-out" : ""} sm:p-9 ${activeSuite.gradientClass}`}
            >
              {/* Specular Cursor Glare Overlay */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 65%)`,
                }}
                className="pointer-events-none absolute inset-0 z-0"
              />

              {/* Top Tag + Giant Watermark Number */}
              <div className="suite-morph relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  {activeSuite.tag}
                </span>

                <span className="font-mono text-2xl font-black text-white/30">
                  {activeSuite.num}
                </span>
              </div>

              {/* Headline & Description */}
              <div className="suite-morph relative z-10 my-5">
                <h3 className="text-2xl font-black tracking-tight text-white sm:text-4xl sm:leading-[1.12]">
                  {activeSuite.title}
                </h3>
                <p className="mt-1.5 text-sm font-bold text-white/95 sm:text-base">
                  {activeSuite.headline}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {activeSuite.description}
                </p>
              </div>

              {/* Interactive Live Micro-App Widget */}
              <div className="suite-morph relative z-10">
                <LiveModuleCanvas activeIdx={activeIdx} />
              </div>
            </div>
          </div>

          {/* RIGHT BENTO COLUMN (3 Cols): Capabilities Checklist + Discover CTA */}
          <div className="bento-reveal flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl lg:col-span-3">
            <div>
              <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-300">
                Core Capabilities
              </span>

              <ul className="mt-5 space-y-3.5">
                {activeSuite.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-[13px]"
                  >
                    <CheckCircle2
                      style={{ color: activeSuite.accent }}
                      className="mt-0.5 h-4 w-4 shrink-0 transition-colors duration-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Included free with unlimited users</span>
              </div>

              <a
                href="https://vinimay.sharda.co.in/knowledge-base"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-xs font-extrabold text-slate-950 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-sm"
              >
                <OsmoRoll>Discover {activeSuite.dockLabel}</OsmoRoll>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}