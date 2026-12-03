// "use client";

// import React, { useEffect, useRef } from "react";
// import { cn } from "@/lib/utils";

// export interface ScrollThisSectionProps {
//   children: React.ReactNode;
//   className?: string;
//   /** Starting z-index for stacked panels. Defaults to 0 when sticking against parent (1 child or stickLast), otherwise 10. */
//   baseZIndex?: number;
//   /** Z-index increment between consecutive panels (defaults to 10). */
//   zIndexStep?: number;
//   /** Adds a top curtain shadow to covering panels when multiple children are passed (defaults to true). */
//   withCurtainShadow?: boolean;
//   /** Allows the final child in a multi-child stack to also stick while the next external sibling slides over it. */
//   stickLast?: boolean;
// }

// /**
//  * Sticky curtain-reveal wrapper that works with a single section or multiple stacked sections.
//  * Each sticky panel pins when its bottom reaches the viewport bottom (if taller than 100vh) or at top: 0.
//  */
// export default function ScrollThisSection({
//   children,
//   className,
//   baseZIndex,
//   zIndexStep = 10,
//   withCurtainShadow = true,
//   stickLast = false,
// }: ScrollThisSectionProps) {
//   const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const items = React.Children.toArray(children);
//   const count = items.length;
//   const stickAgainstParent = count === 1 || stickLast;
//   const effectiveBaseZ = baseZIndex ?? (stickAgainstParent ? 0 : 10);

//   useEffect(() => {
//     const panels = panelRefs.current
//       .slice(0, count)
//       .filter((el): el is HTMLDivElement => el !== null);

//     if (panels.length === 0) return;

//     const updateStickyOffsets = () => {
//       const vh = window.innerHeight;
//       panels.forEach((panel, idx) => {
//         const isLast = idx === panels.length - 1;
//         const shouldStick = !isLast || stickAgainstParent;

//         if (!shouldStick) {
//           panel.style.position = "relative";
//           panel.style.top = "auto";
//           return;
//         }

//         const height = panel.offsetHeight;
//         const topOffset = height > vh ? -(height - vh) : 0;
//         panel.style.position = "sticky";
//         panel.style.top = `${topOffset}px`;
//       });
//     };

//     updateStickyOffsets();

//     const ro = new ResizeObserver(updateStickyOffsets);
//     panels.forEach((panel) => ro.observe(panel));
//     window.addEventListener("resize", updateStickyOffsets, { passive: true });

//     return () => {
//       ro.disconnect();
//       window.removeEventListener("resize", updateStickyOffsets);
//     };
//   }, [count, stickAgainstParent]);

//   if (count === 0) return null;

//   return (
//     <div
//       className={cn(
//         stickAgainstParent ? "contents" : "relative w-full",
//         className,
//       )}
//     >
//       {items.map((child, idx) => {
//         const key =
//           React.isValidElement(child) && child.key != null ? child.key : idx;
//         return (
//           <div
//             key={key}
//             ref={(el) => {
//               panelRefs.current[idx] = el;
//             }}
//             style={{ zIndex: effectiveBaseZ + idx * zIndexStep }}
//             className={cn(
//               "w-full",
//               idx > 0 &&
//                 withCurtainShadow &&
//                 "shadow-[0_-20px_50px_rgba(0,0,0,0.65)]",
//             )}
//           >
//             {child}
//           </div>
//         );
//       })}
//     </div>
//   );
// }


"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap } from "@/lib/gsap";

export interface ScrollThisSectionProps {
  children: React.ReactNode;
  className?: string;
  /** Pinning behavior for multi-panel stacks: "sticky" (freeze at top) or "parallax" (drift up slower than the next panel). */
  mode?: "sticky" | "parallax";
  /** Relative upward scroll speed of panel 0 in parallax mode (0 = frozen, 1 = normal scroll). Defaults to 0.4. */
  parallaxSpeed?: number;
  /** Starting z-index for stacked panels. Defaults to 0 when sticking against parent (1 child or stickLast), otherwise 10. */
  baseZIndex?: number;
  /** Z-index increment between consecutive panels (defaults to 10). */
  zIndexStep?: number;
  /** Adds a top curtain shadow to covering panels when multiple children are passed (defaults to true). */
  withCurtainShadow?: boolean;
  /** Allows the final child in a multi-child stack to also stick while the next external sibling slides over it. */
  stickLast?: boolean;
}

/**
 * Curtain-reveal wrapper that works with a single section or multiple stacked sections.
 * Supports CSS sticky pinning or GSAP scrubbed vertical parallax so the first panel scrolls slower than the next.
 */
export default function ScrollThisSection({
  children,
  className,
  mode = "sticky",
  parallaxSpeed = 0.4,
  baseZIndex,
  zIndexStep = 10,
  withCurtainShadow = true,
  stickLast = false,
}: ScrollThisSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const items = React.Children.toArray(children);
  const count = items.length;
  const isParallax = mode === "parallax" && count > 1;
  const stickAgainstParent = !isParallax && (count === 1 || stickLast);
  const effectiveBaseZ = baseZIndex ?? (stickAgainstParent ? 0 : 10);

  useEffect(() => {
    const panels = panelRefs.current
      .slice(0, count)
      .filter((el): el is HTMLDivElement => el !== null);

    if (panels.length === 0) return;

        if (isParallax) {
      panels.forEach((panel) => {
        panel.style.position = "relative";
        panel.style.top = "auto";
      });

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const clampedSpeed = Math.min(Math.max(parallaxSpeed, 0), 0.95);
      if (prefersReducedMotion) return;

      const leadPanel = panels[0];

      const ctx = gsap.context(() => {
        gsap.fromTo(
          leadPanel,
          { yPercent: 0 },
          {
            yPercent: 100,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 25%",
              end: () => `+=${leadPanel.offsetHeight / (1 - clampedSpeed)}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }, containerRef);

      return () => ctx.revert();
    }

    const updateStickyOffsets = () => {
      const vh = window.innerHeight;
      panels.forEach((panel, idx) => {
        const isLast = idx === panels.length - 1;
        const shouldStick = !isLast || stickAgainstParent;

        if (!shouldStick) {
          panel.style.position = "relative";
          panel.style.top = "auto";
          return;
        }

        const height = panel.offsetHeight;
        const topOffset = height > vh ? -(height - vh) : 0;
        panel.style.position = "sticky";
        panel.style.top = `${topOffset}px`;
      });
    };

    updateStickyOffsets();

    const ro = new ResizeObserver(updateStickyOffsets);
    panels.forEach((panel) => ro.observe(panel));
    window.addEventListener("resize", updateStickyOffsets, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateStickyOffsets);
    };
  }, [count, isParallax, parallaxSpeed, stickAgainstParent]);

  if (count === 0) return null;

  return (
    <div
      ref={containerRef}
      className={cn(
        stickAgainstParent ? "contents" : "relative w-full overflow-hidden",
        className,
      )}
    >
      {items.map((child, idx) => {
        const key =
          React.isValidElement(child) && child.key != null ? child.key : idx;
        return (
          <div
            key={key}
            ref={(el) => {
              panelRefs.current[idx] = el;
            }}
            style={{ zIndex: effectiveBaseZ + idx * zIndexStep }}
            className={cn(
              "w-full",
              isParallax && idx === 0 && "will-change-transform",
              idx > 0 &&
                withCurtainShadow &&
                "shadow-[0_-20px_50px_rgba(0,0,0,0.65)]",
            )}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}