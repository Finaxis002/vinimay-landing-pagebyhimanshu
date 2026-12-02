"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeIndianRupee,
  FileCheck2,
  Printer,
  ShieldCheck,
  Building2,
  Share2,
  ChevronDown,
  Sparkles,
  Check,
  X,
  ArrowRight,
  MessageCircle,
  QrCode,
  Lock,
} from "lucide-react";
import ArcHeading from "@/components/common/ArcHeading";

/* ------------------------------------------------------------------ */
/* FAQ Data & Realistic Portrait Paper Sheet Layouts                  */
/* ------------------------------------------------------------------ */

interface FAQItem {
  id: string;
  docCode: string;
  question: string;
  answer: string;
  icon: React.ElementType;
  sheetTitle: string;
  sheetBadge: string;
  sheetAccent: string;
  fanRotation: number;
  fanX: number;
  fanY: number;
}

const FAQS: FAQItem[] = [
  {
    id: "pricing",
    docCode: "SHEET-01",
    question: "Is Vinimay really 100% free? Are there any hidden charges?",
    answer:
      "Yes, Vinimay's core billing, GST invoicing, and inventory management are 100% free forever—no trial limits, no watermarks on PDFs, and no credit card required.",
    icon: BadgeIndianRupee,
    sheetTitle: "₹0 FOREVER PLAN",
    sheetBadge: "PRICING AUDIT",
    sheetAccent: "#10B981",
    fanRotation: -24,
    fanX: -54,
    fanY: 16,
  },
  {
    id: "gst",
    docCode: "SHEET-02",
    question: "Are the invoices 100% GST compliant (GSTR-1, HSN, E-Way)?",
    answer:
      "Absolutely. Every invoice auto-calculates CGST, SGST, and IGST based on state codes, supports HSN/SAC codes, and generates ready-to-file GSTR-1 & 3B summaries.",
    icon: FileCheck2,
    sheetTitle: "GST TAX INVOICE",
    sheetBadge: "CBIC VERIFIED",
    sheetAccent: "#8B77FF",
    fanRotation: -14,
    fanX: -30,
    fanY: 6,
  },
  {
    id: "printer",
    docCode: "SHEET-03",
    question: "Can I print on 3-inch thermal POS printers as well as A4?",
    answer:
      "Yes. Switch effortlessly between A4 professional tax invoices, A5 half-page bills, and 2-inch or 3-inch thermal receipt rolls—plus 1-click WhatsApp PDF sharing.",
    icon: Printer,
    sheetTitle: "THERMAL & A4 PRINT",
    sheetBadge: "PRINT ENGINE",
    sheetAccent: "#3697c4",
    fanRotation: -4,
    fanX: -8,
    fanY: 0,
  },
  {
    id: "security",
    docCode: "SHEET-04",
    question: "Is my business and customer data safe on the cloud?",
    answer:
      "Your data is protected with 256-bit SSL encryption and automated daily cloud backups. Even if you lose your phone or laptop, your entire ledger stays 100% safe.",
    icon: ShieldCheck,
    sheetTitle: "256-BIT CLOUD VAULT",
    sheetBadge: "SECURITY SPEC",
    sheetAccent: "#10B981",
    fanRotation: 6,
    fanX: 14,
    fanY: 3,
  },
  {
    id: "branches",
    docCode: "SHEET-05",
    question: "Can I manage multiple companies or branches from one login?",
    answer:
      "Yes. Add multiple GSTINs, godowns, or retail branches under a single Vinimay account and switch between them instantly with role-based staff permissions.",
    icon: Building2,
    sheetTitle: "MULTI-BRANCH LEDGER",
    sheetBadge: "HQ ANALYTICS",
    sheetAccent: "#F59E0B",
    fanRotation: 14,
    fanX: 28,
    fanY: 4,
  },
  {
    id: "export",
    docCode: "SHEET-06",
    question: "Can I export my data for my CA or share it on WhatsApp?",
    answer:
      "In one click, export clean Excel/CSV ledgers and GSTR reports formatted for your Chartered Accountant, or send payment links and PDF bills on WhatsApp.",
    icon: Share2,
    sheetTitle: "CA & GSTR EXPORT",
    sheetBadge: "AUDIT REPORT",
    sheetAccent: "#8f47cb",
    fanRotation: 21,
    fanX: 44,
    fanY: 8,
  },
];

