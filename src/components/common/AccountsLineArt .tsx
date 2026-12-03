"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const LINE = "#b5aeec"; // main line colour
const SOFT = "#e1def7"; // background grid / details
const ACCENT = "#6A5CD8"; // highlight marker
const TEXT = "#6A5CD8"; // labels
const HIGHLIGHT = "#6A5CD8"; // active node

export type NodeId = "invoice" | "reports" | "accounts" | "payments" | "stock";

// Each path is drawn in the direction the data travels
const FLOWS = [
  { d: "M200 98H214Q224 98 224 88V83H234", delay: 0 }, // Invoice to Reports
  { d: "M370 142V190", delay: 0.9 }, // Reports to Accounts
  { d: "M270 330H240Q222 330 222 348V356", delay: 1.8 }, // Accounts to Payments
  { d: "M85 290V340", delay: 0.4 }, // Invoice to Stock
  { d: "M138 385H180", delay: 1.3 }, // Stock to Payments
];

const float = {
  animate: { y: [-3, 3] },
  transition: {
    duration: 2, // 4s for a full up and down cycle
    ease: "easeInOut" as const,
    repeat: Infinity,
    repeatType: "mirror" as const,
  },
};

export default function AccountsLineArt({
  className = "",
  activeNodes = [],
}: {
  className?: string;
  activeNodes?: NodeId[];
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const svgGlowRef = useRef<SVGRadialGradientElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(165);
  const rawY = useMotionValue(170);
  const glowX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.5 });
  const glowY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.5 });

  const cursorGlowBg = useMotionTemplate`radial-gradient(220px circle at ${glowX}px ${glowY}px, rgba(139, 119, 255, 0.34), rgba(106, 92, 216, 0.14) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rawX.set(x);
    rawY.set(y);

    if (svgGlowRef.current && rect.width > 0 && rect.height > 0) {
      const svgX = (x / rect.width) * 420;
      const svgY = (y / rect.height) * 430;
      svgGlowRef.current.setAttribute("cx", svgX.toFixed(1));
      svgGlowRef.current.setAttribute("cy", svgY.toFixed(1));
    }
  };

  const isActive = (id: NodeId) => activeNodes.includes(id);

  const nodeProps = (id: NodeId) => ({
    stroke: isActive(id) ? HIGHLIGHT : LINE,
    strokeWidth: 2,
    style: {
      transition: "stroke 0.35s ease, filter 0.35s ease",
      filter: isActive(id)
        ? "drop-shadow(0 0 6px rgba(106, 92, 216, 0.55))"
        : "drop-shadow(0 0 0 rgba(106, 92, 216, 0))",
    },
  });

  const labelProps = (id: NodeId) => ({
    fill: isActive(id) ? HIGHLIGHT : TEXT,
    style: { transition: "fill 0.35s ease" },
  });

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* Interactive Cursor Lens (140px blurred radial purple glow scoped to the schematic) */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background: cursorGlowBg,
            filter: "blur(140px)",
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      )}

      <svg
        viewBox="0 0 420 430"
        className="relative z-10 h-auto w-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label="Line drawing of an invoice, calculator, sales report, stock box and coins"
      >
        <defs>
          <radialGradient id="acc-fade" cx="50%" cy="50%" r="55%">
            <stop offset="55%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </radialGradient>
          <mask id="acc-mask">
            <rect width="420" height="430" fill="url(#acc-fade)" />
          </mask>

          <radialGradient
            ref={svgGlowRef}
            id="acc-cursor-reveal"
            gradientUnits="userSpaceOnUse"
            cx="210"
            cy="215"
            r="115"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="55%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>
          <mask id="acc-cursor-mask">
            <rect width="420" height="430" fill="url(#acc-cursor-reveal)" />
          </mask>
        </defs>

        {/* Ledger-style background grid */}
        <g mask="url(#acc-mask)" stroke={SOFT} strokeWidth="1">
          <path d="M0 35H420M0 75H420M0 115H420M0 155H420M0 195H420M0 235H420M0 275H420M0 315H420M0 355H420M0 395H420" />
          <path d="M30 0V430M120 0V430M215 0V430M255 0V430M310 0V430M405 0V430" />
        </g>

        {/* Cursor-illuminated blueprint grid & routes */}
        {!reduceMotion && (
          <g
            mask="url(#acc-cursor-mask)"
            style={{
              opacity: isHovered ? 1 : 0,
              transition: "opacity 0.25s ease",
            }}
          >
            <g stroke="#8B77FF" strokeOpacity="0.45" strokeWidth="1.25">
              <path d="M0 35H420M0 75H420M0 115H420M0 155H420M0 195H420M0 235H420M0 275H420M0 315H420M0 355H420M0 395H420" />
              <path d="M30 0V430M120 0V430M215 0V430M255 0V430M310 0V430M405 0V430" />
            </g>
            <g stroke="#8B77FF" strokeWidth="2.4" strokeDasharray="4 6">
              {FLOWS.map((flow) => (
                <path key={`glow-${flow.d}`} d={flow.d} />
              ))}
            </g>
          </g>
        )}

        {/* Connecting routes */}
        <g stroke={LINE} strokeWidth="2" strokeDasharray="4 6">
          {FLOWS.map((flow) => (
            <path key={flow.d} d={flow.d} />
          ))}
        </g>

        {/* Data flow pulses */}
        {!reduceMotion && (
          <g
            stroke={HIGHLIGHT}
            strokeWidth="3"
            style={{ filter: "drop-shadow(0 0 4px rgba(106, 92, 216, 0.9))" }}
          >
            {FLOWS.map((flow) => (
              <path
                key={flow.d}
                d={flow.d}
                pathLength={100}
                strokeDasharray="24 200"
                strokeDashoffset="24"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="24;-100;-100"
                  keyTimes="0;0.7;1"
                  dur="2.6s"
                  begin={`${flow.delay}s`}
                  repeatCount="indefinite"
                />
              </path>
            ))}
          </g>
        )}

        {/* Live Schematic Data Packets (glowing dots traveling along dashed routes) */}
        {!reduceMotion && (
          <g
            style={{ filter: "drop-shadow(0 0 6px rgba(139, 119, 255, 0.95))" }}
          >
            {FLOWS.map((flow) => (
              <g key={`packet-${flow.d}`}>
                <circle r="5.5" fill="rgba(139, 119, 255, 0.28)" stroke="none">
                  <animateMotion
                    dur="2.6s"
                    begin={`${flow.delay}s`}
                    repeatCount="indefinite"
                    path={flow.d}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0;0"
                    keyTimes="0;0.1;0.6;0.72;1"
                    dur="2.6s"
                    begin={`${flow.delay}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  r="2.6"
                  fill="#8B77FF"
                  stroke="white"
                  strokeWidth="0.75"
                >
                  <animateMotion
                    dur="2.6s"
                    begin={`${flow.delay}s`}
                    repeatCount="indefinite"
                    path={flow.d}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0;0"
                    keyTimes="0;0.1;0.6;0.72;1"
                    dur="2.6s"
                    begin={`${flow.delay}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            ))}
          </g>
        )}

        {/* Invoice */}
        <g {...nodeProps("invoice")}>
          <path
            d="M50 55H170L200 85V280Q200 290 190 290H50Q40 290 40 280V65Q40 55 50 55Z"
            fill="white"
          />
          <path d="M170 55V75Q170 85 180 85H200" />
          <path d="M58 108H128M58 122H108" stroke={SOFT} strokeWidth="5" />
          <rect x="58" y="142" width="124" height="94" rx="4" />
          <path d="M58 164H182M58 188H182M58 212H182M140 142V236" />
          <path
            d="M68 176H118M68 200H104M68 224H124M150 176H170M150 200H170M150 224H170"
            stroke={SOFT}
            strokeWidth="4"
          />
          <path d="M110 262H134" stroke={SOFT} strokeWidth="5" />
          <rect x="142" y="250" width="40" height="24" rx="5" />
        </g>
        <text
          x="58"
          y="90"
          fontSize="15"
          fontWeight="600"
          letterSpacing="1.5"
          {...labelProps("invoice")}
        >
          INVOICE
        </text>

        {/* Sales report (floats) */}
        <motion.g {...float}>
          <g {...nodeProps("reports")}>
            <rect
              x="234"
              y="30"
              width="164"
              height="112"
              rx="10"
              fill="white"
            />
            <path d="M250 124H382" />
            <path d="M258 124V104H274V124M290 124V92H306V124M322 124V98H338V124M354 124V76H370V124" />
            <path
              d="M258 88L292 70L324 78L368 50M356 50H368V62"
              stroke={ACCENT}
            />
          </g>
          <text
            x="248"
            y="50"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.5"
            {...labelProps("reports")}
          >
            REPORTS
          </text>
        </motion.g>

        {/* Calculator */}
        <g {...nodeProps("accounts")}>
          <rect x="270" y="190" width="122" height="172" rx="14" fill="white" />
          <rect x="284" y="204" width="94" height="34" rx="6" />
          <path d="M340 221H366" stroke={ACCENT} strokeWidth="3" />
          {[252, 278, 304, 330].map((y) =>
            [284, 318, 352].map((x) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="26"
                height="18"
                rx="5"
              />
            )),
          )}
        </g>

        {/* Coins */}
        <g {...nodeProps("payments")} fill="white">
          <path d="M184 396V406C184 418 232 418 232 406V396" />
          <path d="M184 386V396C184 408 232 408 232 396V386" />
          <path d="M184 376V386C184 398 232 398 232 386V376" />
          <ellipse cx="208" cy="376" rx="24" ry="9" />
        </g>

        {/* Stock box */}
        <g {...nodeProps("stock")} fill="white">
          <path d="M85 340L130 360V398L85 418L40 398V360Z" />
          <path
            d="M40 360L85 380L130 360M85 380V418M62 350L108 370V384"
            fill="none"
          />
        </g>

        {/* Rupee marker (floats above its shadow) */}
        <ellipse cx="236" cy="219" rx="9" ry="3" fill={SOFT} />
        <motion.g {...float}>
          <path
            d="M236 214C229 202 216 193 216 178a20 20 0 0 1 40 0C256 193 243 202 236 214Z"
            fill={ACCENT}
          />
          <circle cx="236" cy="178" r="12" fill="white" />
          <path
            d="M231 172H242M231 176.5H242M234 172C241 172 241 181 233 181L240 186"
            stroke={ACCENT}
            strokeWidth="1.8"
          />
        </motion.g>

        {/* Rupee on invoice total and coin */}
        <path
          d="M156 256H168M156 260H168M159 256C167 256 167 265 158 265L165 270"
          stroke={ACCENT}
          strokeWidth="1.8"
        />

        {/* Labels */}
        <g fontSize="10" fontWeight="600" letterSpacing="1.5">
          <text x="331" y="379" textAnchor="middle" {...labelProps("accounts")}>
            ACCOUNTS
          </text>
          <text x="248" y="410" {...labelProps("payments")}>
            PAYMENTS
          </text>
          <text
            x="85"
            y="329"
            textAnchor="middle"
            stroke="#f4f5f7"
            strokeWidth="6"
            paintOrder="stroke"
            {...labelProps("stock")}
          >
            STOCK
          </text>
        </g>
      </svg>
    </div>
  );
}
