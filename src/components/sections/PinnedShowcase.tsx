"use client";

/**
 * PinnedShowcase
 * Interactive showcase synced with module copy.
 * Desktop (lg+): pinned laptop + mobile mockup synced with Hero scroll handoff.
 * Mobile/Tablet (< lg): hides laptop and presents the interactive mobile phone + module pills.
 */

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { OsmoRoll } from "../common/OsmoRoll";
import { DASHBOARD_TABS, type DashboardTab } from "@/content/dashboard-tabs";
import {
  VinimayAppShell,
  DashboardScreen,
  CompaniesScreen,
  InvoiceScreen,
  TripsScreen,
  RestaurantScreen,
  GymFitnessScreen,
  InventoryScreen,
  PropertiesScreen,
  UsersScreen,
  MobileMockupScreen,
} from "@/components/dashboard-mockup";

const TAB_KEYS = [
  "dashboard",
  "companies",
  "invoice",
  "trips",
  "attendo",
  "poss",
  "inventory",
  "properties",
  "users",
] as const;

/** Tune mobile swipe responsiveness here */
const MOBILE_SWIPE_CONFIG = {
  /** Snap speed per frame (0.15 = slow, 0.35 = snappy, 0.5 = instant) */
  snapSpeed: 0.35,
  /** Drag sensitivity multiplier (> 1 = shorter swipe moves further) */
  dragSensitivity: 1.5,
  /** Minimum flick speed (px/ms) to advance on release */
  flickVelocityThreshold: 0.2,
  /** Extra position nudge applied on a flick */
  flickNudge: 0.75,
  /** Minimum horizontal drag (px) that still advances 1 card if velocity drops right at release */
  minSwipePxToAdvance: 28,
} as const;

const emptySubscribe = () => () => {};

