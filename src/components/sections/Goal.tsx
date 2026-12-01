"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Store,
  Layers,
  Truck,
  Briefcase,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import ArcHeading from "../common/ArcHeading";

interface BusinessType {
  id: string;
  icon: LucideIcon;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  theme: string;
  accentText: string;
  accentBadge: string;
  accentIcon: string;
}

const businessTypes: BusinessType[] = [
  {
    id: "retail-pos-billing",
    icon: Store,
    badge: "Counter POS & Khata",
    title: "Retailers & Kirana Stores",
    description:
      "Generate instant thermal & barcode bills, reconcile daily cash and UPI collections, and track customer udhaar khata right at your retail counter.",
    highlights: [
      "Instant Barcode Billing",
      "Cash & UPI Sync",
      "Smart Udhaar Khata",
    ],
    ctaLabel: "Explore Retail POS Software",
    ctaHref: "/solutions/retail-pos-billing",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80",
    imageAlt:
      "Organized fresh produce and grocery shelves inside a modern retail store using Vinimay POS billing software",
    theme: "bg-[#f1eeff]",
    accentText: "text-purple-700",
    accentBadge: "bg-white/90 text-purple-700 border-purple-200/60",
    accentIcon: "text-purple-700",
  },
  {
    id: "wholesale-inventory-gst",
    icon: Layers,
    badge: "Measurements & Stock",
    title: "Wholesalers & Distributors",
    description:
      "Create bulk GST invoices by sq. ft., box, weight, or batch with real-time low-stock alerts, multi-godown tracking, and automated WhatsApp payment reminders.",
    highlights: [
      "Multi-Unit & Batch Billing",
      "Real-Time Stock Alerts",
      "Automated Payment Reminders",
    ],
    ctaLabel: "Explore Wholesale Inventory & Billing",
    ctaHref: "/solutions/wholesale-distribution",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop&q=80",
    imageAlt:
      "Wholesale warehouse and modern showroom managed with multi-unit inventory and GST invoicing software",
    theme: "bg-[#eafaf3]",
    accentText: "text-emerald-700",
    accentBadge: "bg-white/90 text-emerald-700 border-emerald-200/60",
    accentIcon: "text-emerald-700",
  },
  {
    id: "transport-eway-bill",
    icon: Truck,
    badge: "E-Way Bill & Freight",
    title: "Transport & Logistics Fleets",
    description:
      "Generate LR/bilti receipts and GST e-way bills in seconds, monitor trip-wise diesel and toll expenses, and reconcile party freight ledgers effortlessly.",
    highlights: [
      "1-Click E-Way Bill & LR",
      "Trip Expense Tracking",
      "Party Freight Ledger",
    ],
    ctaLabel: "Explore Transport & E-Way Billing",
    ctaHref: "/solutions/transport-logistics",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&auto=format&fit=crop&q=80",
    imageAlt:
      "Commercial freight truck fleet operating with digital LR bilti and automated e-way bill software",
    theme: "bg-[#fff4e8]",
    accentText: "text-amber-700",
    accentBadge: "bg-white/90 text-amber-700 border-amber-200/60",
    accentIcon: "text-amber-700",
  },
  {
    id: "service-gst-invoicing",
    icon: Briefcase,
    badge: "Universal Business OS",
    title: "Agencies, Freelancers & Consultants",
    description:
      "Send branded GST tax invoices, automate recurring monthly retainers, track client receivables, and export CA-ready GSTR-1 & GSTR-3B filing reports.",
    highlights: [
      "Branded GST Tax Invoices",
      "Recurring Retainer Billing",
      "CA-Ready GSTR-1 & 3B",
    ],
    ctaLabel: "Explore Service Invoicing & Accounting",
    ctaHref: "/solutions/agencies-professionals",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=80",
    imageAlt:
      "Modern agency workspace utilizing GST invoicing, retainer automation, and GSTR tax reporting",
    theme: "bg-[#eaf3ff]",
    accentText: "text-blue-700",
    accentBadge: "bg-white/90 text-blue-700 border-blue-200/60",
    accentIcon: "text-blue-700",
  },
];

const TOP_OFFSET = 96; // navbar height + breathing space
const STACK_GAP = 18; // visible edge of each card underneath

