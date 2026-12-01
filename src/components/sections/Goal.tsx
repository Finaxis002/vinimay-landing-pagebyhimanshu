"use client";

import React, { useRef, useState } from "react";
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
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import ArcHeading from "../common/ArcHeading";

export type BusinessVariant = "retail" | "wholesale" | "transport" | "agency";

interface BusinessType {
  id: string;
  variant: BusinessVariant;
  icon: LucideIcon;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  theme: string;
  accentText: string;
  accentBadge: string;
  accentIcon: string;
}

const businessTypes: BusinessType[] = [
  {
    id: "retail-pos-billing",
    variant: "retail",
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
    theme: "bg-[#f1eeff]",
    accentText: "text-purple-700",
    accentBadge: "bg-white/90 text-purple-700 border-purple-200/60",
    accentIcon: "text-purple-700",
  },
  {
    id: "wholesale-inventory-gst",
    variant: "wholesale",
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
    theme: "bg-[#eafaf3]",
    accentText: "text-emerald-700",
    accentBadge: "bg-white/90 text-emerald-700 border-emerald-200/60",
    accentIcon: "text-emerald-700",
  },
  {
    id: "transport-eway-bill",
    variant: "transport",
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
    theme: "bg-[#fff4e8]",
    accentText: "text-amber-700",
    accentBadge: "bg-white/90 text-amber-700 border-amber-200/60",
    accentIcon: "text-amber-700",
  },
  {
    id: "service-gst-invoicing",
    variant: "agency",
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
    theme: "bg-[#eaf3ff]",
    accentText: "text-blue-700",
    accentBadge: "bg-white/90 text-blue-700 border-blue-200/60",
    accentIcon: "text-blue-700",
  },
];

/* =========================================================================
   ARCHITECTURAL SCHEMATIC PALETTES & SMOOTH BEZIER CIRCUITS
   ========================================================================= */

const SCHEMATIC_PALETTES: Record<
  BusinessVariant,
  {
    ink: string;
    line: string;
    soft: string;
    tint: string;
    accent: string;
    flows: { d: string; delay: number }[];
  }
> = {
  retail: {
    ink: "#1E1645",
    line: "#C5BDF5",
    soft: "#EDE9FE",
    tint: "#F9F7FF",
    accent: "#635CB7",
    flows: [
      { d: "M154 88H186Q198 88 198 100V116", delay: 0 },
      { d: "M274 206H316Q328 206 328 218V248", delay: 0.75 },
      { d: "M146 254H112Q100 254 100 266V304", delay: 1.45 },
    ],
  },
  wholesale: {
    ink: "#0D3326",
    line: "#9ADBC1",
    soft: "#DCF7EC",
    tint: "#F4FCF8",
    accent: "#059669",
    flows: [
      { d: "M176 96H216", delay: 0 },
      { d: "M216 218H124Q112 218 112 230V284", delay: 0.85 },
      { d: "M306 258V296", delay: 1.55 },
    ],
  },
  transport: {
    ink: "#3D2106",
    line: "#EFC592",
    soft: "#FEF0DC",
    tint: "#FFFBF5",
    accent: "#D97706",
    flows: [
      { d: "M176 98H216", delay: 0 },
      { d: "M104 174V276", delay: 0.7 },
      { d: "M304 226V282", delay: 1.35 },
      { d: "M186 340H220", delay: 2.0 },
    ],
  },
  agency: {
    ink: "#0F264A",
    line: "#A5C7F7",
    soft: "#E0EEFF",
    tint: "#F6FAFF",
    accent: "#2563EB",
    flows: [
      { d: "M176 100H216", delay: 0 },
      { d: "M104 180V282", delay: 0.8 },
      { d: "M304 246V286", delay: 1.5 },
    ],
  },
};

const floatSlow = {
  animate: { y: [-3.5, 3.5] },
  transition: {
    duration: 2.8,
    ease: "easeInOut" as const,
    repeat: Infinity,
    repeatType: "mirror" as const,
  },
};

/* =========================================================================
   SCRATCH-TO-COMPLETE ARCHITECTURAL DRAFTING HELPERS
   (Controlled by parent card's `isActive` arrival state)
   ========================================================================= */

const DRAFT_EASE = [0.22, 1, 0.36, 1] as const;

