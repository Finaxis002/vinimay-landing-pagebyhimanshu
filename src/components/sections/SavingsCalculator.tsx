"use client";

import React, { useState } from "react";
import { Calculator, Clock, IndianRupee, Sparkles } from "lucide-react";

export default function SavingsCalculator() {
  const [billsPerDay, setBillsPerDay] = useState(25);
  const [monthlyFee, setMonthlyFee] = useState(1500);

  const yearlyRupeesSaved = monthlyFee * 12;
  // ~1.1 minutes saved per bill (auto GST, stock sync, WhatsApp share)
  const hoursSavedPerMonth = Math.max(1, Math.round((billsPerDay * 30 * 1.1) / 60));

  return (
    <section className="px-5 pb-16 sm:px-8 sm:pb-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-violet-200/80 bg-white p-6 sm:p-10 shadow-xl shadow-violet-500/5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 border border-violet-200 px-3 py-1 text-xs font-semibold text-violet-700 mb-3">
              <Calculator className="w-3.5 h-3.5" />
              ROI &amp; Savings Calculator
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              See How Much You Save With Vinimay
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Adjust the sliders to calculate your yearly software savings and time saved.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2 items-center">
          {/* Sliders */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-slate-800 mb-2">
                <label htmlFor="bills-slider">Bills per day</label>
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 text-violet-700">
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={billsPerDay}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value) || 0);
                      setBillsPerDay(val);
                    }}
                    aria-label="Bills per day number"
                    className="w-16 bg-transparent text-right font-bold text-violet-700 outline-none"
                  />
                  <span className="text-xs font-semibold">bills/day</span>
                </div>
              </div>
              <input
                id="bills-slider"
                type="range"
                min={5}
                max={1000}
                step={5}
                value={Math.min(1000, Math.max(5, billsPerDay))}
                onChange={(e) => setBillsPerDay(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-violet-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>5</span>
                <span>500</span>
                <span>1,000</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-slate-800 mb-2">
                <label htmlFor="fee-slider">Current software monthly fee</label>
                <div className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 text-violet-700">
                  <span className="text-xs font-bold">₹</span>
                  <input
                    type="number"
                    min={0}
                    max={500000}
                    step={100}
                    value={monthlyFee}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value) || 0);
                      setMonthlyFee(val);
                    }}
                    aria-label="Current software monthly fee number"
                    className="w-20 bg-transparent text-right font-bold text-violet-700 outline-none"
                  />
                  <span className="text-xs font-semibold">/mo</span>
                </div>
              </div>
              <input
                id="fee-slider"
                type="range"
                min={0}
                max={25000}
                step={250}
                value={Math.min(25000, Math.max(0, monthlyFee))}
                onChange={(e) => setMonthlyFee(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-violet-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>₹0</span>
                <span>₹12,500</span>
                <span>₹25,000</span>
              </div>
            </div>
          </div>

          {/* Live Results */}
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-violet-50/70 p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
                  Saved per Year
                </div>
                <p className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-emerald-600">
                  ₹{yearlyRupeesSaved.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-violet-600" />
                  Hours Saved / Mo
                </div>
                <p className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-violet-700">
                  {hoursSavedPerMonth} hrs
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                You save ₹{yearlyRupeesSaved.toLocaleString("en-IN")}/year &amp;{" "}
                {hoursSavedPerMonth} hours/month with Vinimay
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