function subscribeFinePointer(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function ShowcaseCursorGraphic({
  gradientId,
  size = 38,
}: {
  gradientId: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className="drop-shadow-[0_6px_14px_rgba(99,70,216,0.48)]"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="5"
          y1="4"
          x2="28"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#a79fff" />
          <stop offset="50%" stopColor="#8077ec" />
          <stop offset="100%" stopColor="#6346d8" />
        </linearGradient>
      </defs>
      <path
        d="M6.5 4.2C6.1 3.2 7.2 2.3 8.1 2.8L29.6 15.1C30.7 15.7 30.4 17.4 29.1 17.6L19.4 19.3C18.8 19.4 18.3 19.8 18.0 20.4L13.7 29.3C13.1 30.5 11.4 30.3 11.0 29.0L6.5 4.2Z"
        fill={`url(#${gradientId})`}
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.0 6.2L25.4 15.6L18.4 16.9C17.1 17.1 16.0 18.0 15.4 19.2L12.6 25.0L9.0 6.2Z"
        fill="#ffffff"
        fillOpacity="0.2"
      />
    </svg>
  );
}

export interface PinnedShowcaseProps {
  sectionRef?: RefObject<HTMLElement | null>;
  targetRef?: RefObject<HTMLDivElement | null>;
  stageRef?: RefObject<HTMLDivElement | null>;
  copyWrapRef?: RefObject<HTMLDivElement | null>;
  activeKey?: string;
  isLoading?: boolean;
  onNavigate?: (key: string) => void;
}

export default function PinnedShowcase({
  sectionRef: externalSectionRef,
  targetRef: externalTargetRef,
  stageRef: externalStageRef,
  copyWrapRef: externalCopyWrapRef,
  activeKey: controlledActiveKey,
  isLoading: controlledIsLoading,
  onNavigate: controlledOnNavigate,
}: PinnedShowcaseProps) {
  const [internalActiveKey, setInternalActiveKey] = useState<string>("dashboard");
  const [internalIsLoading, setInternalIsLoading] = useState<boolean>(false);

  const activeKey = controlledActiveKey ?? internalActiveKey;
  const isLoading = controlledIsLoading ?? internalIsLoading;

  const internalSectionRef = useRef<HTMLElement | null>(null);
  const internalTargetRef = useRef<HTMLDivElement | null>(null);
  const internalStageRef = useRef<HTMLDivElement | null>(null);
  const internalCopyWrapRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = externalSectionRef ?? internalSectionRef;
  const targetRef = externalTargetRef ?? internalTargetRef;
  const stageRef = externalStageRef ?? internalStageRef;
  const copyWrapRef = externalCopyWrapRef ?? internalCopyWrapRef;

  const copyRef = useRef<HTMLDivElement | null>(null);
  const mobileCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mobilePosRef = useRef<number>(0);
  const mobileTargetPosRef = useRef<number>(0);
  const mobileStartPosRef = useRef<number>(0);
  const mobileStartXRef = useRef<number>(0);
  const mobileLastXRef = useRef<number>(0);
  const mobileLastTimeRef = useRef<number>(0);
  const mobileVelocityRef = useRef<number>(0);
  const mobileAnimFrameRef = useRef<number | null>(null);
  const isMobileDraggingRef = useRef<boolean>(false);
  const didMobileDragRef = useRef<boolean>(false);
  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  const isTouchHorizontalRef = useRef<boolean | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const hintCursorRef = useRef<HTMLDivElement | null>(null);
  const hintPointerRef = useRef<HTMLDivElement | null>(null);
  const hintRippleRef = useRef<HTMLDivElement | null>(null);
  const hintTlRef = useRef<gsap.core.Timeline | null>(null);
  const userCursorRef = useRef<HTMLDivElement | null>(null);
  const userPointerRef = useRef<HTMLDivElement | null>(null);
  const userRippleRef = useRef<HTMLDivElement | null>(null);
  const userGlowRef = useRef<HTMLDivElement | null>(null);
  const lastClientPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastPointerTargetRef = useRef<EventTarget | null>(null);
  const isInteractiveHoverRef = useRef<boolean>(false);
  const isUserCursorActiveRef = useRef<boolean>(false);
  const viewportWidthRef = useRef<number>(1280);
  const hasPlayedHintRef = useRef<boolean>(false);
  const isSectionInViewRef = useRef<boolean>(false);
  const isStageVisibleRef = useRef<boolean>(false);
  const isFirstCopyRender = useRef(true);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [hintHoveredKey, setHintHoveredKey] = useState<string | null>(null);
  const [isUserCursorActive, setIsUserCursorActive] = useState<boolean>(false);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false,
  );
  const isFinePointerRef = useRef(isFinePointer);
  useEffect(() => {
    isFinePointerRef.current = isFinePointer;
  }, [isFinePointer]);

  const activeKeyRef = useRef(activeKey);
  useEffect(() => {
    activeKeyRef.current = activeKey;
  }, [activeKey]);

  const tab: DashboardTab = DASHBOARD_TABS[activeKey] || DASHBOARD_TABS.dashboard;
  const currentIdx = Math.max(
    0,
    TAB_KEYS.indexOf(activeKey as (typeof TAB_KEYS)[number]),
  );
  const currentIdxRef = useRef(currentIdx);
  useEffect(() => {
    currentIdxRef.current = currentIdx;
  }, [currentIdx]);

  const handleNavigate = useCallback(
    (key: string) => {
      if (controlledOnNavigate) {
        controlledOnNavigate(key);
        return;
      }
      if (key === activeKeyRef.current) return;
      setInternalIsLoading(true);
      setInternalActiveKey(key);

      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = setTimeout(() => {
        setInternalIsLoading(false);
      }, 220);
    },
    [controlledOnNavigate],
  );

  const handleNavigateRef = useRef(handleNavigate);
  useEffect(() => {
    handleNavigateRef.current = handleNavigate;
  }, [handleNavigate]);

  const cancelHint = useCallback(() => {
    hasPlayedHintRef.current = true;
    if (hintTlRef.current) {
      hintTlRef.current.kill();
      hintTlRef.current = null;
    }
    setHintHoveredKey(null);
    if (hintCursorRef.current) {
      gsap.set(hintCursorRef.current, { opacity: 0 });
    }
    if (hintRippleRef.current) {
      gsap.set(hintRippleRef.current, { opacity: 0 });
    }
  }, []);

  const triggerUserNavigate = useCallback(
    (key: string) => {
      cancelHint();
      handleNavigate(key);
    },
    [cancelHint, handleNavigate],
  );

  // Mobile swipeable orbital phone deck (HowItWorks-style)
  const getMobileDeckSpacing = useCallback(() => {
    const w = viewportWidthRef.current;
    if (w < 380) return 155;
    if (w < 640) return 178;
    return 225;
  }, []);

  const applyMobileDeckTransforms = useCallback(
    (pos: number) => {
      const w = viewportWidthRef.current;
      if (w >= 1024) return;
      const isSmall = w < 640;
      const baseSpacing = getMobileDeckSpacing();

      mobileCardsRef.current.forEach((card, i) => {
        if (!card) return;
        const diff = i - pos;
        const absDiff = Math.abs(diff);

        if (absDiff > 2.3) {
          card.style.opacity = "0";
          card.style.visibility = "hidden";
          card.style.pointerEvents = "none";
          return;
        }

        const x = diff * baseSpacing;
        const y = absDiff * absDiff * (isSmall ? 18 : 24);
        const rot = diff * (isSmall ? 8 : 10);
        const scale = Math.max(0.68, 1 - absDiff * 0.16);
        const opacity = Math.max(0, 1 - absDiff * 0.36);
        const zIndex = Math.round(25 - absDiff * 6);

        card.style.visibility = "visible";
        card.style.transform =
          absDiff < 0.001
            ? "none"
            : `translate3d(${x}px, ${y}px, 0px) rotate(${rot}deg) scale(${scale})`;
        card.style.opacity = `${opacity}`;
        card.style.zIndex = `${zIndex}`;
        card.style.pointerEvents = absDiff < 1.85 ? "auto" : "none";
      });
    },
    [getMobileDeckSpacing],
  );

  const snapMobileDeckToTarget = useCallback(() => {
    if (viewportWidthRef.current >= 1024) return;
    if (mobileAnimFrameRef.current) cancelAnimationFrame(mobileAnimFrameRef.current);

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      mobilePosRef.current = mobileTargetPosRef.current;
      applyMobileDeckTransforms(mobilePosRef.current);
      mobileAnimFrameRef.current = null;
      return;
    }

    const loop = () => {
      if (!isMobileDraggingRef.current) {
        const delta = mobileTargetPosRef.current - mobilePosRef.current;
        mobilePosRef.current += delta * MOBILE_SWIPE_CONFIG.snapSpeed;

        if (Math.abs(delta) < 0.002) {
          mobilePosRef.current = mobileTargetPosRef.current;
          applyMobileDeckTransforms(mobilePosRef.current);
          mobileAnimFrameRef.current = null;
          return;
        }
        applyMobileDeckTransforms(mobilePosRef.current);
      }
      mobileAnimFrameRef.current = requestAnimationFrame(loop);
    };

    mobileAnimFrameRef.current = requestAnimationFrame(loop);
  }, [applyMobileDeckTransforms]);

  const animateMobileDeckTo = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(TAB_KEYS.length - 1, idx));
      mobileTargetPosRef.current = clamped;
      if (clamped !== currentIdxRef.current) {
        triggerUserNavigate(TAB_KEYS[clamped]);
      }
      snapMobileDeckToTarget();
    },
    [snapMobileDeckToTarget, triggerUserNavigate],
  );

  // Sync deck when activeKey changes externally or window resizes
  useEffect(() => {
    if (
      isMobileDraggingRef.current ||
      viewportWidthRef.current >= 1024 ||
      mobileTargetPosRef.current === currentIdx
    ) {
      return;
    }
    mobileTargetPosRef.current = currentIdx;
    snapMobileDeckToTarget();
  }, [currentIdx, snapMobileDeckToTarget]);

  useEffect(() => {
    const syncViewportAndDeck = () => {
      viewportWidthRef.current = window.innerWidth;
      if (viewportWidthRef.current < 1024) {
        applyMobileDeckTransforms(mobilePosRef.current);
      }
    };
    syncViewportAndDeck();
    window.addEventListener("resize", syncViewportAndDeck, { passive: true });
    return () => {
      window.removeEventListener("resize", syncViewportAndDeck);
      if (mobileAnimFrameRef.current) cancelAnimationFrame(mobileAnimFrameRef.current);
    };
  }, [applyMobileDeckTransforms]);

  const startMobileDrag = (clientX: number) => {
    isMobileDraggingRef.current = true;
    didMobileDragRef.current = false;
    mobileStartXRef.current = clientX;
    mobileLastXRef.current = clientX;
    mobileLastTimeRef.current = performance.now();
    mobileStartPosRef.current = mobilePosRef.current;
    mobileVelocityRef.current = 0;
    if (mobileAnimFrameRef.current) {
      cancelAnimationFrame(mobileAnimFrameRef.current);
      mobileAnimFrameRef.current = null;
    }
  };

  const moveMobileDrag = (clientX: number) => {
    if (!isMobileDraggingRef.current) return;
    const deltaX = clientX - mobileStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      didMobileDragRef.current = true;
    }
    const spacing = getMobileDeckSpacing();
    const newPos = Math.max(
      -0.25,
      Math.min(
        TAB_KEYS.length - 0.75,
        mobileStartPosRef.current -
          (deltaX * MOBILE_SWIPE_CONFIG.dragSensitivity) / spacing,
      ),
    );
    mobilePosRef.current = newPos;
    applyMobileDeckTransforms(newPos);

    const now = performance.now();
    const dt = now - mobileLastTimeRef.current;
    if (dt > 8) {
      mobileVelocityRef.current = (clientX - mobileLastXRef.current) / dt;
      mobileLastXRef.current = clientX;
      mobileLastTimeRef.current = now;
    }
  };

  const endMobileDrag = () => {
    if (!isMobileDraggingRef.current) return;
    isMobileDraggingRef.current = false;

    let inertiaSteps = 0;
    if (Math.abs(mobileVelocityRef.current) > MOBILE_SWIPE_CONFIG.flickVelocityThreshold) {
      inertiaSteps = mobileVelocityRef.current > 0 ? -1 : 1;
    }

    let target = Math.max(
      0,
      Math.min(
        TAB_KEYS.length - 1,
        Math.round(
          mobilePosRef.current + inertiaSteps * MOBILE_SWIPE_CONFIG.flickNudge,
        ),
      ),
    );

    const startRounded = Math.round(mobileStartPosRef.current);
    const posDelta = mobilePosRef.current - mobileStartPosRef.current;
    const minPosDelta =
      (MOBILE_SWIPE_CONFIG.minSwipePxToAdvance *
        MOBILE_SWIPE_CONFIG.dragSensitivity) /
      getMobileDeckSpacing();

    if (target === startRounded && Math.abs(posDelta) >= minPosDelta) {
      target = Math.max(
        0,
        Math.min(TAB_KEYS.length - 1, startRounded + (posDelta > 0 ? 1 : -1)),
      );
    }

    animateMobileDeckTo(target);
  };

  const handleMobileTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    isTouchHorizontalRef.current = null;
    startMobileDrag(touch.clientX);
  };

  const handleMobileTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;

    if (isTouchHorizontalRef.current === null) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 5) {
        isTouchHorizontalRef.current = false;
        isMobileDraggingRef.current = false;
        return;
      }
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 5) {
        isTouchHorizontalRef.current = true;
      }
    }

    if (isTouchHorizontalRef.current) {
      moveMobileDrag(touch.clientX);
    }
  };

  const handleMobileTouchEnd = () => {
    if (isTouchHorizontalRef.current) {
      endMobileDrag();
    } else {
      isMobileDraggingRef.current = false;
    }
    isTouchHorizontalRef.current = null;
  };

  const hideUserCursor = useCallback(() => {
    isInteractiveHoverRef.current = false;
    lastClientPosRef.current = null;
    lastPointerTargetRef.current = null;
    if (isUserCursorActiveRef.current) {
      isUserCursorActiveRef.current = false;
      setIsUserCursorActive(false);
    }
    if (userCursorRef.current) {
      userCursorRef.current.style.opacity = "0";
    }
  }, []);

  const updateUserCursorPosition = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch" || !isFinePointerRef.current) return;

      lastClientPosRef.current = { x: e.clientX, y: e.clientY };

      if (!isUserCursorActiveRef.current) {
        isUserCursorActiveRef.current = true;
        setIsUserCursorActive(true);
      }

      const cursorEl = userCursorRef.current;
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorEl.style.opacity = "1";
      }

      if (e.target !== lastPointerTargetRef.current) {
        lastPointerTargetRef.current = e.target;
        const target = e.target as HTMLElement | null;
        const isInteractive = Boolean(
          target?.closest('button, a, [role="button"], [data-nav-key]'),
        );
        if (isInteractive !== isInteractiveHoverRef.current) {
          isInteractiveHoverRef.current = isInteractive;
          if (userPointerRef.current) {
            gsap.to(userPointerRef.current, {
              scale: isInteractive ? 1.12 : 1,
              duration: 0.16,
              ease: "power2.out",
              overwrite: "auto",
            });
          }
          if (userGlowRef.current) {
            gsap.to(userGlowRef.current, {
              scale: isInteractive ? 1.25 : 1,
              opacity: isInteractive ? 0.95 : 0.65,
              duration: 0.16,
              overwrite: "auto",
            });
          }
        }
      }
    },
    [],
  );

  const handleSectionPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch" || !isFinePointerRef.current) return;
      updateUserCursorPosition(e);
      if (userPointerRef.current) {
        gsap.to(userPointerRef.current, {
          scale: 0.84,
          duration: 0.08,
          ease: "power2.in",
          overwrite: "auto",
        });
      }
      if (userRippleRef.current) {
        gsap.fromTo(
          userRippleRef.current,
          { scale: 0.3, opacity: 0.85 },
          { scale: 2.1, opacity: 0, duration: 0.45, ease: "power2.out", overwrite: true },
        );
      }
    },
    [updateUserCursorPosition],
  );

  const handleSectionPointerUp = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !isFinePointerRef.current) return;
    if (userPointerRef.current) {
      gsap.to(userPointerRef.current, {
        scale: isInteractiveHoverRef.current ? 1.12 : 1,
        duration: 0.14,
        ease: "back.out(2)",
        overwrite: "auto",
      });
    }
  }, []);

  // Only attach scroll/resize bounds listeners while the custom user cursor is actively visible
  useEffect(() => {
    if (!isUserCursorActive || typeof window === "undefined") return;

    const handleScrollBounds = () => {
      const sectionEl = sectionRef.current;
      const pos = lastClientPosRef.current;
      if (!sectionEl || !pos) {
        hideUserCursor();
        return;
      }
      const rect = sectionEl.getBoundingClientRect();
      const inside =
        rect.width > 0 &&
        rect.height > 0 &&
        pos.x >= rect.left &&
        pos.x <= rect.right &&
        pos.y >= rect.top &&
        pos.y <= rect.bottom;
      if (!inside) {
        hideUserCursor();
      }
    };

    window.addEventListener("scroll", handleScrollBounds, { passive: true });
    window.addEventListener("resize", handleScrollBounds, { passive: true });
    window.addEventListener("blur", hideUserCursor);
    return () => {
      window.removeEventListener("scroll", handleScrollBounds);
      window.removeEventListener("resize", handleScrollBounds);
      window.removeEventListener("blur", hideUserCursor);
    };
  }, [hideUserCursor, isUserCursorActive, sectionRef]);

  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
    };
  }, []);

  // Pin the showcase cleanly once the hero mockup lands on the right (no scroll-driven tab changes or parallax)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=50%",
        pin: true,
        invalidateOnRefresh: true,
        refreshPriority: 0,
      });
    });

    return () => {
      mm.revert();
    };
  }, [sectionRef]);

  // Text swaps in with a small slide each time the user picks a new tab
  useEffect(() => {
    if (isFirstCopyRender.current) {
      isFirstCopyRender.current = false;
      return;
    }
    if (!copyRef.current) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      copyRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.33, ease: "power3.out", force3D: true, overwrite: true },
    );
  }, [activeKey]);

  // Play a one-time animated cursor hint walking through 3 sidebar tabs when scrolled into view (lg+ only)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    if (!sectionEl || !stageEl || typeof window === "undefined") return;
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tryStartHint = () => {
      if (
        !isSectionInViewRef.current ||
        !isStageVisibleRef.current ||
        hasPlayedHintRef.current
      ) {
        return;
      }
      if (window.innerWidth < 1024) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const screenEl = screenRef.current;
      const cursorEl = hintCursorRef.current;
      const pointerEl = hintPointerRef.current;
      const rippleEl = hintRippleRef.current;
      if (!screenEl || !cursorEl || !pointerEl || !rippleEl) return;

      const screenRect = screenEl.getBoundingClientRect();
      if (screenRect.width === 0 || screenEl.offsetWidth === 0) return;

      const scaleX = screenRect.width / screenEl.offsetWidth;
      const scaleY = screenRect.height / screenEl.offsetHeight;

      const tourKeys = ["companies", "invoice", "users", "attendo"]
        .filter((k) => k !== activeKeyRef.current)
        .slice(0, 3);

      const targets = tourKeys
        .map((key) => {
          const btn = screenEl.querySelector<HTMLElement>(`[data-nav-key="${key}"]`);
          if (!btn) return null;
          const btnRect = btn.getBoundingClientRect();
          return {
            key,
            x: (btnRect.left - screenRect.left + btnRect.width * 0.65) / scaleX,
            y: (btnRect.top - screenRect.top + btnRect.height * 0.55) / scaleY,
          };
        })
        .filter((t): t is { key: string; x: number; y: number } => t !== null);

      if (targets.length === 0) return;

      const startX = Math.min(screenEl.offsetWidth - 120, targets[0].x + 280);
      const startY = Math.min(screenEl.offsetHeight - 80, targets[0].y + 140);

      hasPlayedHintRef.current = true;

      const tl = gsap.timeline({
        delay: 0.02,
        onComplete: () => {
          setHintHoveredKey(null);
          hintTlRef.current = null;
        },
      });
      hintTlRef.current = tl;

      tl.set(cursorEl, { x: startX, y: startY, opacity: 0, scale: 0.9 })
        .set(pointerEl, { scale: 1 })
        .set(rippleEl, { scale: 0.3, opacity: 0 })
        .to(cursorEl, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });

      targets.forEach((target, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === targets.length - 1;

        tl.to(
          cursorEl,
          {
            x: target.x,
            y: target.y,
            duration: isFirst ? 0.85 : 0.72,
            ease: "power2.inOut",
          },
          isFirst ? undefined : "+=1.05",
        )
          .call(() => setHintHoveredKey(target.key), [], "-=0.14")
          .to(pointerEl, { scale: 0.84, duration: 0.09, ease: "power2.in" }, "+=0.18")
          .call(() => {
            setHintHoveredKey(null);
            handleNavigateRef.current(target.key);
          })
          .to(pointerEl, { scale: 1, duration: 0.14, ease: "back.out(2)" })
          .fromTo(
            rippleEl,
            { scale: 0.3, opacity: 0.85 },
            { scale: 2.1, opacity: 0, duration: 0.5, ease: "power2.out" },
            "<",
          );

        if (isLast) {
          tl.to(
            cursorEl,
            {
              opacity: 0,
              duration: 0.4,
              ease: "power2.inOut",
            },
            "+=0.55",
          );
        }
      });
    };

    const updateStageVisibility = () => {
      const style = window.getComputedStyle(stageEl);
      isStageVisibleRef.current =
        style.visibility !== "hidden" && parseFloat(style.opacity || "1") > 0.5;
      tryStartHint();
    };

    const rafId = window.requestAnimationFrame(updateStageVisibility);

    const mo = new MutationObserver(updateStageVisibility);
    mo.observe(stageEl, { attributes: true, attributeFilter: ["style", "class"] });

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            isSectionInViewRef.current = entry.isIntersecting;
            tryStartHint();
          }
        },
        { threshold: 0.45 },
      );
      io.observe(sectionEl);
    } else {
      isSectionInViewRef.current = true;
      tryStartHint();
    }

    const cursorElSnapshot = hintCursorRef.current;

    return () => {
      window.cancelAnimationFrame(rafId);
      mo.disconnect();
      io?.disconnect();
      if (hintTlRef.current) {
        hintTlRef.current.kill();
        hintTlRef.current = null;
      }
      if (cursorElSnapshot) {
        gsap.set(cursorElSnapshot, { opacity: 0 });
      }
    };
  }, [sectionRef, stageRef]);

  const getSlideClass = (key: string) => {
    const idx = TAB_KEYS.indexOf(key as (typeof TAB_KEYS)[number]);
    if (idx === currentIdx)
      return "opacity-100 [transform:translateX(0)_scale(1)] z-10";
    if (idx < currentIdx)
      return "opacity-0 [transform:translateX(-105%)_scale(0.9)] z-0 pointer-events-none";
    return "opacity-0 [transform:translateX(105%)_scale(0.9)] z-0 pointer-events-none";
  };

  return (
    <section
      ref={sectionRef}
      id="pinned-showcase"
      data-custom-cursor={isUserCursorActive ? "true" : undefined}
      onPointerEnter={updateUserCursorPosition}
      onPointerMove={updateUserCursorPosition}
      onPointerLeave={hideUserCursor}
      onPointerDown={handleSectionPointerDown}
      onPointerUp={handleSectionPointerUp}
      className="relative z-10 flex flex-col justify-center overflow-hidden bg-white py-10 sm:py-14 md:pt-60 md:pb-16 text-slate-900 lg:h-screen lg:flex-row lg:items-center lg:py-0"
    >
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          #pinned-showcase[data-custom-cursor="true"],
          #pinned-showcase[data-custom-cursor="true"] * {
            cursor: none !important;
          }
        }
        .showcase-stage-scale {
          transform: scale(0.58);
          transform-origin: top left;
        }
        @media (min-width: 1280px) {
          .showcase-stage-scale {
            transform: scale(0.68);
          }
        }
        @media (min-width: 1536px) {
          .showcase-stage-scale {
            transform: scale(0.74);
          }
        }
        @supports (zoom: 0.5) {
          .showcase-stage-scale {
            transform: none;
            zoom: 0.58;
          }
          @media (min-width: 1280px) {
            .showcase-stage-scale {
              zoom: 0.68;
            }
          }
          @media (min-width: 1536px) {
            .showcase-stage-scale {
              zoom: 0.74;
            }
          }
        }
      `}</style>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-10 lg:px-8">
        {/* LEFT: text synced with the active screen */}
        <div ref={copyWrapRef} className="min-w-0 px-4 sm:px-6 lg:px-0">
          <div ref={copyRef} className="text-center lg:text-left">
            <h2 className="mb-2.5 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:mb-4 lg:text-4xl xl:text-5xl">
              {tab.heading}
            </h2>
            <p className="mx-auto mb-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0 lg:mb-6 lg:text-lg">
              {tab.desc}
            </p>
            <a
              href="https://vinimay.sharda.co.in/knowledge-base"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-1.5 border-b-2 border-emerald-500 pb-0.5 text-sm sm:text-base font-bold text-emerald-600 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-emerald-600 hover:text-emerald-700 hover:drop-shadow-[0_4px_12px_rgba(16,185,129,0.28)]"
            >
              <OsmoRoll>{tab.ctaText}</OsmoRoll>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* MOBILE / TABLET (< lg): Swipeable orbital phone deck (laptop hidden) */}
        <div className="w-full lg:hidden">
          <div
            onMouseDown={(e) => {
              if (e.button !== 0) return;
              startMobileDrag(e.clientX);
            }}
            onMouseMove={(e) => moveMobileDrag(e.clientX)}
            onMouseUp={endMobileDrag}
            onMouseLeave={endMobileDrag}
            onTouchStart={handleMobileTouchStart}
            onTouchMove={handleMobileTouchMove}
            onTouchEnd={handleMobileTouchEnd}
            className="relative flex h-[415px] sm:h-[465px] w-full items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Subtle dashed orbital arc + ambient lavender glow (matching HowItWorks) */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-35"
              viewBox="0 0 720 420"
              fill="none"
            >
              <path
                d="M 40 310 C 220 175, 500 175, 680 310"
                stroke="#8077ec"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
            </svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(128,119,236,0.22)_0%,transparent_70%)]"
            />

            {/* Swipeable phones track */}
            <div className="relative flex h-full w-full items-center justify-center pointer-events-none">
              {TAB_KEYS.map((key, idx) => {
                const label = DASHBOARD_TABS[key]?.tabLabel || key;
                const isCenter = idx === currentIdx;
                return (
                  <div
                    key={key}
                    ref={(el) => {
                      mobileCardsRef.current[idx] = el;
                    }}
                    role="button"
                    tabIndex={isCenter ? 0 : -1}
                    aria-label={`View ${label} mobile screen`}
                    onClick={() => {
                      if (didMobileDragRef.current) return;
                      if (isCenter) {
                        if (idx < TAB_KEYS.length - 1) {
                          animateMobileDeckTo(idx + 1);
                        }
                      } else {
                        animateMobileDeckTo(idx);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") {
                        e.preventDefault();
                        animateMobileDeckTo(idx + 1);
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        animateMobileDeckTo(idx - 1);
                      } else if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (idx < TAB_KEYS.length - 1) {
                          animateMobileDeckTo(idx + 1);
                        }
                      }
                    }}
                    className="pointer-events-auto absolute w-[210px] sm:w-[238px] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8077ec] rounded-[2.2rem]"
                  >
                    <div
                      className={`rounded-[2.2rem] border-[3px] bg-[#111318] p-2 ring-1 ring-white/10 transition-shadow duration-300 ${
                        isCenter
                          ? "border-slate-700/90 shadow-[0_26px_55px_-14px_rgba(15,23,42,0.42)]"
                          : "border-slate-700/60 shadow-xl"
                      }`}
                    >
                      <div className="relative flex h-[355px] sm:h-[395px] w-full flex-col overflow-hidden rounded-[1.8rem] bg-white">
                        <div className="absolute left-1/2 top-1.5 z-30 flex h-3 w-16 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2">
                          <div className="h-1 w-1 rounded-full border border-slate-800 bg-slate-900" />
                        </div>
                        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/[0.08] via-transparent to-white/[0.02]" />
                        <div className="pointer-events-none relative flex h-full w-full flex-col overflow-hidden bg-[#f8fafc] [contain:layout_style_paint]">
                          <MobileMockupScreen activeTabKey={key} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Left & Right Arrow Controls */}
            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={() => animateMobileDeckTo(currentIdx - 1)}
              disabled={currentIdx <= 0}
              aria-label="Previous screen"
              className="absolute left-2.5 sm:left-6 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-slate-700 shadow-lg transition-all hover:text-[#8077ec] active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={() => animateMobileDeckTo(currentIdx + 1)}
              disabled={currentIdx >= TAB_KEYS.length - 1}
              aria-label="Next screen"
              className="absolute right-2.5 sm:right-6 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-slate-700 shadow-lg transition-all hover:text-[#8077ec] active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Active module name + compact dot indicators */}
          <div className="mt-2 flex flex-col items-center gap-2.5 px-4">
            <span className="rounded-full bg-[#8077ec]/10 px-3 py-1 text-[11px] font-bold tracking-wide text-[#6b4ce0]">
              {tab.tabLabel} • {currentIdx + 1} / {TAB_KEYS.length}
            </span>
            <div className="flex items-center justify-center gap-1.5">
              {TAB_KEYS.map((key, i) => {
                const isActive = i === currentIdx;
                const label = DASHBOARD_TABS[key]?.heading || key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => animateMobileDeckTo(i)}
                    aria-label={`View ${label}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "w-6 bg-[#8077ec]"
                        : "w-1.5 bg-slate-300 hover:bg-[#8077ec]/60"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* DESKTOP (lg+): laptop + phone */}
        <div className="relative hidden h-[380px] w-full lg:block xl:h-[430px] 2xl:h-[460px]">
          <div
            ref={stageRef}
            className="absolute left-0 top-0 w-[992px] showcase-stage-scale"
          >
            <div
              ref={targetRef}
              // onPointerEnter={cancelHint}
              // onPointerDown={cancelHint}
              className="relative"
            >
              {/* Laptop */}
              <div className="relative">
                <div className="rounded-t-[2.2rem] border border-slate-700/80 bg-[#181a20] px-4 pb-4 pt-3.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
                  <div className="mb-2.5 flex items-center justify-center gap-2">
                    <div className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-slate-700 bg-slate-900 shadow-inner">
                      <div className="h-1 w-1 rounded-full bg-indigo-400/60" />
                    </div>
                  </div>
                  <div
                    ref={screenRef}
                    className="relative h-[520px] overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-2xl [contain:layout_style_paint]"
                  >
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/[0.06] via-transparent to-white/[0.02]" />
                    <VinimayAppShell
                      activeTabKey={activeKey}
                      companyName={
                        ["poss", "properties", "companies", "trips"].includes(activeKey)
                          ? "All Companies"
                          : "Dhurandhar Fitness"
                      }
                      isLoading={isLoading}
                      isPaused={true}
                      hoveredNavKey={hintHoveredKey}
                      onNavigate={triggerUserNavigate}
                    >
                      {activeKey === "dashboard" && <DashboardScreen />}
                      {activeKey === "companies" && <CompaniesScreen />}
                      {activeKey === "invoice" && <InvoiceScreen />}
                      {activeKey === "trips" && <TripsScreen />}
                      {activeKey === "attendo" && <GymFitnessScreen />}
                      {activeKey === "poss" && <RestaurantScreen />}
                      {activeKey === "inventory" && <InventoryScreen />}
                      {activeKey === "properties" && <PropertiesScreen />}
                      {activeKey === "users" && <UsersScreen />}
                    </VinimayAppShell>

                    {/* One-time animated cursor hint */}
                    <div
                      ref={hintCursorRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 z-50 opacity-0 will-change-transform"
                    >
                      <div className="pointer-events-none absolute left-1.5 top-2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(128,119,236,0.34)_0%,transparent_70%)]" />
                      <div
                        ref={hintRippleRef}
                        className="pointer-events-none absolute left-0 top-0 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#8077ec] bg-[#8077ec]/25 shadow-[0_0_16px_rgba(128,119,236,0.5)] opacity-0"
                      />
                      <div ref={hintPointerRef} className="relative origin-top-left">
                        <div className="-translate-x-[18%] -translate-y-[10%]">
                          <ShowcaseCursorGraphic gradientId="hint-cursor-grad" size={38} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative -mt-0.5">
                  <div className="mx-auto h-1.5 w-[24%] rounded-b-sm bg-gradient-to-b from-[#11141c] to-[#1e2330] shadow-inner" />
                  <div className="relative -left-[1.5%] mx-auto flex h-5 w-[103%] items-start justify-center rounded-b-2xl border-t border-white/80 bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
                    <div className="h-1.5 w-28 rounded-b-md bg-slate-400/90 shadow-inner" />
                  </div>
                  <div className="pointer-events-none mx-auto -mt-2 h-8 w-[92%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.34)_0%,transparent_70%)]" />
                </div>
              </div>

              {/* Phone (click to cycle screens) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  const nextIdx = (currentIdx + 1) % TAB_KEYS.length;
                  triggerUserNavigate(TAB_KEYS[nextIdx]);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    const nextIdx = (currentIdx + 1) % TAB_KEYS.length;
                    triggerUserNavigate(TAB_KEYS[nextIdx]);
                  }
                }}
                title="Click to view next screen"
                aria-label="Next dashboard screen on mobile preview"
                className="group/phone absolute bottom-0 right-4 z-30 w-52 xl:right-6 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-[2.2rem] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.025]"
              >
                <div className="rounded-[2.2rem] border-[3px] border-slate-700/80 bg-[#111318] p-2 shadow-2xl ring-1 ring-white/10 transition-[border-color,box-shadow] duration-300 group-hover/phone:border-violet-400/75 group-hover/phone:ring-violet-400/25 group-hover/phone:shadow-[0_24px_50px_-10px_rgba(124,92,252,0.45)]">
                  <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[1.8rem] bg-white">
                    <div className="absolute left-1/2 top-1.5 z-30 flex h-3 w-16 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2">
                      <div className="h-1 w-1 rounded-full border border-slate-800 bg-slate-900" />
                    </div>
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/[0.08] via-transparent to-white/[0.02]" />
                    <div className="relative h-full w-full overflow-hidden bg-slate-50 [contain:layout_style_paint]">
                      {TAB_KEYS.map((key, idx) => (
                        <div
                          key={key}
                          className={`absolute inset-0 flex h-full w-full flex-col bg-[#f8fafc] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            idx !== currentIdx && Math.abs(idx - currentIdx) <= 1
                              ? "will-change-transform"
                              : ""
                          } ${getSlideClass(key)}`}
                        >
                          <MobileMockupScreen activeTabKey={key} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive module indicator dots (desktop lg+) */}
      <div
        onPointerEnter={cancelHint}
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2"
      >
        {TAB_KEYS.map((key, i) => {
          const isActive = i === currentIdx;
          const label = DASHBOARD_TABS[key]?.heading || key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => triggerUserNavigate(key)}
              aria-label={`View ${label}`}
              aria-current={isActive ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                isActive
                  ? "w-8 bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 hover:scale-105 hover:bg-violet-600 hover:shadow-[0_0_14px_rgba(139,92,246,0.6)]"
                  : "w-2 bg-slate-300 hover:-translate-y-0.5 hover:scale-125 hover:bg-violet-400 hover:shadow-[0_0_10px_rgba(139,92,246,0.45)]"
              }`}
            />
          );
        })}
      </div>

      {/* Custom user pointer matching the mockup cursor when inside #pinned-showcase (fine pointer only) */}
      {isClient &&
        isFinePointer &&
        createPortal(
          <div
            ref={userCursorRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 will-change-transform"
          >
            <div
              ref={userGlowRef}
              className="pointer-events-none absolute left-1.5 top-2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(128,119,236,0.35)_0%,transparent_70%)] opacity-65"
            />
            <div
              ref={userRippleRef}
              className="pointer-events-none absolute left-0 top-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#8077ec] bg-[#8077ec]/25 shadow-[0_0_16px_rgba(128,119,236,0.5)] opacity-0"
            />
            <div ref={userPointerRef} className="relative origin-top-left">
              <div className="-translate-x-[18%] -translate-y-[10%]">
                <ShowcaseCursorGraphic gradientId="user-cursor-grad" size={32} />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
