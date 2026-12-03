"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Search, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { getAppUrl } from "@/lib/app-url";

interface AnswerEntry {
  id: string;
  question: string;
  keywords: string[];
  summary: string;
  points: string[];
}

const KNOWLEDGE_BASE: AnswerEntry[] = [
  {
    id: "free",
    question: "Is Vinimay really 100% free?",
    keywords: ["free", "price", "pricing", "cost", "charge", "plan", "paid", "money"],
    summary: "Yes — Vinimay's core GST billing, inventory, and accounting tools are free forever.",
    points: [
      "Create unlimited GST & non-GST invoices with no per-bill charges.",
      "Manage inventory, customers, vendors, and ledgers in one place.",
      "No hidden renewal fees or surprise lock-ins.",
    ],
  },
  {
    id: "gstr1",
    question: "How does GSTR-1 & CA export work?",
    keywords: ["gst", "gstr", "gstr-1", "gstr1", "tax", "ca", "return", "hsn", "export", "json"],
    summary: "Every invoice you create is automatically structured for GST compliance and CA-ready exports.",
    points: [
      "Auto-calculates CGST, SGST, and IGST with HSN/SAC codes.",
      "Export clean GSTR-1 summaries and reports in seconds.",
      "Eliminates manual Excel reconciliation before filing.",
    ],
  },
  {
    id: "whatsapp",
    question: "Can I send bills on WhatsApp?",
    keywords: ["whatsapp", "share", "send", "pdf", "customer", "bill", "invoice"],
    summary: "Yes — share professional GST invoices and payment reminders directly on WhatsApp.",
    points: [
      "Send crisp PDF/digital bills to customers in one click.",
      "Track customer balances and pending dues effortlessly.",
      "Saves paper and printing costs on every transaction.",
    ],
  },
  {
    id: "pos",
    question: "Does it support POS & barcode billing?",
    keywords: ["pos", "barcode", "scanner", "retail", "counter", "offline", "shop"],
    summary: "Yes — Vinimay includes fast counter POS billing with barcode scanning.",
    points: [
      "Scan items at the counter for 2-second checkout.",
      "Stock levels update automatically after every sale.",
      "Supports thermal printers as well as A4/A5 invoices.",
    ],
  },
  {
    id: "inventory",
    question: "How does inventory tracking work?",
    keywords: ["inventory", "stock", "warehouse", "low stock", "product", "purchase"],
    summary: "Real-time stock tracking stays synced with every purchase and sale automatically.",
    points: [
      "Get low-stock alerts before fast-moving items run out.",
      "Track batch, SKU, and purchase/sale history per item.",
      "Manage multiple warehouses or godowns cleanly.",
    ],
  },
];

export default function InstantAnswerBar() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const matchedEntry = useMemo(() => {
    if (selectedId) {
      return KNOWLEDGE_BASE.find((item) => item.id === selectedId) ?? null;
    }
    const q = query.trim().toLowerCase();
    if (!q) return null;

    return (
      KNOWLEDGE_BASE.find(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.keywords.some((kw) => q.includes(kw) || kw.includes(q)),
      ) ?? null
    );
  }, [query, selectedId]);

  const handleSelectChip = (item: AnswerEntry) => {
    setQuery(item.question);
    setSelectedId(item.id);
  };

  const handleClear = () => {
    setQuery("");
    setSelectedId(null);
  };

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Instant Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Ask Anything About GST or Vinimay
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Get instant, structured answers — no chatbot waiting.
          </p>
        </div>

        {/* Search / Ask Bar */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setSelectedId(null);
              setQuery(e.target.value);
            }}
            placeholder="Ask about GSTR-1, WhatsApp bills, POS, pricing..."
            className="w-full rounded-2xl border border-white/15 bg-slate-900/90 py-3.5 pl-11 pr-10 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20 transition"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear question"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {KNOWLEDGE_BASE.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectChip(item)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
                matchedEntry?.id === item.id
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {item.question}
            </button>
          ))}
        </div>

        {/* Structured Answer Card */}
        {matchedEntry && (
          <div className="mt-6 rounded-2xl border border-emerald-500/25 bg-slate-900/95 p-5 sm:p-6 shadow-xl">
            <h3 className="text-base font-bold text-white">{matchedEntry.question}</h3>
            <p className="mt-1.5 text-sm text-emerald-300 font-medium">
              {matchedEntry.summary}
            </p>
            <ul className="mt-4 space-y-2">
              {matchedEntry.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-400">Ready to try it yourself?</span>
              <Link
                href={getAppUrl("/client-signup")}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition"
              >
                Start Free
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {query.trim() && !matchedEntry && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/80 p-5 text-center text-sm text-slate-300">
            No exact match for &ldquo;{query}&rdquo;. Try clicking one of the topics above or{" "}
            <Link
              href={getAppUrl("/client-signup")}
              target="_blank"
              className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
            >
              explore Vinimay free
            </Link>
            .
          </div>
        )}
      </div>
    </section>
  );
}