function DraftCard({
  x,
  y,
  width,
  height,
  rx = 14,
  stroke,
  strokeWidth = 1.4,
  delay = 0,
  isActive,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rx?: number;
  stroke: string;
  strokeWidth?: number;
  delay?: number;
  isActive: boolean;
}) {
  return (
    <g>
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={rx}
        fill="white"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{
          duration: 0.45,
          delay: isActive ? delay + 0.32 : 0,
          ease: "easeOut",
        }}
      />
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={rx}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
        }}
        transition={{
          pathLength: {
            duration: 0.75,
            delay: isActive ? delay : 0,
            ease: DRAFT_EASE,
          },
          opacity: { duration: 0.15, delay: isActive ? delay : 0 },
        }}
      />
    </g>
  );
}

function DraftPath({
  d,
  stroke,
  strokeWidth = 1.5,
  strokeDasharray,
  fill = "none",
  delay = 0,
  duration = 0.65,
  isActive,
}: {
  d: string;
  stroke: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  fill?: string;
  delay?: number;
  duration?: number;
  isActive: boolean;
}) {
  return (
    <g>
      {fill !== "none" && (
        <motion.path
          d={d}
          fill={fill}
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{
            duration: 0.4,
            delay: isActive ? delay + duration * 0.45 : 0,
          }}
        />
      )}
      <motion.path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
        }}
        transition={{
          pathLength: {
            duration,
            delay: isActive ? delay : 0,
            ease: DRAFT_EASE,
          },
          opacity: { duration: 0.12, delay: isActive ? delay : 0 },
        }}
      />
    </g>
  );
}

function DraftFade({
  children,
  delay = 0,
  yOffset = 4,
  isActive,
}: {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  isActive: boolean;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, y: yOffset }}
      animate={{
        opacity: isActive ? 1 : 0,
        y: isActive ? 0 : yOffset,
      }}
      transition={{
        duration: 0.45,
        delay: isActive ? delay : 0,
        ease: DRAFT_EASE,
      }}
    >
      {children}
    </motion.g>
  );
}

