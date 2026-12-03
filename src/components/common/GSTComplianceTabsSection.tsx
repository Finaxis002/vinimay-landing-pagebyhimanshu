"use client";
import { getAppUrl } from "@/lib/app-url";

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
import { gsap, scheduleScrollTriggerRefresh } from "@/lib/gsap";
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
    ctaHref: getAppUrl("/client-signup"),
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
    ctaHref: getAppUrl("/client-signup"),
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
    ctaHref: getAppUrl("/client-signup"),
  },
];



/* =========================================================================
   MOCKUP 2: REALISTIC NON-GST INVOICE / BILL OF SUPPLY
   ========================================================================= */
const NON_GST_INVOICE_ITEMS = [
  {
    sr: 1,
    name: 'LED Monitor 24" (Full HD IPS)',
    subtitle: "24-inch IPS Panel · 1 Yr Warranty",
    hsn: "847160",
    qty: "2 Pcs",
    rate: "9,500.00",
    amount: "19,000.00",
    total: "19,000.00",
  },
  {
    sr: 2,
    name: "Wireless Keyboard & Mouse Combo",
    subtitle: "2.4GHz USB Receiver · Black",
    hsn: "847160",
    qty: "3 Pcs",
    rate: "1,200.00",
    amount: "3,600.00",
    total: "3,600.00",
  },
  {
    sr: 3,
    name: "On-Site System Installation & Setup",
    subtitle: "Hardware & Network Configuration",
    hsn: "998719",
    qty: "1 Service",
    rate: "2,500.00",
    amount: "2,500.00",
    total: "2,500.00",
  },
];

