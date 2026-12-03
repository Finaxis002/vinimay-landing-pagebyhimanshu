"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  MessageCircle,
  MoveHorizontal,
  Receipt,
  Sparkles,
  XCircle,
} from "lucide-react";

export default function ChaosToClarity() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!isAutoPlaying) return;

    let rafId: number;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const pos = 50 + Math.sin(elapsed * 0.9) * 28;
      setSliderPos(pos);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoPlaying]);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(Math.round(percent * 10) / 10);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsAutoPlaying(false);
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section className="relative pt-40 sm:pt-44 pb-20 px-4 sm:px-6 lg:px-8 bg-slate-50 text-slate-900 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-xs font-semibold text-purple-700 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Chaos to Clarity
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Ditch the Paper &amp; Excel Mess
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Drag the slider to compare manual Excel spreadsheets against Vinimay&apos;s
            automated GST billing workspace.
          </p>

          {/* Quick Jump Buttons */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 p-1 text-xs font-semibold shadow-sm">
            <button
              type="button"
              onClick={() => {
                setIsAutoPlaying(false);
                setSliderPos(88);
              }}
              className={`px-3.5 py-1.5 rounded-full transition cursor-pointer ${
                sliderPos > 60
                  ? "bg-rose-50 text-rose-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Before: Excel Sheet
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAutoPlaying(false);
                setSliderPos(12);
              }}
              className={`px-3.5 py-1.5 rounded-full transition cursor-pointer ${
                sliderPos < 40
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              After: Vinimay UI
            </button>
          </div>
        </div>

        {/* Interactive Split-Screen Comparison */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mx-auto w-full max-w-5xl h-[470px] sm:h-[500px] rounded-3xl border border-slate-200 overflow-hidden select-none touch-none cursor-ew-resize shadow-xl bg-white"
        >
          {/* RIGHT / AFTER LAYER: Actual Vinimay Software UI (Light) */}
          <div className="absolute inset-0 bg-slate-50 flex flex-col">
            {/* App Topbar */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Receipt className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Vinimay Workspace</p>
                  <p className="text-[10px] font-medium text-emerald-600">Cloud Synced • Live</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                With Vinimay
              </span>
            </div>

            {/* App Body */}
            <div className="flex-1 p-4 sm:p-6 flex flex-col gap-4 overflow-hidden">
              {/* Top KPI Strip */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
                  <p className="text-[11px] text-slate-500">Today&apos;s Billing</p>
                  <p className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">₹48,720</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 shadow-xs">
                  <p className="text-[11px] text-emerald-700">GST Status</p>
                  <p className="text-base sm:text-lg font-bold text-emerald-700 mt-0.5">GSTR-1 Ready</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
                  <p className="text-[11px] text-slate-500">Inventory</p>
                  <p className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">Auto-Updated</p>
                </div>
              </div>

              {/* Clean Software Invoice Table */}
              <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-bold text-slate-900">Invoice #INV-2026-0412</p>
                      <p className="text-[11px] text-slate-500">Shree Ganesh Traders • 03 Dec 2026</p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Paid via UPI
                    </span>
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    <div className="grid grid-cols-12 text-slate-500 text-[11px] pb-1 border-b border-slate-100">
                      <span className="col-span-5">Item (HSN)</span>
                      <span className="col-span-2 text-right">Qty</span>
                      <span className="col-span-2 text-right">GST</span>
                      <span className="col-span-3 text-right">Total</span>
                    </div>
                    <div className="grid grid-cols-12 text-slate-700 items-center">
                      <span className="col-span-5 truncate font-medium">Barcode Scanner (8471)</span>
                      <span className="col-span-2 text-right">1</span>
                      <span className="col-span-2 text-right text-emerald-600 font-medium">18%</span>
                      <span className="col-span-3 text-right font-semibold text-slate-900">₹4,720.00</span>
                    </div>
                    <div className="grid grid-cols-12 text-slate-700 items-center">
                      <span className="col-span-5 truncate font-medium">Thermal Rolls (4820)</span>
                      <span className="col-span-2 text-right">10</span>
                      <span className="col-span-2 text-right text-emerald-600 font-medium">12%</span>
                      <span className="col-span-3 text-right font-semibold text-slate-900">₹1,120.00</span>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs">
                    <span className="text-slate-500">Grand Total: </span>
                    <span className="font-bold text-emerald-600 text-sm">₹5,840.00</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-medium">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-700">
                      <MessageCircle className="w-3 h-3" />
                      WhatsApp Sent
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-slate-700">
                      <Download className="w-3 h-3" />
                      GSTR-1 JSON
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* LEFT / BEFORE LAYER: Actual Excel Sheet UI (Light) */}
          <div
            className="absolute inset-0 bg-white flex flex-col font-mono"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            {/* Excel Green Title Bar */}
            <div className="flex items-center justify-between bg-[#217346] px-4 py-2.5 text-white">
              <div className="flex items-center gap-2 text-xs font-sans font-semibold">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Final_Accounts_v3_FINAL_USE_THIS.xlsx</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-sans font-semibold text-white">
                <XCircle className="w-3 h-3" />
                Before: Excel Mess
              </span>
            </div>

            {/* Excel Formula Bar */}
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700">
              <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-500">
                D4
              </span>
              <span className="italic text-[#217346] font-serif font-bold">fx</span>
              <span className="truncate text-rose-600">
                =SUM(D2:D3)*1.18 + #REF! (Manual GST?)
              </span>
            </div>

            {/* Excel Grid */}
            <div className="flex-1 overflow-hidden bg-white text-xs">
              {/* Column Headers */}
              <div className="grid grid-cols-12 border-b border-slate-300 bg-slate-100 text-slate-600 text-[11px] font-sans font-semibold text-center">
                <div className="col-span-1 border-r border-slate-300 py-1.5"></div>
                <div className="col-span-4 border-r border-slate-300 py-1.5">A (Item)</div>
                <div className="col-span-2 border-r border-slate-300 py-1.5">B (HSN)</div>
                <div className="col-span-2 border-r border-slate-300 py-1.5">C (Rate)</div>
                <div className="col-span-3 py-1.5">D (Total)</div>
              </div>

              {/* Row 1 */}
              <div className="grid grid-cols-12 border-b border-slate-200 text-slate-800">
                <div className="col-span-1 border-r border-slate-300 bg-slate-100 py-2.5 text-center text-slate-500">1</div>
                <div className="col-span-4 border-r border-slate-200 px-2.5 py-2.5 truncate">Barcode Scanner</div>
                <div className="col-span-2 border-r border-slate-200 px-2 py-2.5 text-amber-600 font-semibold">???</div>
                <div className="col-span-2 border-r border-slate-200 px-2 py-2.5 text-right">4000</div>
                <div className="col-span-3 px-2 py-2.5 text-right text-rose-600 font-semibold bg-rose-50">#VALUE!</div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-12 border-b border-slate-200 text-slate-800">
                <div className="col-span-1 border-r border-slate-300 bg-slate-100 py-2.5 text-center text-slate-500">2</div>
                <div className="col-span-4 border-r border-slate-200 px-2.5 py-2.5 truncate">Thermal Rolls x10</div>
                <div className="col-span-2 border-r border-slate-200 px-2 py-2.5 text-rose-600">Missing</div>
                <div className="col-span-2 border-r border-slate-200 px-2 py-2.5 text-right">1000</div>
                <div className="col-span-3 px-2 py-2.5 text-right text-amber-700 bg-amber-50">1120 or 1180?</div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-12 border-b border-slate-200 text-slate-800">
                <div className="col-span-1 border-r border-slate-300 bg-slate-100 py-2.5 text-center text-slate-500">3</div>
                <div className="col-span-4 border-r border-slate-200 px-2.5 py-2.5 truncate text-slate-500">Stock Count</div>
                <div className="col-span-5 border-r border-slate-200 px-2 py-2.5 text-rose-600">Mismatch (-4 units)</div>
                <div className="col-span-2 px-2 py-2.5 text-right text-rose-600 bg-rose-50">#REF!</div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-12 border-b border-slate-200 text-slate-800">
                <div className="col-span-1 border-r border-slate-300 bg-slate-100 py-2.5 text-center text-slate-500">4</div>
                <div className="col-span-4 border-r border-slate-200 px-2.5 py-2.5 truncate">GSTR-1 Summary</div>
                <div className="col-span-7 px-2 py-2.5 text-amber-700 bg-amber-50/70">CA calling: Send updated sheet!</div>
              </div>
            </div>

            {/* Excel Bottom Sheet Tabs */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-100 px-3 py-2 text-[11px] font-sans text-slate-600">
              <div className="flex items-center gap-2">
                <span className="rounded bg-white px-2.5 py-0.5 text-[#217346] font-semibold border-t-2 border-[#217346] shadow-2xs">
                  Dec_Bills_2026
                </span>
                <span>Nov_Old</span>
                <span>Backup_2</span>
              </div>
              <span className="text-rose-600 font-semibold">3 Formula Errors</span>
            </div>
          </div>

          {/* DRAG HANDLE */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-slate-400/80 shadow-[0_0_12px_rgba(15,23,42,0.25)] pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-lg">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
