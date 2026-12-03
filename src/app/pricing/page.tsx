import { getAppUrl } from "@/lib/app-url";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import SavingsCalculator from "@/components/sections/SavingsCalculator";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Boxes,
  Building2,
  Check,
  CircleHelp,
  FileText,
  ReceiptText,
  ShoppingBasket,
  UsersRound,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Vinimay Pricing | Free Billing & Business Software",
  description:
    "Explore Vinimay pricing: billing, GST invoicing, inventory, POS, customer and vendor management, and accounting tools on a free-forever plan.",
};

const included = [
  {
    icon: ReceiptText,
    title: "GST & non-GST billing",
    note: "Create, print, and share invoices",
  },
  {
    icon: Boxes,
    title: "Inventory management",
    note: "Keep products, purchases, and stock together",
  },
  {
    icon: ShoppingBasket,
    title: "POS billing",
    note: "Handle counter sales and daily transactions",
  },
  {
    icon: UsersRound,
    title: "Customer & vendor records",
    note: "Keep contacts, balances, and bills organized",
  },
  {
    icon: BookOpenCheck,
    title: "Business accounts & reports",
    note: "Review transactions and business activity",
  },
  {
    icon: Building2,
    title: "Solutions for different businesses",
    note: "Explore workflows by industry",
  },
];

const faqs = [
  {
    q: "How much does Vinimay cost?",
    a: "Vinimay is presented as free forever. You can create an account and explore the available billing and business tools without choosing a paid plan.",
  },
  {
    q: "What is included in the free plan?",
    a: "The Vinimay website presents GST and non-GST billing, inventory, POS, customer and vendor management, and accounting tools as part of its business software. Check the app for the current availability of specific workflows.",
  },
  {
    q: "Do I need to choose a plan before signing up?",
    a: "No plan selection is shown on this page. Start by creating an account, then explore Vinimay and its available features.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-hidden bg-[#f8f7ff] pt-10 text-slate-900 ">
        <section className="relative px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[680px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(128,119,236,0.22),transparent_65%)]" />
          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-violet-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
                Straightforward pricing
              </div>
              <h1 className="mt-6 font-heading text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-7xl">
                One platform for the
                <span className="block bg-gradient-to-r from-violet-600 via-indigo-500 to-fuchsia-500 bg-clip-text pb-2 text-transparent">
                  way your business works.
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                One connected place for billing, stock, customers, vendors, and
                accounts. Start with Vinimay for{" "}
                <strong className="font-semibold text-slate-900">
                  ₹0, forever.
                </strong>
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl items-stretch gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-7">
              <div className="relative flex flex-col overflow-hidden rounded-[2rem] border border-violet-200/80 bg-white p-7 shadow-[0_28px_90px_-45px_rgba(67,56,202,0.35)] sm:p-10">
                <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-100/80 blur-3xl" />
                <div className="relative flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.13em] text-violet-700">
                      The Vinimay plan
                    </span>
                    <BadgeCheck
                      className="h-6 w-6 text-emerald-500"
                      aria-label="Free forever"
                    />
                  </div>
                  <div className="mt-9 flex items-end gap-2">
                    <span className="font-heading text-7xl font-bold leading-none tracking-[-0.07em] sm:text-8xl">
                      ₹0
                    </span>
                    <span className="pb-2 text-sm font-semibold text-slate-500">
                      forever
                    </span>
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
                    Get started with the business tools you need, without a
                    monthly subscription price to plan around.
                  </p>
                  <Link
                    href={getAppUrl("/client-signup")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-violet-950/15 transition hover:-translate-y-0.5 hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 sm:w-auto sm:min-w-64"
                  >
                    Create your free account
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <p className="mt-3 text-center text-xs text-slate-500 sm:w-64">
                    Create an account to get started
                  </p>
                  <div className="mt-auto pt-10 sm:pt-14">
                    <div className="h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent" />
                    <p className="pt-5 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                      One workspace for
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "Billing & POS",
                        "Inventory & purchases",
                        "Customers & accounts",
                      ].map((item) => (
                        <span
                          key={item}
                          className="whitespace-nowrap rounded-full border border-violet-100 bg-violet-50/80 px-2.5 py-2 text-[11px] font-semibold text-violet-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-[#f0efff] p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">
                      Included in Vinimay
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                      The everyday essentials, together.
                    </h2>
                  </div>
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-violet-600 shadow-sm">
                    <FileText className="h-5 w-5" />
                  </div>
                </div>
                <ul className="mt-7 divide-y divide-violet-200/70">
                  {included.map(({ icon: Icon, title, note }) => (
                    <li
                      key={title}
                      className="flex gap-3.5 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-violet-600 shadow-sm">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          {title}
                          <Check className="h-4 w-4 text-emerald-600" />
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-slate-600">
                          {note}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-white bg-white/65 px-5 py-4 text-xs font-semibold text-slate-600 shadow-sm sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Free forever
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Built for different business types
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Start online
              </span>
            </div>
          </div>
        </section>

        <SavingsCalculator />

        <section className="border-y border-slate-200/80 bg-white px-4 py-10 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-6 sm:gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700">
                <CircleHelp className="h-4 w-4" /> A few quick answers
              </span>
              <h2 className="mt-3 sm:mt-4 font-heading text-2xl font-bold tracking-tight sm:text-4xl">
                Clear from the start.
              </h2>
              <p className="mt-2 sm:mt-3 max-w-sm text-xs sm:text-sm leading-6 text-slate-600">
                A simple way to see what Vinimay costs and how to begin.
              </p>
            </div>
            <div className="divide-y divide-slate-200">
              {faqs.map(({ q, a }) => (
                <details
                  key={q}
                  className="group py-3.5 sm:py-5 first:pt-0 last:pb-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 sm:gap-4 text-left text-xs sm:text-sm font-bold text-slate-900 marker:content-none">
                    {q}
                    <span className="grid h-6 w-6 sm:h-7 sm:w-7 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-700 transition group-open:rotate-45">
                      <span className="text-base sm:text-lg font-normal leading-none">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="max-w-2xl pr-4 sm:pr-10 pt-2 sm:pt-3 text-xs sm:text-sm leading-6 text-slate-600">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-gradient-to-br from-[#21183a] via-[#35246b] to-[#6d5ce7] p-7 text-white shadow-[0_28px_80px_-35px_rgba(66,48,160,0.55)] sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-200">
                Your next step
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Start with what you need.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
                Set up your account and explore Vinimay’s billing and business
                tools.
              </p>
            </div>
            <Link
              href={getAppUrl("/client-signup")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-violet-50"
            >
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
