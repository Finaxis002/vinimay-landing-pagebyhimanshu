// components/home/StickyCurtainStack.tsx
"use client";

import React, { useEffect, useRef } from "react";

export default function StickyCurtainStack({
  children,
}: {
  children: React.ReactNode;
}) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = stackRef.current;
    if (!container) return;

    const panels = Array.from(
      container.querySelectorAll<HTMLElement>(":scope > .curtain-panel"),
    );

    const updateStickyOffsets = () => {
      const vh = window.innerHeight;
      panels.forEach((panel, idx) => {
        // Last section scrolls normally without sticking
        if (idx === panels.length - 1) {
          panel.style.position = "relative";
          panel.style.top = "auto";
          return;
        }

        const height = panel.offsetHeight;
        // If section is taller than viewport, stick when its bottom hits viewport bottom
        // Otherwise stick at top: 0
        const topOffset = height > vh ? -(height - vh) : 0;
        panel.style.position = "sticky";
        panel.style.top = `${topOffset}px`;
      });
    };

    updateStickyOffsets();

    const ro = new ResizeObserver(updateStickyOffsets);
    panels.forEach((p) => ro.observe(p));
    window.addEventListener("resize", updateStickyOffsets);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateStickyOffsets);
    };
  }, []);

  return (
    <div ref={stackRef} className="relative w-full">
      {children}
    </div>
  );
}