export function IndustryArchitecturalSchematic({
  variant,
  isActive = true,
}: {
  variant: BusinessVariant;
  isActive?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const active = reduceMotion ? true : isActive;
  const palette = SCHEMATIC_PALETTES[variant];
  const uid = `arch-${variant}`;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-full w-full overflow-hidden rounded-3xl bg-white border border-black/[0.06] flex items-center justify-center select-none"
    >
      {/* Subtle Corner Architectural Coordinate Labels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-4 z-10 flex items-center gap-1.5 text-[9.5px] font-mono uppercase tracking-[0.18em] text-slate-400"
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: palette.accent }}
        />
        <span>SYS.BLUEPRINT</span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-4 z-10 text-[9.5px] font-mono uppercase tracking-[0.16em] text-slate-400"
      >
        {isHovered ? "● ACTIVE" : "LIVE SYNC"}
      </div>

      <svg
        viewBox="0 0 420 430"
        className="relative z-10 h-full max-h-[415px] w-auto max-w-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label={`${variant} architectural workflow schematic`}
      >
        <defs>
          <radialGradient id={`${uid}-vignette`} cx="50%" cy="50%" r="54%">
            <stop offset="50%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </radialGradient>
          <mask id={`${uid}-grid-mask`}>
            <rect width="420" height="430" fill={`url(#${uid}-vignette)`} />
          </mask>

          <pattern
            id={`${uid}-dots`}
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.1" fill={palette.line} fillOpacity="0.65" />
          </pattern>

          <filter
            id={`${uid}-card-shadow`}
            x="-12%"
            y="-12%"
            width="124%"
            height="128%"
          >
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="8"
              floodColor={palette.ink}
              floodOpacity="0.06"
            />
          </filter>
        </defs>

        {/* Stage 1: Precision Dot-Matrix & Crosshair Axis Draw When Card Appears */}
        <motion.rect
          width="420"
          height="430"
          fill={`url(#${uid}-dots)`}
          mask={`url(#${uid}-grid-mask)`}
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        />

        <g mask={`url(#${uid}-grid-mask)`}>
          <DraftPath
            d="M210 16V414"
            stroke={palette.soft}
            strokeWidth={1}
            delay={0.05}
            duration={0.6}
            isActive={active}
          />
          <DraftPath
            d="M16 215H404"
            stroke={palette.soft}
            strokeWidth={1}
            delay={0.1}
            duration={0.6}
            isActive={active}
          />
        </g>

        {/* Stage 3: Circuit Routes Draw Between Nodes */}
        <g>
          {palette.flows.map((flow, i) => (
            <DraftPath
              key={flow.d}
              d={flow.d}
              stroke={palette.line}
              strokeWidth={1.6}
              strokeDasharray="3 5"
              delay={0.55 + i * 0.22}
              duration={0.55}
              isActive={active}
            />
          ))}
        </g>

        {/* Stage 4: Continuous Traveling Energy Pulses & Connector Dots */}
        {!reduceMotion && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: active ? 1 : 0 }}
            transition={{ duration: 0.4, delay: active ? 1.25 : 0 }}
          >
            <g stroke={palette.accent} strokeWidth="2.2">
              {palette.flows.map((flow) => (
                <path
                  key={`pulse-${flow.d}`}
                  d={flow.d}
                  pathLength={100}
                  strokeDasharray="22 200"
                  strokeDashoffset="22"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="22;-100;-100"
                    keyTimes="0;0.72;1"
                    dur="2.8s"
                    begin={`${flow.delay}s`}
                    repeatCount="indefinite"
                  />
                </path>
              ))}
            </g>

            <g>
              {palette.flows.map((flow) => (
                <circle
                  key={`dot-${flow.d}`}
                  r="3"
                  fill={palette.accent}
                  stroke="white"
                  strokeWidth="1.2"
                >
                  <animateMotion
                    dur="2.8s"
                    begin={`${flow.delay}s`}
                    repeatCount="indefinite"
                    path={flow.d}
                  />
                </circle>
              ))}
            </g>
          </motion.g>
        )}

        {/* ===============================================================
            A. RETAILERS & KIRANA STORES (Scratch-to-Complete)
           =============================================================== */}
        {variant === "retail" && (
          <>
            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={38}
                width={122}
                height={96}
                stroke={palette.line}
                delay={0.15}
                isActive={active}
              />
              <DraftPath
                d="M52 62V86M58 62V86M66 62V86M71 62V86M79 62V86M85 62V86M90 62V86M98 62V86M105 62V86M113 62V86M118 62V86M126 62V86M133 62V86"
                stroke={palette.ink}
                strokeWidth={1.8}
                delay={0.42}
                duration={0.45}
                isActive={active}
              />
              <DraftPath
                d="M44 74H142"
                stroke={palette.accent}
                strokeWidth={2}
                delay={0.62}
                duration={0.35}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <rect
                  x="48"
                  y="98"
                  width="90"
                  height="22"
                  rx="11"
                  fill={palette.soft}
                />
                <text
                  x="93"
                  y="112"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1"
                  fill={palette.accent}
                >
                  EXP 12/26
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftPath
                d="M146 116H274V286L264 279L254 286L244 279L234 286L224 279L214 286L204 279L194 286L184 279L174 286L164 279L146 286V116Z"
                stroke={palette.line}
                strokeWidth={1.4}
                fill="white"
                delay={0.35}
                duration={0.85}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <text
                  x="162"
                  y="138"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.4"
                  fill={palette.accent}
                >
                  POS #4092
                </text>
                <circle cx="256" cy="134" r="3.5" fill={palette.accent} />
              </DraftFade>
              <DraftPath
                d="M162 156H216M162 174H206M162 192H222"
                stroke={palette.soft}
                strokeWidth={4}
                delay={0.75}
                duration={0.4}
                isActive={active}
              />
              <DraftPath
                d="M238 156H258M242 174H258M236 192H258"
                stroke={palette.line}
                strokeWidth={3.5}
                delay={0.82}
                duration={0.4}
                isActive={active}
              />
              <DraftFade delay={0.9} isActive={active}>
                <rect
                  x="160"
                  y="214"
                  width="100"
                  height="44"
                  rx="10"
                  fill={palette.tint}
                  stroke={palette.accent}
                  strokeWidth="1.4"
                />
                <text
                  x="172"
                  y="232"
                  fontSize="8"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  GST + TOTAL
                </text>
                <text
                  x="172"
                  y="249"
                  fontSize="13"
                  fontWeight="800"
                  fill={palette.ink}
                >
                  ₹1,485.00
                </text>
              </DraftFade>
            </g>

            <DraftFade delay={1.05} yOffset={-6} isActive={active}>
              <motion.g {...(!reduceMotion ? floatSlow : {})}>
                <rect
                  x="244"
                  y="76"
                  width="134"
                  height="28"
                  rx="14"
                  fill={palette.ink}
                />
                <circle cx="260" cy="90" r="3.5" fill="#34D399" />
                <text
                  x="316"
                  y="93"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill="white"
                >
                  INSTANT SYNC
                </text>
              </motion.g>
            </DraftFade>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={282}
                y={248}
                width={106}
                height={132}
                stroke={palette.line}
                delay={0.65}
                isActive={active}
              />
              <DraftFade delay={0.95} isActive={active}>
                <rect
                  x="305"
                  y="266"
                  width="60"
                  height="60"
                  rx="8"
                  fill={palette.tint}
                  stroke={palette.accent}
                  strokeWidth="1.4"
                />
                <rect
                  x="314"
                  y="275"
                  width="14"
                  height="14"
                  rx="2.5"
                  fill={palette.ink}
                />
                <rect
                  x="342"
                  y="275"
                  width="14"
                  height="14"
                  rx="2.5"
                  fill={palette.ink}
                />
                <rect
                  x="314"
                  y="303"
                  width="14"
                  height="14"
                  rx="2.5"
                  fill={palette.ink}
                />
                <rect
                  x="333"
                  y="294"
                  width="9"
                  height="9"
                  rx="1.5"
                  fill={palette.accent}
                />
                <rect
                  x="346"
                  y="306"
                  width="10"
                  height="10"
                  rx="1.5"
                  fill={palette.accent}
                />
                <rect
                  x="298"
                  y="340"
                  width="74"
                  height="24"
                  rx="12"
                  fill={palette.soft}
                />
                <text
                  x="335"
                  y="355"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  UPI • CASH
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={34}
                y={304}
                width={132}
                height={88}
                stroke={palette.line}
                delay={0.8}
                isActive={active}
              />
              <DraftFade delay={1.08} isActive={active}>
                <text
                  x="50"
                  y="326"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  KHATA LEDGER
                </text>
                <path d="M50 344H116" stroke={palette.soft} strokeWidth="4" />
                <rect
                  x="50"
                  y="356"
                  width="98"
                  height="22"
                  rx="11"
                  fill={palette.tint}
                  stroke={palette.line}
                  strokeWidth="1.2"
                />
                <text
                  x="99"
                  y="370"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.ink}
                >
                  WHATSAPP SENT ✓
                </text>
              </DraftFade>
            </g>
          </>
        )}

        {/* ===============================================================
            B. WHOLESALERS & DISTRIBUTORS (Scratch-to-Complete)
           =============================================================== */}
        {variant === "wholesale" && (
          <>
            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={36}
                width={144}
                height={122}
                stroke={palette.line}
                delay={0.15}
                isActive={active}
              />
              <DraftFade delay={0.45} isActive={active}>
                <text
                  x="48"
                  y="58"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  PROFORMA → SALE
                </text>
              </DraftFade>
              <DraftPath
                d="M48 76H136M48 90H112"
                stroke={palette.soft}
                strokeWidth={4}
                delay={0.52}
                duration={0.4}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <rect
                  x="48"
                  y="108"
                  width="112"
                  height="34"
                  rx="9"
                  fill={palette.tint}
                  stroke={palette.accent}
                  strokeWidth="1.4"
                />
                <text
                  x="104"
                  y="128"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="0.8"
                  fill={palette.ink}
                >
                  ✓ 23AAACM8912K
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={216}
                y={68}
                width={172}
                height={190}
                stroke={palette.line}
                delay={0.35}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <text
                  x="234"
                  y="92"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.3"
                  fill={palette.accent}
                >
                  B2B INVOICE
                </text>
                <rect
                  x="326"
                  y="79"
                  width="46"
                  height="18"
                  rx="9"
                  fill={palette.soft}
                />
                <text
                  x="349"
                  y="91"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="700"
                  fill={palette.accent}
                >
                  NET 30
                </text>
                <rect
                  x="234"
                  y="106"
                  width="138"
                  height="78"
                  rx="8"
                  fill={palette.tint}
                  stroke={palette.soft}
                  strokeWidth="1.4"
                />
              </DraftFade>
              <DraftPath
                d="M234 132H372M234 158H372M292 106V184"
                stroke={palette.line}
                strokeWidth={1.2}
                delay={0.75}
                duration={0.45}
                isActive={active}
              />
              <DraftPath
                d="M246 119H278M246 145H274M246 171H280"
                stroke={palette.line}
                strokeWidth={3}
                delay={0.82}
                duration={0.35}
                isActive={active}
              />
              <DraftPath
                d="M306 119H356M306 145H348M306 171H358"
                stroke={palette.accent}
                strokeWidth={3}
                delay={0.88}
                duration={0.35}
                isActive={active}
              />
              <DraftFade delay={0.95} isActive={active}>
                <rect
                  x="234"
                  y="198"
                  width="138"
                  height="44"
                  rx="10"
                  fill={palette.soft}
                />
                <text
                  x="246"
                  y="216"
                  fontSize="8"
                  fontWeight="700"
                  letterSpacing="1"
                  fill={palette.accent}
                >
                  CGST + SGST (18%)
                </text>
                <text
                  x="246"
                  y="233"
                  fontSize="13"
                  fontWeight="800"
                  fill={palette.ink}
                >
                  ₹1,77,000
                </text>
              </DraftFade>
            </g>

            <DraftFade delay={1.05} yOffset={-6} isActive={active}>
              <motion.g {...(!reduceMotion ? floatSlow : {})}>
                <rect
                  x="238"
                  y="32"
                  width="134"
                  height="26"
                  rx="13"
                  fill={palette.ink}
                />
                <circle cx="254" cy="45" r="3.5" fill="#34D399" />
                <text
                  x="310"
                  y="48"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill="white"
                >
                  E-INVOICE IRN ✓
                </text>
              </motion.g>
            </DraftFade>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={284}
                width={168}
                height={110}
                stroke={palette.line}
                delay={0.65}
                isActive={active}
              />
              <DraftFade delay={0.92} isActive={active}>
                <text
                  x="48"
                  y="306"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  RECEIVABLE AGING
                </text>
                <motion.rect
                  x="48"
                  y="320"
                  height="10"
                  rx="5"
                  fill={palette.accent}
                  initial={{ width: 0 }}
                  animate={{ width: active ? 108 : 0 }}
                  transition={{
                    duration: 0.55,
                    delay: active ? 0.98 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <motion.rect
                  x="48"
                  y="338"
                  height="10"
                  rx="5"
                  fill={palette.line}
                  initial={{ width: 0 }}
                  animate={{ width: active ? 76 : 0 }}
                  transition={{
                    duration: 0.5,
                    delay: active ? 1.06 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <motion.rect
                  x="48"
                  y="356"
                  height="10"
                  rx="5"
                  fill={palette.soft}
                  initial={{ width: 0 }}
                  animate={{ width: active ? 48 : 0 }}
                  transition={{
                    duration: 0.45,
                    delay: active ? 1.14 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <text x="166" y="328" fontSize="8" fontWeight="700" fill={palette.ink}>
                  30D
                </text>
                <text x="134" y="346" fontSize="8" fontWeight="700" fill={palette.ink}>
                  60D
                </text>
                <text x="106" y="364" fontSize="8" fontWeight="700" fill={palette.ink}>
                  90D
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={234}
                y={296}
                width={154}
                height={98}
                stroke={palette.line}
                delay={0.8}
                isActive={active}
              />
              <DraftFade delay={1.08} isActive={active}>
                <text
                  x="250"
                  y="318"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  GODOWN STOCK
                </text>
                <rect
                  x="250"
                  y="330"
                  width="56"
                  height="24"
                  rx="6"
                  fill={palette.tint}
                  stroke={palette.line}
                />
                <rect
                  x="314"
                  y="330"
                  width="58"
                  height="24"
                  rx="6"
                  fill={palette.tint}
                  stroke={palette.line}
                />
                <text
                  x="278"
                  y="345"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.ink}
                >
                  SQ.FT
                </text>
                <text
                  x="343"
                  y="345"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.ink}
                >
                  BOXES
                </text>
                <circle cx="256" cy="374" r="4" fill={palette.accent} />
                <text
                  x="266"
                  y="377"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.accent}
                >
                  AUTO REORDER ACTIVE
                </text>
              </DraftFade>
            </g>
          </>
        )}

        {/* ===============================================================
            C. TRANSPORT & LOGISTICS FLEETS (Scratch-to-Complete)
           =============================================================== */}
        {variant === "transport" && (
          <>
            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={36}
                width={144}
                height={138}
                stroke={palette.line}
                delay={0.15}
                isActive={active}
              />
              <DraftFade delay={0.45} isActive={active}>
                <text
                  x="48"
                  y="58"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  TRIP #TS-88
                </text>
                <circle cx="56" cy="82" r="5" fill={palette.accent} />
              </DraftFade>
              <DraftPath
                d="M64 82H144"
                stroke={palette.accent}
                strokeWidth={1.8}
                strokeDasharray="3 4"
                delay={0.55}
                duration={0.45}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <circle
                  cx="152"
                  cy="82"
                  r="5"
                  fill="white"
                  stroke={palette.accent}
                  strokeWidth="2"
                />
                <rect
                  x="48"
                  y="102"
                  width="112"
                  height="26"
                  rx="8"
                  fill={palette.tint}
                  stroke={palette.line}
                />
                <text
                  x="104"
                  y="118"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1"
                  fill={palette.ink}
                >
                  RJ-14-GA-8821
                </text>
                <text
                  x="104"
                  y="150"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.accent}
                >
                  DRIVER ASSIGNED ✓
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={216}
                y={66}
                width={172}
                height={160}
                stroke={palette.line}
                delay={0.35}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <text
                  x="234"
                  y="90"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.3"
                  fill={palette.accent}
                >
                  FREIGHT • 22T
                </text>
              </DraftFade>
              <DraftPath
                d="M234 112H316M234 128H298"
                stroke={palette.soft}
                strokeWidth={4}
                delay={0.74}
                duration={0.4}
                isActive={active}
              />
              <DraftPath
                d="M332 112H368M336 128H368"
                stroke={palette.line}
                strokeWidth={3.5}
                delay={0.8}
                duration={0.35}
                isActive={active}
              />
              <DraftFade delay={0.88} isActive={active}>
                <rect
                  x="234"
                  y="148"
                  width="138"
                  height="56"
                  rx="10"
                  fill={palette.tint}
                  stroke={palette.accent}
                  strokeWidth="1.4"
                />
                <text
                  x="246"
                  y="168"
                  fontSize="8"
                  fontWeight="700"
                  letterSpacing="1.1"
                  fill={palette.accent}
                >
                  GROSS FREIGHT
                </text>
                <text
                  x="246"
                  y="189"
                  fontSize="14"
                  fontWeight="800"
                  fill={palette.ink}
                >
                  ₹51,500.00
                </text>
              </DraftFade>
            </g>

            <DraftFade delay={1.05} yOffset={-6} isActive={active}>
              <motion.g {...(!reduceMotion ? floatSlow : {})}>
                <rect
                  x="236"
                  y="32"
                  width="136"
                  height="26"
                  rx="13"
                  fill={palette.ink}
                />
                <circle cx="252" cy="45" r="3.5" fill="#FBBF24" />
                <text
                  x="310"
                  y="48"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill="white"
                >
                  E-WAY &amp; LR READY
                </text>
              </motion.g>
            </DraftFade>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={276}
                width={154}
                height={118}
                stroke={palette.line}
                delay={0.6}
                isActive={active}
              />
              <DraftFade delay={0.88} isActive={active}>
                <text
                  x="48"
                  y="298"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  TRIP EXPENSES
                </text>
              </DraftFade>
              <DraftPath
                d="M48 318H112M48 336H98"
                stroke={palette.soft}
                strokeWidth={4}
                delay={0.94}
                duration={0.35}
                isActive={active}
              />
              <DraftFade delay={1.02} isActive={active}>
                <rect
                  x="48"
                  y="352"
                  width="122"
                  height="26"
                  rx="8"
                  fill={palette.soft}
                />
                <text
                  x="109"
                  y="368"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.ink}
                >
                  NET +₹29,850
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={220}
                y={282}
                width={168}
                height={112}
                stroke={palette.line}
                delay={0.8}
                isActive={active}
              />
              <DraftFade delay={1.08} isActive={active}>
                <text
                  x="238"
                  y="304"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  GST TRIP INVOICE
                </text>
                <rect
                  x="238"
                  y="318"
                  width="132"
                  height="26"
                  rx="8"
                  fill={palette.tint}
                  stroke={palette.line}
                />
                <text
                  x="304"
                  y="334"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.ink}
                >
                  E-WAY #3810-9482
                </text>
                <text
                  x="304"
                  y="368"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={palette.accent}
                >
                  RCM 5% POSTED ✓
                </text>
              </DraftFade>
            </g>
          </>
        )}

        {/* ===============================================================
            D. AGENCIES & CONSULTANTS (Scratch-to-Complete)
           =============================================================== */}
        {variant === "agency" && (
          <>
            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={36}
                width={144}
                height={144}
                stroke={palette.line}
                delay={0.15}
                isActive={active}
              />
              <DraftFade delay={0.45} isActive={active}>
                <text
                  x="48"
                  y="58"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  SAC 9987
                </text>
              </DraftFade>
              <DraftPath
                d="M104 76A22 22 0 1 1 103.9 76"
                stroke={palette.accent}
                strokeWidth={1.6}
                fill={palette.tint}
                delay={0.5}
                duration={0.55}
                isActive={active}
              />
              <DraftPath
                d="M104 88V98L112 103"
                stroke={palette.ink}
                strokeWidth={1.8}
                delay={0.72}
                duration={0.35}
                isActive={active}
              />
              <DraftFade delay={0.8} isActive={active}>
                <rect
                  x="48"
                  y="136"
                  width="112"
                  height="26"
                  rx="13"
                  fill={palette.soft}
                />
                <rect
                  x="51"
                  y="139"
                  width="54"
                  height="20"
                  rx="10"
                  fill={palette.accent}
                />
                <text
                  x="78"
                  y="152"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="700"
                  fill="white"
                >
                  FIXED
                </text>
                <text
                  x="132"
                  y="152"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="700"
                  fill={palette.accent}
                >
                  HOURLY
                </text>
              </DraftFade>
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={216}
                y={66}
                width={172}
                height={180}
                stroke={palette.line}
                delay={0.35}
                isActive={active}
              />
              <DraftFade delay={0.68} isActive={active}>
                <text
                  x="234"
                  y="90"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.3"
                  fill={palette.accent}
                >
                  HYBRID INVOICE
                </text>
              </DraftFade>
              <DraftPath
                d="M234 112H312M234 128H296"
                stroke={palette.soft}
                strokeWidth={4}
                delay={0.74}
                duration={0.4}
                isActive={active}
              />
              <DraftPath
                d="M328 112H368M334 128H368"
                stroke={palette.line}
                strokeWidth={3.5}
                delay={0.8}
                duration={0.35}
                isActive={active}
              />
              <DraftFade delay={0.88} isActive={active}>
                <rect
                  x="234"
                  y="150"
                  width="52"
                  height="52"
                  rx="8"
                  fill={palette.tint}
                  stroke={palette.accent}
                  strokeWidth="1.4"
                />
                <rect
                  x="242"
                  y="158"
                  width="12"
                  height="12"
                  rx="2"
                  fill={palette.ink}
                />
                <rect
                  x="266"
                  y="158"
                  width="12"
                  height="12"
                  rx="2"
                  fill={palette.ink}
                />
                <rect
                  x="242"
                  y="182"
                  width="12"
                  height="12"
                  rx="2"
                  fill={palette.ink}
                />
                <rect
                  x="260"
                  y="176"
                  width="12"
                  height="12"
                  rx="2"
                  fill={palette.accent}
                />

                <rect
                  x="296"
                  y="150"
                  width="76"
                  height="52"
                  rx="8"
                  fill={palette.soft}
                />
                <text
                  x="334"
                  y="171"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="700"
                  fill={palette.accent}
                >
                  18% IGST
                </text>
                <text
                  x="334"
                  y="189"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={palette.ink}
                >
                  ₹67,260
                </text>
              </DraftFade>
            </g>

            <DraftFade delay={1.05} yOffset={-6} isActive={active}>
              <motion.g {...(!reduceMotion ? floatSlow : {})}>
                <rect
                  x="236"
                  y="32"
                  width="136"
                  height="26"
                  rx="13"
                  fill={palette.ink}
                />
                <circle cx="252" cy="45" r="3.5" fill="#60A5FA" />
                <text
                  x="310"
                  y="48"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill="white"
                >
                  AUTO RETAINER ✓
                </text>
              </motion.g>
            </DraftFade>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={32}
                y={282}
                width={154}
                height={112}
                stroke={palette.line}
                delay={0.65}
                isActive={active}
              />
              <DraftFade delay={0.92} isActive={active}>
                <text
                  x="48"
                  y="304"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  CLIENT KHATA
                </text>
                <circle cx="54" cy="328" r="4.5" fill={palette.accent} />
                <circle cx="54" cy="350" r="4.5" fill={palette.accent} />
                <circle
                  cx="54"
                  cy="372"
                  r="4.5"
                  fill="white"
                  stroke={palette.accent}
                  strokeWidth="1.8"
                />
              </DraftFade>
              <DraftPath
                d="M68 328H146M68 350H134"
                stroke={palette.soft}
                strokeWidth={4}
                delay={0.98}
                duration={0.4}
                isActive={active}
              />
              <DraftPath
                d="M68 372H122"
                stroke={palette.line}
                strokeWidth={4}
                delay={1.05}
                duration={0.35}
                isActive={active}
              />
            </g>

            <g filter={`url(#${uid}-card-shadow)`}>
              <DraftCard
                x={220}
                y={286}
                width={168}
                height={108}
                stroke={palette.line}
                delay={0.8}
                isActive={active}
              />
              <DraftFade delay={1.05} isActive={active}>
                <text
                  x="238"
                  y="308"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fill={palette.accent}
                >
                  GSTR-1 &amp; 3B
                </text>
                <motion.rect
                  x="242"
                  width="18"
                  rx="4"
                  fill={palette.soft}
                  initial={{ y: 368, height: 0 }}
                  animate={{
                    y: active ? 346 : 368,
                    height: active ? 22 : 0,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: active ? 1.08 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <motion.rect
                  x="272"
                  width="18"
                  rx="4"
                  fill={palette.line}
                  initial={{ y: 368, height: 0 }}
                  animate={{
                    y: active ? 334 : 368,
                    height: active ? 34 : 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: active ? 1.15 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <motion.rect
                  x="302"
                  width="18"
                  rx="4"
                  fill={palette.soft}
                  initial={{ y: 368, height: 0 }}
                  animate={{
                    y: active ? 340 : 368,
                    height: active ? 28 : 0,
                  }}
                  transition={{
                    duration: 0.48,
                    delay: active ? 1.22 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <motion.rect
                  x="332"
                  width="18"
                  rx="4"
                  fill={palette.accent}
                  initial={{ y: 368, height: 0 }}
                  animate={{
                    y: active ? 320 : 368,
                    height: active ? 48 : 0,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: active ? 1.28 : 0,
                    ease: DRAFT_EASE,
                  }}
                />
                <text
                  x="304"
                  y="384"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="700"
                  letterSpacing="1"
                  fill={palette.accent}
                >
                  CA AUDIT READY ✓
                </text>
              </DraftFade>
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

const TOP_OFFSET = 96;
const STACK_GAP = 18;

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
  const cardRef = useRef<HTMLElement>(null);

  // Card 0 triggers as soon as it enters the viewport;
  // Cards 1..N trigger right when scroll progress brings that specific card up into view.
  const isFirstInView = useInView(cardRef, { once: true, amount: 0.25 });
  const [isRevealed, setIsRevealed] = useState(false);

  const revealThreshold = index === 0 ? 0 : (index - 0.55) / total;

  useMotionValueEvent(progress, "change", (latest) => {
    if (!isRevealed && index > 0 && latest >= revealThreshold) {
      setIsRevealed(true);
    }
  });

  const isSchematicActive = index === 0 ? isFirstInView : isRevealed;

  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.04],
  );
  const Icon = item.icon;

  return (
    <motion.article
      ref={cardRef}
      id={item.id}
      aria-labelledby={`${item.id}-heading`}
      style={{
        top: TOP_OFFSET + index * STACK_GAP,
        scale: reduceMotion ? 1 : scale,
      }}
      className={`sticky grid min-h-[440px] origin-top grid-rows-[auto_1fr] overflow-hidden rounded-[2rem] border border-black/5 shadow-[0_-8px_40px_-12px_rgba(30,10,80,0.18)] md:h-[min(470px,calc(100dvh-160px))] md:grid-cols-2 md:grid-rows-1 ${item.theme}`}
    >
      {/* Left Column */}
      <div className="flex flex-col justify-between gap-5 p-6 sm:p-9 lg:p-10">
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

      {/* Right Column */}
      <div className="relative min-h-[260px] p-3 sm:p-4 md:min-h-0">
        <IndustryArchitecturalSchematic
          variant={item.variant}
          isActive={isSchematicActive}
        />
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