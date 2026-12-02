"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileText,
  Building2,
} from "lucide-react";
import { OsmoRoll } from "./OsmoRoll";
import gsap from "gsap";
import GstInvoiceMockupSheet from "@/components/features/GstInvoiceMockupSheet";
import ArcHeading from "@/components/common/ArcHeading";

export interface GSTTabItem {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  ctaText: string;
  ctaHref: string;
}
const GST_TABS_DATA: GSTTabItem[] = [
  {
    id: "custom",
    label: "Custom Invoice",
    badge: "BESPOKE BRANDING",
    title: "Invoices That Match Your Brand",
    description:
      "Add your logo, pick your brand colors, and switch between A4, A5, and thermal layouts with a live preview.",
    bullets: [
      "Upload your logo and set custom accent colors",
      "1-click A4 / A5 switcher with instant preview",
    ],
    ctaText: "Customize Your Template",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
  },
  {
    id: "gst",
    label: "GST & Non-GST Invoices",
    badge: "100% COMPLIANT",
    title: "GST Invoices with Automatic CGST & SGST Split",
    description:
      "Create compliant GST and non-GST invoices in seconds. GSTIN validation, automatic CGST/SGST/IGST split, and HSN/SAC tables are built in.",
    bullets: [
      "Auto CGST (9%) & SGST (9%) split with HSN/SAC breakdown",
      "Dynamic UPI QR code on every invoice for instant payment",
    ],
    ctaText: "Generate GST Invoice",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
  },
  {
    id: "tracking",
    label: "Payment Tracking",
    badge: "AUDIT-READY",
    title: "Live Customer Ledger & Receivables",
    description:
      "See who owes what in real time, with total sales, receipts, discounts, and per-customer status in one dashboard.",
    bullets: [
      "Track net receivables and customer balances on one screen",
      "Status badges (Owes, Advance, Settled) with CSV export",
    ],
    ctaText: "View Customer Ledger",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
  },
];

/* =========================================================================
   MOCKUP 1: CUSTOM INVOICE TEMPLATE BUILDER
   ========================================================================= */