function NonGstInvoiceMockup() {
  return (
    <div className="relative w-full rounded-2xl border border-zinc-100 bg-[#0A0B10]/98 backdrop-blur-2xl overflow-hidden flex flex-col shadow-2xl shadow-slate-300/40 z-10">
      {/* Window Chrome */}
      <div className="h-8 border-b border-white/[0.10] px-3.5 flex items-center justify-between bg-[#0F111A] shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="size-2 rounded-full bg-rose-500/90" />
          <div className="size-2 rounded-full bg-amber-500/90" />
          <div className="size-2 rounded-full bg-emerald-500/90" />
          <span className="ml-2 font-mono text-[11px] font-bold text-zinc-300">
            NON-GST / BOS-2041
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 border border-teal-400/60 text-teal-200 flex items-center gap-1">
          <FileText className="size-3 text-teal-300" />
          <span>Bill of Supply</span>
        </span>
      </div>

      {/* Realistic A4 Paper Invoice Sheet */}
      <div className="relative flex-1 p-3 sm:p-4 bg-white text-zinc-900 text-[10px] leading-tight select-text">
        {/* Top Seller Header */}
        <div className="flex items-start justify-between gap-3 pb-2.5">
          <div className="min-w-0">
            <h4 className="text-base sm:text-lg font-extrabold text-[#0D9488] tracking-tight">
              Vinimay Technologies Pvt. Ltd.
            </h4>
            <p className="text-[10px] text-zinc-600 mt-0.5">
              MP Nagar Zone-II, Bhopal, Madhya Pradesh, India
            </p>
            <p className="text-[10px] text-zinc-800 mt-0.5 font-medium">
              <span className="font-bold text-zinc-950">Phone No:</span> +91 87451 23210
            </p>
          </div>

          {/* Compact Scan-to-Pay UPI QR */}
          <div className="shrink-0 flex flex-col items-center p-1 rounded border border-zinc-200 bg-white">
            <svg
              viewBox="0 0 29 29"
              className="w-10 h-10 text-zinc-900"
              aria-label="UPI payment QR code"
              role="img"
            >
              <rect width="29" height="29" fill="#ffffff" />
              <path
                fill="currentColor"
                d="M2 2h7v7H2V2zm1 1v5h5V3H3zm1 1h3v3H4V4zm16-2h7v7h-7V2zm1 1v5h5V3h-5zm1 1h3v3h-3V4zM2 20h7v7H2v-7zm1 1v5h5v-5H3zm1 1h3v3H4v-3zm7-19h2v2h-2V3zm3 0h2v1h-2V3zm2 2h1v3h-1V5zm-5 2h3v1h-3V7zm2 2h2v2h-2V9zM3 11h2v2H3v-2zm3 0h3v1H6v-1zm4 1h2v3h-2v-3zm4-1h2v2h-2v-2zm3 1h3v1h-3v-1zm4-1h2v2h-2v-2zm3 1h3v2h-3v-2zM2 15h4v1H2v-1zm5 0h2v3H7v-3zm4 1h3v1h-3v-1zm4-1h2v3h-2v-3zm3 2h2v2h-2v-2zm4-1h4v1h-4v-1zm-7 4h2v2h-2v-2zm-4 1h3v2h-3v-2zm8 1h3v3h-3v-3zm4-1h3v2h-3v-2zm-7 4h3v2h-3v-2zm5 1h4v2h-4v-2zm-10 0h3v2h-3v-2z"
              />
            </svg>
            <span className="text-[7px] font-bold tracking-wider text-zinc-600 uppercase mt-0.5">
              Scan UPI
            </span>
          </div>
        </div>

        {/* Teal-Bordered Invoice Box */}
        <div className="border border-[#0D9488]/75 rounded-[3px] overflow-hidden bg-white">
          {/* 3-Part Header Bar */}
          <div className="bg-[#F0FDFA] border-b border-[#0D9488]/60 px-2.5 py-1 flex items-center justify-between gap-2">
            <span className="text-[9px] font-bold text-zinc-800 tracking-wide">
              NON-GST BILL
            </span>
            <span className="text-xs font-black tracking-wider text-[#0D9488]">
              INVOICE
            </span>
            <span className="text-[8.5px] font-semibold uppercase tracking-wider text-zinc-700">
              ORIGINAL FOR RECIPIENT
            </span>
          </div>

          {/* 2-Column Buyer & Invoice Details */}
          <div className="grid grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#0D9488]/45 border-b border-[#0D9488]/60">
            <div className="col-span-12 sm:col-span-6 p-2 space-y-1">
              <div className="pb-1 border-b border-[#0D9488]/25">
                <span className="text-[9px] font-bold text-[#0D9488] tracking-wide">
                  CUSTOMER DETAILS | BILLED TO:
                </span>
              </div>
              <div className="grid grid-cols-12 gap-y-0.5 text-[9.5px]">
                <span className="col-span-5 text-zinc-600">Customer Name</span>
                <span className="col-span-7 font-bold text-zinc-950 truncate">
                  : Sharma Traders
                </span>
                <span className="col-span-5 text-zinc-600">Phone Number</span>
                <span className="col-span-7 font-mono text-zinc-900">
                  : +91 98260 11223
                </span>
                <span className="col-span-5 text-zinc-600">Email</span>
                <span className="col-span-7 text-zinc-900 truncate">
                  : billing@sharmatraders.in
                </span>
                <span className="col-span-5 text-zinc-600">Address</span>
                <span className="col-span-7 text-zinc-900 truncate">
                  : MP Nagar, Bhopal
                </span>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 p-2 space-y-1 bg-[#FAFFFE]">
              <div className="pb-1 border-b border-[#0D9488]/25">
                <span className="text-[9px] font-bold text-[#0D9488] tracking-wide">
                  INVOICE &amp; PAYMENT DETAILS:
                </span>
              </div>
              <div className="grid grid-cols-12 gap-y-0.5 text-[9.5px]">
                <span className="col-span-5 text-zinc-600">Invoice No</span>
                <span className="col-span-7 font-mono font-bold text-zinc-950">
                  : BOS-2041
                </span>
                <span className="col-span-5 text-zinc-600">Invoice Date</span>
                <span className="col-span-7 font-mono text-zinc-900">
                  : 19/11/2026
                </span>
                <span className="col-span-5 text-zinc-600">Payment Mode</span>
                <span className="col-span-7 font-semibold text-zinc-900">
                  : UPI / Bank Transfer
                </span>
                <span className="col-span-5 text-zinc-600">Due Date</span>
                <span className="col-span-7 font-mono text-zinc-900">
                  : 03/12/2026
                </span>
              </div>
            </div>
          </div>

          {/* Line Items Table (No GST column) */}
          <div className="overflow-x-auto border-b border-[#0D9488]/60">
            <table className="w-full min-w-[460px] text-left text-[9px] border-collapse">
              <thead className="bg-[#F0FDFA] border-b border-[#0D9488]/50 text-[#0F766E] font-bold">
                <tr>
                  <th className="py-1 px-1.5 text-center w-9 border-r border-[#0D9488]/35">
                    Sr. No.
                  </th>
                  <th className="py-1 px-2 border-r border-[#0D9488]/35">
                    Name of Product / Service
                  </th>
                  <th className="py-1 px-1.5 text-center border-r border-[#0D9488]/35">
                    HSN/SAC
                  </th>
                  <th className="py-1 px-1.5 text-center border-r border-[#0D9488]/35">
                    Qty
                  </th>
                  <th className="py-1 px-2 text-right border-r border-[#0D9488]/35">
                    Rate (Rs.)
                  </th>
                  <th className="py-1 px-2 text-right border-r border-[#0D9488]/35">
                    Amount (Rs.)
                  </th>
                  <th className="py-1 px-2 text-right">Total (Rs.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D9488]/25 text-[9.5px] text-zinc-800">
                {NON_GST_INVOICE_ITEMS.map((item) => (
                  <tr key={item.sr} className="hover:bg-teal-50/30">
                    <td className="py-1.5 px-1.5 text-center font-mono text-zinc-600 border-r border-[#0D9488]/25 align-top">
                      {item.sr}
                    </td>
                    <td className="py-1.5 px-2 border-r border-[#0D9488]/25">
                      <div className="font-bold text-zinc-950">{item.name}</div>
                      <div className="text-[8px] text-[#0D9488] font-medium">
                        {item.subtitle}
                      </div>
                    </td>
                    <td className="py-1.5 px-1.5 text-center font-mono text-zinc-600 border-r border-[#0D9488]/25">
                      {item.hsn}
                    </td>
                    <td className="py-1.5 px-1.5 text-center font-semibold text-zinc-900 border-r border-[#0D9488]/25 whitespace-nowrap">
                      {item.qty}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono text-zinc-800 border-r border-[#0D9488]/25">
                      {item.rate}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono text-zinc-800 border-r border-[#0D9488]/25">
                      {item.amount}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono font-bold text-zinc-950">
                      {item.total}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#F0FDFA]/75 font-bold text-zinc-950 border-t border-[#0D9488]/50">
                  <td
                    colSpan={3}
                    className="py-1 px-2 text-right text-[#0F766E] border-r border-[#0D9488]/35"
                  >
                    Total
                  </td>
                  <td className="py-1 px-1.5 text-center font-mono border-r border-[#0D9488]/35">
                    6 Units
                  </td>
                  <td className="py-1 px-2 border-r border-[#0D9488]/35" />
                  <td className="py-1 px-2 text-right font-mono border-r border-[#0D9488]/35">
                    25,100.00
                  </td>
                  <td className="py-1 px-2 text-right font-mono font-black text-zinc-950">
                    25,100.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Total In Words */}
          <div className="border-b border-[#0D9488]/60 px-2.5 py-1 flex flex-wrap items-center justify-between gap-1 text-[9px] bg-white">
            <div>
              <span className="font-bold text-zinc-900">Total In Words : </span>
              <span className="text-zinc-800 font-medium">
                Twenty Five Thousand One Hundred Rupees Only
              </span>
            </div>
            <span className="text-[8.5px] text-zinc-500 font-mono">E. &amp; O.E.</span>
          </div>

          {/* Bank Details & Total Summary */}
          <div className="grid grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#0D9488]/45 border-b border-[#0D9488]/60">
            <div className="col-span-12 sm:col-span-7 p-2 flex items-center">
              <div className="w-full rounded border border-zinc-200 bg-zinc-50/90 p-2 space-y-0.5 text-[9px]">
                <div className="font-bold text-[#0D9488] tracking-wide">
                  BANK DETAILS
                </div>
                <div className="text-zinc-700 font-medium">
                  HDFC BANK LTD · A/c:{" "}
                  <span className="font-mono font-bold text-zinc-900">
                    50200084729104
                  </span>
                </div>
                <div className="text-zinc-600 font-mono text-[8.5px]">
                  IFSC: HDFC0000123 · UPI: vinimay.biz@hdfcbank
                </div>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-5 p-2.5 flex flex-col justify-center space-y-1 bg-[#FAFFFE]">
              <div className="flex items-center justify-between text-[9.5px] text-zinc-700">
                <span>Sub Total</span>
                <span className="font-mono font-semibold text-zinc-900">
                  Rs. 25,100.00
                </span>
              </div>
              <div className="flex items-center justify-between text-[9px] text-zinc-500">
                <span>Tax (Non-GST)</span>
                <span className="font-mono">Rs. 0.00</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[#0D9488]/25">
                <span className="text-[11px] font-bold text-[#0D9488]">
                  Total Amount
                </span>
                <span className="font-mono text-xs sm:text-sm font-black text-[#0D9488]">
                  Rs. 25,100.00
                </span>
              </div>
            </div>
          </div>

          {/* Terms & Conditions + Authorised Signatory */}
          <div className="p-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 bg-white">
            <div className="text-[8.5px] text-zinc-600 space-y-0.5 leading-snug">
              <div className="font-bold text-zinc-900">Terms and Conditions:</div>
              <div>
                1. This invoice is valid for payment within 7 days from the date of issue.
              </div>
              <div>
                2. Thank you for your business! We appreciate your trust.
              </div>
              <div className="text-zinc-700 font-medium pt-0.5">
                Have a good day!
              </div>
            </div>

            <div className="sm:text-right shrink-0">
              <div className="text-[9px] font-bold text-zinc-900">
                For Vinimay Technologies Pvt. Ltd.
              </div>
              <div className="w-28 sm:ml-auto border-b border-zinc-400 mt-5 mb-1" />
              <div className="text-[8.5px] text-zinc-500">
                Authorized Signatory
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   MOCKUP 3: LIVE CUSTOMER LEDGER & RECEIVABLES TRACKING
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

    const cancelRefresh = scheduleScrollTriggerRefresh();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!prefersReducedMotion) {
      gsap.fromTo(
        content,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
      );
    }

    return cancelRefresh;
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
  const renderMockup = () => {
    switch (activeTab.id) {
      case "custom":
        return <NonGstInvoiceMockup />;
      case "gst":
        return gstSubtype === "gst" ? (
          <GstInvoiceMockupSheet />
        ) : (
          <NonGstInvoiceMockup />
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



