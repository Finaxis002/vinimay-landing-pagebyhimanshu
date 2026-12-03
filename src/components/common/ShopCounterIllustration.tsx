"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export function ShopCounterIllustration({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const beamId = `${uid}-beam`;
  const lampId = `${uid}-lamp`;
  const clipId = `${uid}-clip`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // lamp swing
      gsap.fromTo(
        ".sc-lamp",
        { rotation: -2.5, svgOrigin: "260 0" },
        {
          rotation: 2.5,
          svgOrigin: "260 0",
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        },
      );

      // breathing + head bob
      gsap.to(".sc-person", {
        y: -2,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".sc-head", {
        y: -1.5,
        rotation: 1.2,
        transformOrigin: "50% 100%",
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // blink
      gsap
        .timeline({ repeat: -1, repeatDelay: 2.8 })
        .to(".sc-eye", {
          scaleY: 0.1,
          transformOrigin: "50% 50%",
          duration: 0.07,
          yoyo: true,
          repeat: 1,
        });

      // scanner
      gsap.to(".sc-beam", {
        opacity: 0.25,
        duration: 0.18,
        yoyo: true,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".sc-scanner", {
        x: -3,
        duration: 0.9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // receipt printing
      gsap.fromTo(
        ".sc-receipt",
        { y: 44 },
        {
          y: -6,
          duration: 1.8,
          ease: "power1.out",
          repeat: -1,
          repeatDelay: 1.6,
        },
      );

      // floating amount
      gsap.set(".sc-plus", { opacity: 0 });
      gsap
        .timeline({ repeat: -1, repeatDelay: 1 })
        .fromTo(
          ".sc-plus",
          { y: 0, opacity: 0 },
          { y: -18, opacity: 1, duration: 0.5, ease: "power1.out" },
        )
        .to(".sc-plus", {
          y: -34,
          opacity: 0,
          duration: 0.9,
          ease: "power1.in",
        });

      // paid badge
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(
          ".sc-paid",
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.2)" },
        )
        .to(".sc-paid", {
          y: -5,
          duration: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: 1,
        })
        .to(".sc-paid", { opacity: 0, scale: 0.8, duration: 0.4 });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={cn("relative mx-auto w-full max-w-[540px]", className)}
    >
      <svg
        viewBox="0 0 520 440"
        className="w-full"
        role="img"
        aria-label="A shopkeeper scanning items at a Vinimay POS counter"
      >
        <defs>
          <linearGradient id={beamId} x1="1" x2="0">
            <stop offset="0" stopColor="#ff3b3b" stopOpacity=".95" />
            <stop offset="1" stopColor="#ff3b3b" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={lampId} cx=".5" cy="0">
            <stop offset="0" stopColor="#ffd27a" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </radialGradient>
          <clipPath id={clipId}>
            <rect x="8" y="8" width="504" height="424" rx="40" />
          </clipPath>
        </defs>

        <rect x="8" y="8" width="504" height="424" rx="40" fill="#ECE8F7" />

        <g clipPath={`url(#${clipId})`}>
          <circle cx="260" cy="210" r="175" fill="#fff" opacity=".35" />

          {/* shelves */}
          <g fill="#8B68E8" opacity=".55">
            <rect x="30" y="122" width="190" height="8" rx="4" />
            <rect x="300" y="122" width="190" height="8" rx="4" />
            <rect x="30" y="200" width="150" height="8" rx="4" />
            <rect x="340" y="200" width="150" height="8" rx="4" />
          </g>

          {/* top-left items */}
          <rect
            x="50"
            y="86"
            width="30"
            height="36"
            rx="7"
            fill="#6B4FBB"
            opacity=".8"
          />
          <rect x="53" y="79" width="24" height="9" rx="3" fill="#3b2d78" />
          <rect x="92" y="78" width="18" height="44" rx="7" fill="#ff7a59" />
          <rect x="97" y="66" width="8" height="14" rx="2" fill="#d85a3b" />
          <rect x="122" y="94" width="38" height="28" rx="5" fill="#f3c64a" />
          <rect
            x="122"
            y="104"
            width="38"
            height="5"
            fill="#fff"
            opacity=".4"
          />
          <rect
            x="170"
            y="88"
            width="30"
            height="34"
            rx="7"
            fill="#46b36b"
            opacity=".85"
          />
          <rect x="173" y="81" width="24" height="9" rx="3" fill="#2d8450" />

          {/* top-right items + plant */}
          <rect x="316" y="92" width="36" height="30" rx="5" fill="#8B68E8" />
          <rect
            x="316"
            y="103"
            width="36"
            height="5"
            fill="#fff"
            opacity=".4"
          />
          <rect x="362" y="80" width="20" height="42" rx="7" fill="#46b36b" />
          <rect x="368" y="68" width="8" height="14" rx="2" fill="#2d8450" />
          <rect
            x="392"
            y="96"
            width="30"
            height="26"
            rx="5"
            fill="#ff7a59"
            opacity=".9"
          />
          <path d="M436 122h30l-4-22h-22z" fill="#d98a5f" />
          <ellipse cx="451" cy="92" rx="8" ry="14" fill="#46b36b" />
          <ellipse
            cx="440"
            cy="98"
            rx="6"
            ry="11"
            fill="#2d8450"
            transform="rotate(-25 440 98)"
          />
          <ellipse
            cx="462"
            cy="98"
            rx="6"
            ry="11"
            fill="#2d8450"
            transform="rotate(25 462 98)"
          />

          {/* second shelf items */}
          <rect
            x="48"
            y="170"
            width="24"
            height="30"
            rx="4"
            fill="#6B4FBB"
            opacity=".7"
          />
          <rect x="78" y="164" width="24" height="36" rx="4" fill="#f3c64a" />
          <rect
            x="108"
            y="176"
            width="26"
            height="24"
            rx="4"
            fill="#ff7a59"
            opacity=".85"
          />
          <rect x="140" y="170" width="28" height="30" rx="4" fill="#8B68E8" />
          <rect
            x="356"
            y="166"
            width="30"
            height="34"
            rx="4"
            fill="#46b36b"
            opacity=".85"
          />
          <rect
            x="394"
            y="176"
            width="26"
            height="24"
            rx="4"
            fill="#6B4FBB"
            opacity=".7"
          />
          <rect x="428" y="168" width="32" height="32" rx="4" fill="#f3c64a" />

          {/* pendant lamp */}
          <g className="sc-lamp">
            <line
              x1="260"
              y1="0"
              x2="260"
              y2="44"
              stroke="#2b2238"
              strokeWidth="3"
            />
            <path d="M232 70a28 28 0 0156 0z" fill="#ff7a59" />
            <rect x="254" y="40" width="12" height="8" rx="2" fill="#2b2238" />
            <ellipse cx="260" cy="72" rx="9" ry="4" fill="#ffe7a8" />
            <path d="M236 72L180 190h160L284 72z" fill={`url(#${lampId})`} />
          </g>

          {/* shopkeeper */}
          <g className="sc-person">
            <rect
              x="180"
              y="218"
              width="100"
              height="140"
              rx="38"
              fill="#6B4FBB"
            />
            <rect
              x="197"
              y="244"
              width="66"
              height="110"
              rx="14"
              fill="#fff"
              opacity=".93"
            />
            <rect
              x="209"
              y="300"
              width="42"
              height="22"
              rx="5"
              fill="#ECE8F7"
            />
            <circle cx="230" cy="268" r="10.5" fill="#ECE8F7" />
            <image
              href="/vinimay_v_logo.png"
              x="223"
              y="261.5"
              width="14"
              height="14"
              preserveAspectRatio="xMidYMid meet"
            />
            <rect
              x="219"
              y="196"
              width="22"
              height="26"
              rx="8"
              fill="#dca67f"
            />
            <g className="sc-head">
              <ellipse cx="195" cy="174" rx="6" ry="8" fill="#f1c19b" />
              <ellipse cx="265" cy="174" rx="6" ry="8" fill="#f1c19b" />
              <circle cx="230" cy="170" r="36" fill="#f1c19b" />
              <path
                d="M193 166a37 37 0 0174 0c-8-12-20-20-37-20s-29 8-37 20z"
                fill="#2b2238"
              />
              <circle cx="262" cy="144" r="9" fill="#2b2238" />
              <ellipse
                className="sc-eye"
                cx="217"
                cy="174"
                rx="3.2"
                ry="4"
                fill="#2b2238"
              />
              <ellipse
                className="sc-eye"
                cx="243"
                cy="174"
                rx="3.2"
                ry="4"
                fill="#2b2238"
              />
              <circle cx="208" cy="184" r="5" fill="#ff8fa3" opacity=".45" />
              <circle cx="252" cy="184" r="5" fill="#ff8fa3" opacity=".45" />
              <path
                d="M222 187q8 8 16 0"
                stroke="#2b2238"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* left arm + scanner */}
          <path
            d="M192 242Q150 258 136 286"
            stroke="#6B4FBB"
            strokeWidth="24"
            fill="none"
            strokeLinecap="round"
          />
          <g className="sc-scanner">
            <rect
              x="106"
              y="266"
              width="44"
              height="18"
              rx="7"
              fill="#2b2238"
            />
            <rect
              x="124"
              y="280"
              width="13"
              height="20"
              rx="5"
              fill="#2b2238"
            />
            <rect x="104" y="271" width="6" height="8" rx="2" fill="#ff3b3b" />
            <rect
              className="sc-beam"
              x="62"
              y="274"
              width="44"
              height="4"
              rx="2"
              fill={`url(#${beamId})`}
            />
          </g>
          <circle cx="136" cy="288" r="12" fill="#f1c19b" />

          {/* basket */}
          <circle cx="52" cy="266" r="10" fill="#e5484d" />
          <circle cx="70" cy="262" r="11" fill="#ff9f43" />
          <circle cx="86" cy="267" r="9" fill="#46b36b" />
          <path d="M36 270h64l-7 32H43z" fill="#d9a066" />
          <path d="M40 280h56M42 290h52" stroke="#b9824a" strokeWidth="2" />

          {/* tablet */}
          <rect x="344" y="296" width="18" height="10" fill="#2b2238" />
          <rect
            x="314"
            y="214"
            width="112"
            height="82"
            rx="11"
            fill="#2b2238"
          />
          <rect x="321" y="221" width="98" height="68" rx="6" fill="#fff" />
          <rect x="327" y="227" width="34" height="6" rx="3" fill="#6B4FBB" />
          <g fill="#ddd8ea">
            <rect x="327" y="239" width="52" height="4" rx="2" />
            <rect x="327" y="248" width="44" height="4" rx="2" />
            <rect x="327" y="257" width="50" height="4" rx="2" />
          </g>
          <g fill="#6B4FBB" opacity=".7">
            <rect x="388" y="239" width="22" height="4" rx="2" />
            <rect x="392" y="248" width="18" height="4" rx="2" />
            <rect x="390" y="257" width="20" height="4" rx="2" />
          </g>
          <rect
            x="327"
            y="268"
            width="52"
            height="15"
            rx="7.5"
            fill="#6B4FBB"
          />
          <text
            x="353"
            y="279"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#fff"
          >
            ₹1,240
          </text>
          <circle cx="398" cy="276" r="9" fill="#1f9d63" />
          <path
            d="M393.5 276l3 3 5-6"
            stroke="#fff"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* right arm */}
          <path
            d="M268 244Q304 258 326 284"
            stroke="#6B4FBB"
            strokeWidth="24"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="329" cy="288" r="12" fill="#f1c19b" />

          {/* receipt + printer */}
          <g className="sc-receipt">
            <rect x="444" y="206" width="30" height="76" rx="3" fill="#fff" />
            <g stroke="#cfc9e0" strokeWidth="3" strokeLinecap="round">
              <path d="M450 216h18M450 226h14M450 236h18M450 246h10" />
            </g>
            <circle cx="459" cy="266" r="5" fill="#1f9d63" opacity=".8" />
          </g>
          <rect x="434" y="276" width="50" height="26" rx="7" fill="#2b2238" />
          <rect x="442" y="281" width="34" height="4" rx="2" fill="#6B4FBB" />

          {/* counter */}
          <rect
            x="14"
            y="300"
            width="492"
            height="14"
            rx="7"
            fill="#fff"
            opacity=".95"
          />
          <rect
            x="14"
            y="308"
            width="492"
            height="130"
            rx="22"
            fill="#6B4FBB"
          />
          <g stroke="#fff" opacity=".12" strokeWidth="2">
            <path d="M110 322v110M205 322v110M300 322v110M395 322v110" />
          </g>
          <circle cx="260" cy="362" r="27" fill="#fff" opacity=".16" />
          <circle cx="260" cy="362" r="23" fill="#fff" opacity=".95" />
          <image
            href="/vinimay_v_logo.png"
            x="244"
            y="347"
            width="32"
            height="32"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* floating amount */}
          <text
            className="sc-plus"
            x="372"
            y="208"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            fill="#1f9d63"
          >
            + ₹1,240
          </text>
        </g>
      </svg>

      <div className="sc-paid absolute right-4 top-4 rounded-full bg-[#1f9d63] px-4 py-2 text-sm font-bold text-white shadow-lg">
        Paid ✓
      </div>
    </div>
  );
}