function CustomInvoiceMockup() {
  const [selectedFormat, setSelectedFormat] = useState<"a4" | "a5" | "thermal">(
    "a4",
  );
  const [accentColor, setAccentColor] = useState<"teal" | "indigo" | "purple">(
    "teal",
  );

  const colors = {
    teal: {
      bg: "bg-teal-600",
      text: "text-teal-700",
      border: "border-teal-200",
      light: "bg-teal-50",
    },
    indigo: {
      bg: "bg-indigo-600",
      text: "text-indigo-700",
      border: "border-indigo-200",
      light: "bg-indigo-50",
    },
    purple: {
      bg: "bg-purple-600",
      text: "text-purple-700",
      border: "border-purple-200",
      light: "bg-purple-50",
    },
  };

  const currentTheme = colors[accentColor];

  return (
    <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200/90 shadow-2xl shadow-slate-300/40 p-3.5 sm:p-5 relative z-10 space-y-3.5">
      {/* Studio Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-6 h-6 shrink-0 rounded-lg ${currentTheme.bg} flex items-center justify-center text-white text-xs font-black shadow-xs`}
          >
            P
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-xs text-slate-900 tracking-tight truncate">
              PrimeFit Studio • Template Studio
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Live Branded A4 &amp; Multi-Format Preview
            </div>
          </div>
        </div>

        {/* Accent Color Swatches */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200/80 shrink-0">
          {(["teal", "indigo", "purple"] as const).map((colorKey) => (
            <button
              key={colorKey}
              type="button"
              onClick={() => setAccentColor(colorKey)}
              className={`w-5 h-5 sm:w-4 sm:h-4 rounded-full transition-transform cursor-pointer ${
                colorKey === "teal"
                  ? "bg-teal-600"
                  : colorKey === "indigo"
                    ? "bg-indigo-600"
                    : "bg-purple-600"
              } ${accentColor === colorKey ? "scale-115 sm:scale-125 ring-2 ring-white ring-offset-1" : "opacity-70 hover:opacity-100"}`}
              aria-label={`Select ${colorKey} theme`}
            />
          ))}
        </div>
      </div>

      {/* Format Selector Pills */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-bold">
        <span className="text-slate-500 text-[10px] uppercase tracking-wider">
          Format:
        </span>
        {(["a4", "a5", "thermal"] as const).map((fmt) => (
          <button
            key={fmt}
            type="button"
            onClick={() => setSelectedFormat(fmt)}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer select-none uppercase text-[10px] ${
              selectedFormat === fmt
                ? `${currentTheme.bg} text-white shadow-xs`
                : "bg-slate-100 text-slate-600 hover:text-slate-900"
            }`}
          >
            {fmt === "a4"
              ? "A4 Standard"
              : fmt === "a5"
                ? "A5 Compact"
                : '3" Thermal POS'}
          </button>
        ))}
      </div>

      {/* Simulated Live Invoice Sheet */}
      <div
        className={`p-3 sm:p-4 rounded-xl border ${currentTheme.border} ${currentTheme.light} space-y-3 transition-colors duration-300 font-sans`}
      >
        {/* Invoice Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-slate-200/80 pb-2.5">
          <div className="min-w-0">
            <div
              className={`text-base font-black ${currentTheme.text} tracking-tight`}
            >
              PrimeFit Studio
            </div>
            <div className="text-[10px] text-slate-600">
              Fitness &amp; Wellness Hub, Plot 42, Commercial Zone, Bhopal
            </div>
            <div className="text-[10px] font-mono text-slate-500">
              GSTIN: 23AABCP8921M1Z4
            </div>
          </div>
          <div className="sm:text-right shrink-0">
            <span
              className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${currentTheme.bg} text-white tracking-wider`}
            >
              CUSTOM INVOICE
            </span>
            <div className="text-[10px] font-mono font-bold text-slate-800 mt-1">
              #PF26-100019
            </div>
            <div className="text-[9px] text-slate-500">Date: 25/11/2026</div>
          </div>
        </div>

        {/* Bill To */}
        <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 text-[11px] flex flex-col sm:flex-row sm:justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Billed To
            </span>
            <span className="font-bold text-slate-800">Vikram Malhotra</span>
            <span className="text-[10px] text-slate-500 block">
              +91 98260 44120 • Regular VIP
            </span>
          </div>
          <div className="sm:text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Payment Terms
            </span>
            <span className="font-semibold text-emerald-700">
              Due On Receipt
            </span>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="bg-white rounded-lg border border-slate-200/80 overflow-hidden text-[10px]">
          <div className="grid grid-cols-12 gap-1 bg-slate-100/80 p-1.5 font-bold text-slate-600 border-b border-slate-200">
            <span className="col-span-5">Description</span>
            <span className="col-span-2 text-center">HSN</span>
            <span className="col-span-2 text-center">Qty</span>
            <span className="col-span-3 text-right">Amount</span>
          </div>
          <div className="divide-y divide-slate-100">
            <div className="grid grid-cols-12 gap-1 items-center p-1.5 text-slate-700">
              <span className="col-span-5 font-medium">
                VIP Annual Membership
              </span>
              <span className="col-span-2 text-center font-mono text-slate-500">
                9997
              </span>
              <span className="col-span-2 text-center font-mono">1 Yr</span>
              <span className="col-span-3 text-right font-mono font-bold whitespace-nowrap">
                ₹18,000
              </span>
            </div>
            <div className="grid grid-cols-12 gap-1 items-center p-1.5 text-slate-700">
              <span className="col-span-5 font-medium">
                Personal Training (24 Sessions)
              </span>
              <span className="col-span-2 text-center font-mono text-slate-500">
                9993
              </span>
              <span className="col-span-2 text-center font-mono">1 Pk</span>
              <span className="col-span-3 text-right font-mono font-bold whitespace-nowrap">
                ₹12,000
              </span>
            </div>
          </div>
        </div>

        {/* Totals & Signature */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 pt-1 text-[11px]">
          <div className="text-[10px] text-slate-500">
            <div className="font-semibold text-slate-700">
              Authorized Digital Signatory:
            </div>
            <div className="italic text-slate-600">
              PrimeFit Technologies Pvt Ltd
            </div>
          </div>
          <div className="self-start sm:self-auto sm:text-right bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs font-mono">
            <div className="text-[10px] text-slate-500">Total Payable:</div>
            <div className={`text-sm font-extrabold ${currentTheme.text}`}>
              ₹30,000.00
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   MOCKUP 2: LIVE CUSTOMER LEDGER & RECEIVABLES TRACKING
   ========================================================================= */
function PaymentTrackingMockup() {
  return (
    <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200/90 shadow-2xl shadow-slate-300/40 p-3.5 sm:p-5 relative z-10 space-y-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 shrink-0 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-xs font-black shadow-xs">
            <Building2 className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-xs text-slate-900 tracking-tight truncate">
              Customer Accounts Receivable Ledger
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              Live Running Balances &amp; Debtors Audit
            </div>
          </div>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold shrink-0">
          Updated 2m ago
        </span>
      </div>

      {/* 3 Metric Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
        <div className="p-2 rounded-lg bg-rose-50 border border-rose-200 min-w-0">
          <div className="text-[10px] text-rose-700 font-semibold truncate">
            Net Receivables
          </div>
          <div className="font-mono font-bold text-rose-900 text-xs mt-0.5 truncate">
            ₹17,125.57
          </div>
          <div className="text-[9px] text-rose-600">2 Overdue</div>
        </div>
        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 min-w-0">
          <div className="text-[10px] text-slate-600 font-semibold truncate">
            Total Invoiced
          </div>
          <div className="font-mono font-bold text-slate-900 text-xs mt-0.5 truncate">
            ₹1,84,500
          </div>
          <div className="text-[9px] text-slate-500">This Month</div>
        </div>
        <div className="col-span-2 sm:col-span-1 p-2 rounded-lg bg-emerald-50 border border-emerald-200 min-w-0">
          <div className="text-[10px] text-emerald-700 font-semibold truncate">
            Total Collected
          </div>
          <div className="font-mono font-bold text-emerald-900 text-xs mt-0.5 truncate">
            ₹1,67,374
          </div>
          <div className="text-[9px] text-emerald-600">90.7% Cleared</div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden text-[10px] sm:text-[11px]">
        <div className="grid grid-cols-12 gap-1 bg-slate-100/80 p-1.5 sm:px-2 font-bold text-slate-600 border-b border-slate-200 text-[10px]">
          <span className="col-span-5">Party / Customer</span>
          <span className="col-span-4 text-center">Outstanding</span>
          <span className="col-span-3 text-right">Status</span>
        </div>
        <div className="divide-y divide-slate-100">
          <div className="grid grid-cols-12 gap-1 p-2 items-center text-slate-700">
            <span className="col-span-5 font-semibold text-slate-900 truncate">
              Apex Traders
            </span>
            <span className="col-span-4 text-center font-mono font-bold text-rose-600 whitespace-nowrap">
              ₹1,845.50
            </span>
            <span className="col-span-3 text-right">
              <span className="inline-block whitespace-nowrap px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-100 text-rose-800">
                Owes
              </span>
            </span>
          </div>
          <div className="grid grid-cols-12 gap-1 p-2 items-center text-slate-700">
            <span className="col-span-5 font-semibold text-slate-900 truncate">
              Sharma Traders
            </span>
            <span className="col-span-4 text-center font-mono font-bold text-slate-400 whitespace-nowrap">
              ₹0.00
            </span>
            <span className="col-span-3 text-right">
              <span className="inline-block whitespace-nowrap px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                Settled ✓
              </span>
            </span>
          </div>
          <div className="grid grid-cols-12 gap-1 p-2 items-center text-slate-700">
            <span className="col-span-5 font-semibold text-slate-900 truncate">
              PrimeFit Studio
            </span>
            <span className="col-span-4 text-center font-mono font-bold text-blue-600 whitespace-nowrap">
              -₹2,500.00
            </span>
            <span className="col-span-3 text-right">
              <span className="inline-block whitespace-nowrap px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-100 text-blue-800">
                Advance
              </span>
            </span>
          </div>
          <div className="grid grid-cols-12 gap-1 p-2 items-center text-slate-700">
            <span className="col-span-5 font-semibold text-slate-900 truncate">
              Patel Logistics
            </span>
            <span className="col-span-4 text-center font-mono font-bold text-amber-600 whitespace-nowrap">
              ₹15,280.00
            </span>
            <span className="col-span-3 text-right">
              <span className="inline-block whitespace-nowrap px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800">
                Due in 6d
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1">
        <span className="text-slate-500 text-[10px]">
          1-click automated ledger reconciliation
        </span>
        <button
          type="button"
          className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10px] cursor-pointer"
        >
          Export CSV Ledger
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   MAIN COMPONENT
   ========================================================================= */
export default function GSTComplianceTabsSection() {
  // Default to the 2nd tab: "GST & Non-GST Invoices" (index 1)
  const [activeTabIdx, setActiveTabIdx] = useState(1);
  const activeTab = GST_TABS_DATA[activeTabIdx] || GST_TABS_DATA[1];

  const [gstSubtype, setGstSubtype] = useState<"gst" | "nongst">("gst");

  const contentRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const content = contentRef.current;
    if (!content) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    gsap.fromTo(
      content,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
    );
  }, [activeTabIdx, gstSubtype]);

  const isGstTab = activeTab.id === "gst";
  const displayBadge = isGstTab
    ? gstSubtype === "gst"
      ? "100% COMPLIANT"
      : "CLEAN BILLING"
    : activeTab.badge;

  const displayTitle = isGstTab
    ? gstSubtype === "gst"
      ? "GST Invoices with Automatic CGST & SGST Split"
      : "Non-GST Invoices & Bills of Supply, No Tax Clutter"
    : activeTab.title;

  const displayDescription = isGstTab
    ? gstSubtype === "gst"
      ? "Create compliant GST invoices in seconds. GSTIN validation, automatic CGST/SGST/IGST split, and HSN/SAC tables are built in, so buyers can claim full Input Tax Credit (ITC)."
      : "Ideal for composition dealers, unregistered retailers, and exempt supplies. Issue clean commercial invoices with inventory deduction, ledger tracking, and QR payments intact."
    : activeTab.description;

  const displayBullets = isGstTab
    ? gstSubtype === "gst"
      ? [
          "Auto CGST (9%) & SGST (9%) split with HSN/SAC breakdown",
          "100% ITC eligible for B2B customers",
        ]
      : [
          "Clean Bill of Supply format with no tax calculations",
          "Dynamic UPI QR code & bank details for one-scan payment",
        ]
    : activeTab.bullets;
  // Render the dedicated interactive mockup for the active tab
  // When Non-GST Invoice is selected on the GST tab, show the Custom Invoice Mockup as requested
  const renderMockup = () => {
    switch (activeTab.id) {
      case "custom":
        return <CustomInvoiceMockup />;
      case "gst":
        return gstSubtype === "gst" ? (
          <GstInvoiceMockupSheet />
        ) : (
          <CustomInvoiceMockup />
        );
      case "tracking":
        return <PaymentTrackingMockup />;
      default:
        return <GstInvoiceMockupSheet />;
    }
  };

  return (
    <section className="w-full py-12 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="relative text-center max-w-4xl mx-auto mb-8 sm:mb-12">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] sm:text-xs font-bold tracking-wide uppercase mb-3 sm:mb-4">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>STATUTORY GST AUTOMATION</span>
            </div>
            <div>
              <ArcHeading
                as="h2"
                className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight font-bold"
              >
                Everything you need for effortless GST billing
              </ArcHeading>
            </div>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              From bespoke custom invoice templates and automated CGST/SGST tax
              splits to live customer ledgers.
            </p>
          </div>
        </div>

        {/* Pill Navigation Bar: 3 Tabs (Custom Invoice, GST & Non-GST, Payment Tracking) */}
        <div className="w-full max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3.5">
            {GST_TABS_DATA.map((tab, idx) => {
              const isActive = activeTabIdx === idx;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  className={`group feature-tab-btn inline-flex items-center justify-center overflow-hidden whitespace-nowrap px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none border text-center ${
                    isActive
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/25 scale-[1.02]"
                      : "bg-white text-slate-600 border-slate-200/90 hover:text-slate-900 hover:bg-slate-50/80 shadow-2xs"
                  }`}
                >
                  <OsmoRoll>{tab.label}</OsmoRoll>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display Area: 2 Columns */}
        <div ref={contentRef} className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 sm:px-1 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 min-w-0 space-y-5">
              {/* If on GST & Non-GST Invoices tab, display the Subtype Toggle */}
              {isGstTab && (
                <div className="flex w-full sm:inline-flex sm:w-auto items-center p-1 rounded-xl bg-slate-100 border border-slate-200 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setGstSubtype("gst")}
                    className={`group feature-tab-btn flex-1 sm:flex-initial justify-center px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer select-none overflow-hidden whitespace-nowrap ${
                      gstSubtype === "gst"
                        ? "bg-white text-emerald-700 shadow-xs border border-emerald-200/80"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <OsmoRoll>GST Tax Invoice</OsmoRoll>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGstSubtype("nongst")}
                    className={`group feature-tab-btn flex-1 sm:flex-initial justify-center px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer select-none overflow-hidden whitespace-nowrap ${
                      gstSubtype === "nongst"
                        ? "bg-white text-blue-700 shadow-xs border border-blue-200/80"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <OsmoRoll>Non-GST Invoice</OsmoRoll>
                  </button>
                </div>
              )}

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mb-3">
                  {displayBadge}
                </span>
                <h3 className="text-xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
                  {displayTitle}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {displayDescription}
                </p>
              </div>

              {/* Bullet Points with Checkmarks */}
              <ul className="space-y-2.5 pt-1">
                {displayBullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                    <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Side-by-Side Comparison Box */}
              {isGstTab && (
                <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 pb-1 border-b border-slate-200">
                    <span>Key Differences</span>
                    <span className="text-emerald-600 font-semibold">Live</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-2 text-xs">
                    {/* GST Tax Invoice Card */}
                    <div
                      className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                        gstSubtype === "gst"
                          ? "bg-emerald-50/90 border-emerald-300 shadow-xs ring-1 ring-emerald-200"
                          : "bg-white border-slate-200/80 hover:bg-slate-50 opacity-70"
                      }`}
                      onClick={() => setGstSubtype("gst")}
                    >
                      <div className="font-bold text-slate-900 flex items-center gap-1.5 text-[11px]">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span>GST Tax Invoice</span>
                      </div>
                      <ul className="text-[10px] text-slate-600 mt-1.5 space-y-1 leading-snug">
                        <li>• GSTIN & HSN/SAC table</li>
                        <li>• CGST + SGST split</li>
                        <li>
                          •{" "}
                          <strong className="text-emerald-700">
                            Buyer can claim ITC ✓
                          </strong>
                        </li>
                      </ul>
                    </div>

                    {/* Non-GST Invoice Card */}
                    <div
                      className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                        gstSubtype === "nongst"
                          ? "bg-blue-50/90 border-blue-300 shadow-xs ring-1 ring-blue-200"
                          : "bg-white border-slate-200/80 hover:bg-slate-50 opacity-70"
                      }`}
                      onClick={() => setGstSubtype("nongst")}
                    >
                      <div className="font-bold text-slate-900 flex items-center gap-1.5 text-[11px]">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>Non-GST Invoice</span>
                      </div>
                      <ul className="text-[10px] text-slate-600 mt-1.5 space-y-1 leading-snug">
                        <li>• Flat pricing, no tax calc</li>
                        <li>• Branded multi-format layout</li>
                        <li>
                          •{" "}
                          <strong className="text-blue-700">
                            Composition friendly ✓
                          </strong>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
              {/* Action Button with OsmoRoll */}
              <div className="pt-2">
                <a
                  href={activeTab.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md shadow-emerald-600/20 transition-all active:scale-95 group cursor-pointer"
                >
                  <OsmoRoll>
                    {isGstTab
                      ? gstSubtype === "gst"
                        ? "Generate GST Invoice"
                        : "Generate Custom Bill"
                      : activeTab.ctaText}
                  </OsmoRoll>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right Column: High-Resolution Interactive Mockups */}
            <div className="lg:col-span-6 min-w-0 relative flex items-center justify-center">
              {/* Decorative Subtle Ambient Glow */}
              <div className="hidden sm:block absolute -top-6 -left-6 w-56 h-56 rounded-full bg-emerald-100/50 blur-2xl -z-0 pointer-events-none" />
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-56 h-56 rounded-full bg-purple-100/40 blur-2xl -z-0 pointer-events-none" />

              {/* Render the Mockup corresponding to the active tab */}
              <div className="w-full min-w-0 flex items-center justify-center">
                {renderMockup()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