/* ------------------------------------------------------------------ */
/* Realistic Mini Print & UI Layouts Inside Each Portrait Paper Sheet */
/* ------------------------------------------------------------------ */

function PaperSheetArtwork({ index }: { index: number }) {
  switch (index) {
    case 0:
      // Sheet 1: Editorial 2-Column Comparison Sheet ("PAID APPS vs VINIMAY")
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="border-b border-slate-200 pb-1.5 text-center">
              <div className="text-[11px] font-black tracking-tight text-slate-900">
                PAID APPS{" "}
                <span className="rounded bg-slate-900 px-1 text-[8px] text-white">
                  VS
                </span>{" "}
                VINIMAY
              </div>
              <div className="mt-0.5 bg-slate-900 py-0.5 text-[7px] font-bold uppercase tracking-widest text-white">
                ZERO SUBSCRIPTION • FOREVER FREE
              </div>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {/* Left Column: Old Paid Software */}
              <div className="rounded border border-rose-200 bg-rose-50/60 p-1.5">
                <div className="mb-1 flex items-center gap-1 rounded bg-rose-600 px-1.5 py-0.5 text-[7px] font-extrabold text-white">
                  <X className="size-2.5" />
                  <span>PAID APPS</span>
                </div>
                <div className="space-y-1 text-[7.5px] leading-tight text-slate-600">
                  <p>• ₹4,999/yr renewal</p>
                  <p>• Locked PDF export</p>
                  <p>• Extra user fees</p>
                  <p>• Watermarked bills</p>
                </div>
                <div className="mt-2 space-y-1 opacity-50">
                  <div className="h-1 w-full rounded bg-rose-300" />
                  <div className="h-1 w-3/4 rounded bg-rose-300" />
                </div>
              </div>

              {/* Right Column: Vinimay Free */}
              <div className="rounded border border-emerald-300 bg-emerald-50/70 p-1.5">
                <div className="mb-1 flex items-center gap-1 rounded bg-emerald-700 px-1.5 py-0.5 text-[7px] font-extrabold text-white">
                  <Check className="size-2.5" />
                  <span>VINIMAY ₹0</span>
                </div>
                <div className="space-y-1 text-[7.5px] font-semibold leading-tight text-slate-800">
                  <p>✓ ₹0 / mo forever</p>
                  <p>✓ Clean GST PDFs</p>
                  <p>✓ Unlimited bills</p>
                  <p>✓ Zero watermarks</p>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="h-1 w-full rounded bg-emerald-400" />
                  <div className="h-1 w-4/5 rounded bg-emerald-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-1.5">
            <span className="font-mono text-[8px] font-black text-emerald-700">
              VERIFIED ₹0 PLAN
            </span>
            <span className="flex size-4 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check className="size-2.5" />
            </span>
          </div>
        </div>
      );

    case 1:
      // Sheet 2: Authentic Indian GST Tax Invoice Document
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-start justify-between border-b-2 border-slate-900 pb-1.5">
              <div>
                <div className="text-[10px] font-black tracking-tight text-slate-900">
                  TAX INVOICE
                </div>
                <div className="font-mono text-[7px] text-slate-500">
                  INV-2026-0842 • B2B
                </div>
              </div>
              <span className="rounded bg-[#8B77FF] px-1.5 py-0.5 font-mono text-[7px] font-bold text-white">
                GSTIN OK
              </span>
            </div>

            {/* Bill To Box */}
            <div className="mt-1.5 rounded bg-slate-100 px-2 py-1 text-[7.5px]">
              <div className="font-bold text-slate-800">SHARMA TRADERS</div>
              <div className="font-mono text-[6.8px] text-slate-500">
                GSTIN: 23AABCS1429B1Z5 • MP (23)
              </div>
            </div>

            {/* Mini Line Items Table */}
            <div className="mt-2 border border-slate-200 text-[7px]">
              <div className="grid grid-cols-12 bg-slate-800 px-1.5 py-0.5 font-bold text-white">
                <span className="col-span-6">ITEM / HSN</span>
                <span className="col-span-2 text-right">GST</span>
                <span className="col-span-4 text-right">AMT</span>
              </div>
              <div className="divide-y divide-slate-200">
                <div className="grid grid-cols-12 px-1.5 py-1 text-slate-700">
                  <span className="col-span-6 truncate font-medium">
                    LED Monitor (8528)
                  </span>
                  <span className="col-span-2 text-right">18%</span>
                  <span className="col-span-4 text-right font-mono font-bold">
                    ₹19,000
                  </span>
                </div>
                <div className="grid grid-cols-12 px-1.5 py-1 text-slate-700">
                  <span className="col-span-6 truncate font-medium">
                    Keyboard (8471)
                  </span>
                  <span className="col-span-2 text-right">18%</span>
                  <span className="col-span-4 text-right font-mono font-bold">
                    ₹3,600
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tax Split Footer */}
          <div className="border-t border-slate-200 pt-1.5">
            <div className="flex justify-between font-mono text-[7.5px] text-slate-600">
              <span>CGST (9%) + SGST (9%)</span>
              <span>₹4,068.00</span>
            </div>
            <div className="mt-0.5 flex items-center justify-between rounded bg-purple-50 px-1.5 py-1">
              <span className="text-[8px] font-black text-slate-900">
                GRAND TOTAL
              </span>
              <span className="font-mono text-[9px] font-black text-[#6D28D9]">
                ₹26,668.00
              </span>
            </div>
          </div>
        </div>
      );

    case 2:
      // Sheet 3: Dual Print Spec Sheet (A4 + 3-Inch Thermal POS Receipt)
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
              <span className="text-[9.5px] font-black text-slate-900">
                MULTI-PRINT ENGINE
              </span>
              <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[7px] font-extrabold text-sky-800">
                A4 / 80MM
              </span>
            </div>

            {/* Visual Preview of A4 Sheet + Thermal Roll Side-by-Side */}
            <div className="mt-2.5 grid grid-cols-12 items-end gap-2">
              {/* Mini A4 Page */}
              <div className="col-span-7 rounded border border-slate-300 bg-white p-1.5 shadow-xs">
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="text-[7px] font-black text-slate-800">
                    A4 INVOICE
                  </span>
                  <span className="h-1.5 w-4 rounded bg-sky-500" />
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="h-1 w-full rounded bg-slate-200" />
                  <div className="h-1 w-5/6 rounded bg-slate-200" />
                  <div className="h-1 w-full rounded bg-slate-200" />
                  <div className="h-1 w-2/3 rounded bg-slate-200" />
                </div>
                <div className="mt-2 flex justify-between border-t border-slate-200 pt-1 font-mono text-[6.5px] font-bold text-slate-700">
                  <span>PDF</span>
                  <span>210×297mm</span>
                </div>
              </div>

              {/* Mini 3-Inch Thermal POS Slip */}
              <div className="col-span-5 rounded-t border border-dashed border-slate-400 bg-slate-50 p-1.5 text-center font-mono">
                <div className="text-[6.5px] font-black text-slate-900">
                  POS SLIP
                </div>
                <div className="my-1 border-y border-dashed border-slate-300 py-1 text-[6px] text-slate-600">
                  <div>ITEM 1 240</div>
                  <div>ITEM 2 180</div>
                </div>
                <div className="text-[7px] font-black text-slate-900">₹420</div>
                <div className="mt-1 text-[5.5px] text-slate-500">
                  3-INCH ROLL
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded bg-sky-50 px-2 py-1 text-[7.5px] font-extrabold text-sky-900">
            <span>✓ Bluetooth, USB & WhatsApp</span>
            <QrCode className="size-3 text-sky-600" />
          </div>
        </div>
      );

    case 3:
      // Sheet 4: Cloud Security & Encryption Audit Certificate
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="rounded-lg bg-gradient-to-br from-emerald-900 to-teal-950 p-2.5 text-white">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7px] font-bold uppercase tracking-wider text-emerald-300">
                  SECURITY AUDIT
                </span>
                <Lock className="size-3 text-emerald-300" />
              </div>
              <div className="mt-1.5 text-sm font-black tracking-tight">
                AES-256 SSL
              </div>
              <div className="text-[7.5px] text-emerald-100/80">
                Automated Daily Cloud Backup
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5 text-[7.5px]">
              <div className="flex items-center justify-between rounded border border-slate-200 px-2 py-1">
                <span className="font-semibold text-slate-600">
                  Transport Layer
                </span>
                <span className="font-mono font-bold text-emerald-700">
                  TLS 1.3
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-slate-200 px-2 py-1">
                <span className="font-semibold text-slate-600">
                  Backup Cadence
                </span>
                <span className="font-mono font-bold text-slate-900">
                  Every 24h
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-slate-200 px-2 py-1">
                <span className="font-semibold text-slate-600">
                  Device Loss
                </span>
                <span className="font-mono font-bold text-emerald-700">
                  100% Safe
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-1 text-center font-mono text-[7px] font-bold text-slate-500">
            ISO-GRADE CLOUD INFRASTRUCTURE
          </div>
        </div>
      );

    case 4:
      // Sheet 5: Multi-Branch Dashboard Sheet
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
              <div>
                <div className="text-[9.5px] font-black text-slate-900">
                  BRANCH OVERVIEW
                </div>
                <div className="text-[7px] text-slate-500">3 Active GSTINs</div>
              </div>
              <span className="font-mono text-[9px] font-black text-indigo-600">
                ₹14.8L
              </span>
            </div>

            {/* Clean Vertical Bar Chart Visual */}
            <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-2">
              <div className="flex h-16 items-end justify-between gap-1.5 px-1">
                <div className="h-[45%] w-full rounded-t bg-indigo-300" />
                <div className="h-[68%] w-full rounded-t bg-indigo-400" />
                <div className="h-[55%] w-full rounded-t bg-indigo-500" />
                <div className="h-[88%] w-full rounded-t bg-[#8B77FF]" />
                <div className="h-[100%] w-full rounded-t bg-sky-500" />
                <div className="h-[74%] w-full rounded-t bg-indigo-400" />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[6.5px] font-bold text-slate-400">
                <span>HQ</span>
                <span>BR-2</span>
                <span>BR-3</span>
                <span>GDN</span>
                <span>POS</span>
                <span>WEB</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[7px]">
            <div className="rounded bg-amber-50 px-1.5 py-1 font-bold text-amber-900">
              1 Login • Multi-Store
            </div>
            <div className="rounded bg-slate-100 px-1.5 py-1 text-right font-mono font-bold text-slate-800">
              RBAC Roles ✓
            </div>
          </div>
        </div>
      );

    default:
      // Sheet 6: CA-Ready GSTR & Ledger Export Sheet
      return (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
              <span className="text-[9.5px] font-black text-slate-900">
                CA AUDIT LEDGER
              </span>
              <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[7px] font-extrabold text-emerald-800">
                .XLSX / .CSV
              </span>
            </div>

            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between rounded bg-purple-50 px-2 py-1.5 text-[7.5px]">
                <span className="font-bold text-purple-950">GSTR-1 Sales</span>
                <span className="font-mono font-extrabold text-purple-700">
                  142 Bills ✓
                </span>
              </div>
              <div className="flex items-center justify-between rounded bg-sky-50 px-2 py-1.5 text-[7.5px]">
                <span className="font-bold text-sky-950">GSTR-3B Summary</span>
                <span className="font-mono font-extrabold text-sky-700">
                  Reconciled ✓
                </span>
              </div>
              <div className="flex items-center justify-between rounded bg-emerald-50 px-2 py-1.5 text-[7.5px]">
                <span className="font-bold text-emerald-950">
                  Party Khata PDF
                </span>
                <span className="font-mono font-extrabold text-emerald-700">
                  WhatsApp Ready
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-1.5 font-mono text-[7.5px] font-extrabold text-slate-700">
            <span>TALLY & BUSY READY</span>
            <span className="text-emerald-600">1-CLICK</span>
          </div>
        </div>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Exact 3D Molded Acrylic Folder Silhouette (380 x 315)              */
/* ------------------------------------------------------------------ */

const FOLDER_PATH =
  "M 0 34 A 34 34 0 0 1 34 0 L 154 0 C 174 0, 182 8, 190 26 C 198 44, 206 52, 226 52 L 346 52 A 34 34 0 0 1 380 86 L 380 281 A 34 34 0 0 1 346 315 L 34 315 A 34 34 0 0 1 0 281 Z";

export default function Faq() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const activeFAQ = FAQS[activeIdx];

  const handleNextFolderSheet = () => {
    setActiveIdx((prev) => (prev + 1) % FAQS.length);
  };

  return (
    <section
      id="faq"
      className="relative flex w-full flex-col justify-center overflow-hidden border-t border-slate-100 bg-[#F8F9FC] px-4 py-10 text-slate-900 select-none sm:px-6 lg:h-dvh lg:min-h-[690px] lg:max-h-[860px] lg:px-8 lg:py-8 xl:px-12"
    >
      {/* Global SVG Filters & 3D Molded Acrylic Folder Gradients */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          {/* Normalized Clip Path matching 380 x 315 aspect ratio */}
          <clipPath id="folder-glass-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.108 A 0.089 0.108 0 0 1 0.089 0 L 0.405 0 C 0.458 0, 0.479 0.025, 0.500 0.082 C 0.521 0.140, 0.542 0.165, 0.595 0.165 L 0.911 0.165 A 0.089 0.108 0 0 1 1 0.273 L 1 0.892 A 0.089 0.108 0 0 1 0.911 1 L 0.089 1 A 0.089 0.108 0 0 1 0 0.892 Z" />
          </clipPath>

          {/* 3D Inner Bevel & Specular Thickness Filter */}
          <filter
            id="acrylic-3d-bevel"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            {/* Soft bottom inner shadow for molded depth */}
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="5"
              result="blurShadow"
            />
            <feOffset
              in="blurShadow"
              dx="0"
              dy="-4"
              result="offsetBottomShadow"
            />
            <feComposite
              in="offsetBottomShadow"
              in2="SourceAlpha"
              operator="arithmetic"
              k2="-1"
              k3="1"
              result="innerShadow"
            />
            <feFlood floodColor="#2E1065" floodOpacity="0.65" />
            <feComposite
              in2="innerShadow"
              operator="in"
              result="coloredInnerShadow"
            />

            {/* Crisp top-left white specular rim highlight */}
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="3.5"
              result="blurHighlight"
            />
            <feOffset
              in="blurHighlight"
              dx="2"
              dy="3"
              result="offsetHighlight"
            />
            <feComposite
              in="offsetHighlight"
              in2="SourceAlpha"
              operator="arithmetic"
              k2="-1"
              k3="1"
              result="innerHighlight"
            />
            <feFlood floodColor="#FFFFFF" floodOpacity="0.85" />
            <feComposite
              in2="innerHighlight"
              operator="in"
              result="coloredHighlight"
            />

            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="coloredInnerShadow" />
              <feMergeNode in="coloredHighlight" />
            </feMerge>
          </filter>

          {/* Soft Glow for Inner Specular Tube Lines */}
          <filter id="rim-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Translucent Frosted Violet Acrylic Body */}
          <linearGradient
            id="purpleGlassFill"
            x1="0%"
            y1="0%"
            x2="85%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.62" />
            <stop offset="28%" stopColor="#A78BFA" stopOpacity="0.58" />
            <stop offset="65%" stopColor="#7C3AED" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.90" />
          </linearGradient>

          {/* Diagonal Specular Glass Reflection */}
          <linearGradient
            id="specularSheen"
            x1="0%"
            y1="0%"
            x2="75%"
            y2="85%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.22" />
          </linearGradient>

          {/* Outer Glass Edge Rim Gradient */}
          <linearGradient
            id="purpleRimGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="30%" stopColor="#E9D5FF" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#9333EA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E879F9" stopOpacity="0.95" />
          </linearGradient>

          {/* Inner Secondary Refraction Tube */}
          <linearGradient
            id="innerTubeGradient"
            x1="15%"
            y1="0%"
            x2="85%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#C4B5FD" stopOpacity="0.45" />
            <stop offset="85%" stopColor="#7E22CE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F5D0FE" stopOpacity="0.85" />
          </linearGradient>

          {/* Back Folder Plate Gradient */}
          <linearGradient
            id="backplateGradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="50%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft Ambient Glows */}
      <div className="pointer-events-none absolute top-1/4 -left-24 h-[440px] w-[440px] rounded-full bg-[#8B77FF]/[0.09] blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-10 h-[380px] w-[380px] rounded-full bg-[#3697c4]/[0.07] blur-[120px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-5 lg:h-full lg:justify-center lg:gap-6">
        {/* ── Compact Single-Row Editorial Header ── */}
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200/80 pb-4 lg:flex-row lg:items-end lg:pb-4">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-100/80 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-purple-700">
              <span className="size-1.5 rounded-full bg-[#8B77FF]" />
              <span>Help Center</span>
            </div>

            <ArcHeading
              as="h2"
              className="select-none text-2xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-3xl lg:text-[2.45rem]"
            >
              Frequently Asked Questions
            </ArcHeading>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm lg:text-right">
            Clear answers about pricing, GST compliance, data security, and how
            Vinimay works for your business.
          </p>
        </div>

        {/* ── Single-Frame 2-Column Interactive Layout ── */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* ═══════════════════════════════════════════════════════════════════
              LEFT COLUMN (5 Cols): 3D Molded Acrylic Folder + Upright Paper Sheets
             ═══════════════════════════════════════════════════════════════════ */}
          <div className="hidden lg:flex lg:flex-col lg:items-center lg:col-span-5">
            <div
              onClick={handleNextFolderSheet}
              className="group relative h-[465px] w-full max-w-[390px] cursor-pointer select-none sm:h-[490px] sm:max-w-[410px]"
              title="Click folder to pull next paper sheet"
            >
              {/* 1. Back Folder Plate */}
              <div className="absolute inset-x-3 bottom-2 h-[295px] sm:inset-x-4 sm:h-[315px] drop-shadow-[0_24px_38px_rgba(76,29,149,0.26)]">
                <svg
                  viewBox="0 0 380 315"
                  className="h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <path
                    d={FOLDER_PATH}
                    fill="url(#backplateGradient)"
                    stroke="#C4B5FD"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* 2. Fanned Upright Portrait Paper Sheets */}
              <div className="pointer-events-auto absolute inset-x-0 top-2 bottom-10 flex items-end justify-center">
                {FAQS.map((faq, index) => {
                  const isActive = index === activeIdx;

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
                        <PaperSheetArtwork index={index} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* 3. Front 3D Molded Translucent Acrylic Folder Pocket */}
              <div className="pointer-events-none absolute inset-x-3 bottom-2 z-30 h-[295px] sm:inset-x-4 sm:h-[315px] drop-shadow-[0_24px_40px_rgba(88,28,135,0.35)]">
                {/* Heavy Frosted Acrylic Blur */}
                <div
                  className="pointer-events-none absolute inset-0 bg-purple-400/10 backdrop-blur-[13px]"
                  style={{
                    clipPath: "url(#folder-glass-clip)",
                    WebkitClipPath: "url(#folder-glass-clip)",
                  }}
                />

                {/* Multi-Layered 3D Acrylic Rim, Refraction Tube & Specular Highlights */}
                <svg
                  viewBox="0 0 380 315"
                  className="relative z-10 h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Base Translucent Frosted Acrylic Wall with 3D Inner Bevel */}
                  <path
                    d={FOLDER_PATH}
                    fill="url(#purpleGlassFill)"
                    filter="url(#acrylic-3d-bevel)"
                  />

                  {/* Diagonal Glass Sheen */}
                  <path d={FOLDER_PATH} fill="url(#specularSheen)" />

                  {/* Outer Crisp Glass Border */}
                  <path
                    d={FOLDER_PATH}
                    fill="none"
                    stroke="url(#purpleRimGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Thick Molded Acrylic Rim Wall (Inset 5px) */}
                  <path
                    d="M 5 35 A 29 29 0 0 1 34 5 L 153 5 C 171 5, 178 12, 186 29 C 194 47, 203 57, 225 57 L 346 57 A 29 29 0 0 1 375 86 L 375 280 A 29 29 0 0 1 346 310 L 34 310 A 29 29 0 0 1 5 280 Z"
                    fill="none"
                    stroke="url(#innerTubeGradient)"
                    strokeWidth="2.4"
                    filter="url(#rim-glow)"
                  />

                  {/* Secondary Inner Refraction Highlight (Inset 10px) */}
                  <path
                    d="M 10 37 A 24 24 0 0 1 34 10 L 151 10 C 168 10, 174 16, 182 33 C 190 50, 200 62, 224 62 L 346 62 A 24 24 0 0 1 370 86 L 370 278 A 24 24 0 0 1 346 304 L 34 304 A 24 24 0 0 1 10 278 Z"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.1"
                    strokeOpacity="0.45"
                  />

                  {/* Molded Bottom Foot Crease Line */}
                  <path
                    d="M 14 294 L 366 294"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeOpacity="0.55"
                    strokeLinecap="round"
                    filter="url(#rim-glow)"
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
                      0{activeIdx + 1} / 06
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

          {/* ═══════════════════════════════════════════════════════════════════
              RIGHT COLUMN (7 Cols): Compact Single-Frame FAQ Accordion
             ═══════════════════════════════════════════════════════════════════ */}
          <div className="flex w-full flex-col justify-center space-y-2 lg:col-span-7">
            {FAQS.map((faq, index) => {
              const isOpen = index === activeIdx;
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
                    <div className="flex flex-1 items-center gap-2.5 sm:gap-3">
                      <div
                        className={`flex size-7 sm:size-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isOpen
                            ? "border-[#8B77FF] bg-[#8B77FF] text-white"
                            : "border-slate-200 bg-slate-50 text-slate-500 group-hover:border-purple-200 group-hover:text-[#8B77FF]"
                        }`}
                      >
                        <IconComponent className="size-3.5 sm:size-4" />
                      </div>

                      <h3
                        className={`text-xs sm:text-sm leading-snug ${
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
                <span>Still have a question about Vinimay?</span>
              </div>

              <a
                href="https://wa.me/919999999999?text=Hi%2C%20I%20have%20a%20question%20about%20Vinimay%20cloud%20billing"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#8B77FF] transition-colors hover:text-[#6D28D9]"
              >
                <span>Chat with our team on WhatsApp</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}