function StackCard({
  item,
  index,
  total,
  progress,
}: {
  item: BusinessType;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.04],
  );
  const Icon = item.icon;

  return (
    <motion.article
      id={item.id}
      aria-labelledby={`${item.id}-heading`}
      style={{
        top: TOP_OFFSET + index * STACK_GAP,
        scale: reduceMotion ? 1 : scale,
      }}
      className={`sticky grid min-h-[440px] origin-top grid-rows-[auto_1fr] overflow-hidden rounded-[2rem] border border-black/5 shadow-[0_-8px_40px_-12px_rgba(30,10,80,0.18)] md:h-[min(470px,calc(100dvh-160px))] md:grid-cols-2 md:grid-rows-1 ${item.theme}`}
    >
      {/* Left Column: Balanced Top-to-Bottom Hierarchy (Eliminates Center Void) */}
      <div className="flex flex-col justify-between gap-5 p-6 sm:p-9 lg:p-10">
        {/* Top Bar: Icon + Slide Counter */}
        <div className="flex items-center justify-between gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm ${item.accentIcon}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            aria-label={`Business category ${index + 1} of ${total}`}
            className="font-mono text-xs font-bold tracking-wider text-slate-500"
          >
            0{index + 1} / 0{total}
          </span>
        </div>

        {/* Middle Content: Category Pill, Semantic H3, Description, & Feature Chips */}
        <div className="my-auto py-1">
          <span
            className={`inline-block rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-2xs ${item.accentBadge}`}
          >
            {item.badge}
          </span>

          <h3
            id={`${item.id}-heading`}
            className="mt-2.5 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-[2rem] lg:leading-tight"
          >
            {item.title}
          </h3>

          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            {item.description}
          </p>

          {/* Feature Highlights List (Semantic <ul> for SEO & Scannability) */}
          <ul
            aria-label={`${item.title} key features`}
            className="mt-4 flex flex-wrap gap-2"
          >
            {item.highlights.map((feature) => (
              <li
                key={feature}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-slate-800 shadow-2xs ring-1 ring-black/5"
              >
                <CheckCircle2
                  className={`h-3.5 w-3.5 shrink-0 ${item.accentText}`}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Action: Internal SEO Anchor Link */}
        <div className="pt-1">
          <Link
            href={item.ctaHref}
            className={`group inline-flex items-center gap-1.5 text-sm font-bold transition-colors hover:opacity-80 ${item.accentText}`}
          >
            <span>{item.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Right Column: Descriptive Alt-Tagged Image */}
      <div className="relative min-h-[220px] p-3 md:min-h-0">
        <div className="relative h-full w-full overflow-hidden rounded-3xl">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </motion.article>
  );
}

function VisionCard() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(50);
  const smoothX = useSpring(x, { stiffness: 40, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(ellipse 45% 70% at ${smoothX}% 0%, rgba(150,135,205,0.85) 0%, rgba(120,95,155,0.55) 35%, rgba(20,20,50,0) 100%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    x.set(42 + ratio * 16);
  };

  const resetGlow = () => x.set(50);

  return (
    <aside
      aria-labelledby="vinimay-vision-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetGlow}
      onPointerCancel={resetGlow}
      className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#141432] px-6 py-16 text-center shadow-2xl shadow-indigo-950/25 sm:min-h-[420px] sm:px-12"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-white/15 sm:inset-4"
      />

      <div className="relative">
        <h3
          id="vinimay-vision-heading"
          className="inline-block rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#aaa8f5] backdrop-blur-md"
        >
          Our Vision for Indian MSMEs
        </h3>
        <blockquote className="mx-auto mt-6 max-w-5xl text-balance text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-[2rem] lg:leading-[1.55]">
          To give every Indian shopkeeper, wholesaler, transporter, and
          entrepreneur enterprise-grade GST billing, inventory, and accounting
          software —{" "}
          <span className="text-[#aaa8f5]">100% free, forever.</span>
        </blockquote>
      </div>
    </aside>
  );
}

export default function Goal() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="industries-and-mission"
      aria-labelledby="goal-section-heading"
      className="relative w-full border-t border-slate-100 bg-[#fafafa] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <span className="mb-4 inline-flex rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-700">
            Our Mission
          </span>

          <ArcHeading
            id="goal-section-heading"
            as="h2"
            className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl md:text-5xl"
          >
            Free GST Billing, POS &amp; Accounting Software for Every Indian
            Business.
          </ArcHeading>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-xl">
            From high-speed retail barcode counters to wholesale warehouses,
            transport fleets, and service agencies — manage GST invoices,
            e-way bills, inventory, and udhaar ledgers at zero software cost.
          </p>
        </header>

        <div ref={stackRef} className="flex flex-col gap-[14vh]">
          {businessTypes.map((item, index) => (
            <StackCard
              key={item.id}
              item={item}
              index={index}
              total={businessTypes.length}
              progress={scrollYProgress}
            />
          ))}
          <div aria-hidden="true" className="h-px" />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <VisionCard />
      </div>
    </section>
  );
}