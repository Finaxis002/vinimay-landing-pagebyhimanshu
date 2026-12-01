"use client";

import React, { useEffect, useId, useRef } from "react";

type Props = {
  text: string;
  color?: string; // spotlight colour
  radius?: number; // spotlight size (the drawing is 1000 units wide)
  className?: string;
};

export default function WordmarkSpotlight({
  text,
  color = "#6A5CD8",
  radius = 260,
  className = "",
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientRef = useRef<SVGRadialGradientElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const gradientId = `wordmark-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const svg = svgRef.current;
    const gradient = gradientRef.current;
    if (!svg || !gradient) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const current = { x: 500, y: 105 };
    let frame = 0;
    let last = 0;
    let sweep = 0; // position in the automatic left-right sweep

    const tick = (time: number) => {
      const delta = last ? Math.min(time - last, 50) : 16;
      last = time;

      let target = pointer.current;
      if (!target) {
        // No cursor over the word: glide from side to side
        if (!reduceMotion) sweep += delta / 1400;
        target = { x: 500 + Math.sin(sweep) * 420, y: 105 };
      }

      // Ease towards the target so the light trails the cursor smoothly
      const ease = reduceMotion ? 1 : 1 - Math.pow(0.992, delta);
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      gradient.setAttribute("cx", String(current.x));
      gradient.setAttribute("cy", String(current.y));

      frame = requestAnimationFrame(tick);
    };

    // Animate only while the wordmark is on screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const handlePointer = (e: React.PointerEvent) => {
    const box = svgRef.current?.getBoundingClientRect();
    if (!box) return;
    pointer.current = {
      x: ((e.clientX - box.left) / box.width) * 1000,
      y: ((e.clientY - box.top) / box.height) * 210,
    };
  };

  const release = () => {
    pointer.current = null;
  };

  const textProps = {
    x: 500,
    y: 188,
    textAnchor: "middle" as const,
    textLength: 980,
    lengthAdjust: "spacingAndGlyphs" as const,
    fontSize: 230,
    fontWeight: 800,
  };

  return (
    <div
      className={`w-full select-none px-3 sm:px-8 ${className}`}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={release}
      onPointerCancel={release}
    >
      <svg ref={svgRef} viewBox="0 0 1000 210" className="block h-auto w-full" role="img" aria-label={text}>
        <defs>
          <radialGradient
            ref={gradientRef}
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            cx="500"
            cy="105"
            r={radius}
          >
            <stop offset="0%" stopColor={color} stopOpacity="0.45" />
            <stop offset="45%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Outline */}
        <text
          {...textProps}
          aria-hidden="true"
          fill="none"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="stroke-slate-300 dark:stroke-white/20"
        >
          {text}
        </text>
        {/* 2. Background-coloured fill hides overlapping lines inside letters */}
        <text {...textProps} aria-hidden="true" className="fill-[#f4f4f4] dark:fill-[#161415]">
          {text}
        </text>
        {/* 3. Spotlight */}
        <text {...textProps} aria-hidden="true" fill={`url(#${gradientId})`}>
          {text}
        </text>
      </svg>
    </div>
  );
}