"use client";
import { getAppUrl } from "@/lib/app-url";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { OsmoRoll } from "../common/OsmoRoll";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { usePageTransition } from "@/components/common/PageTransition";
import {
  ChevronDown,
  Receipt,
  Package,
  Store,
  Users,
  Building2,
  ArrowLeftRight,
  ArrowRight,
  Truck,
} from "lucide-react";
import {
  IndustriesMegaMenu,
  IndustriesMobileList,
} from "../common/IndustriesMegaMenu";

interface FeatureMenuItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgLight: string;
  bgHover: string;
  cardIndex: number;
  href?: string;
}

const FEATURE_ITEMS: FeatureMenuItem[] = [
  {
    title: "GST Billing & Invoice",
    description: "Automated e-invoices, GST returns & custom tax templates",
    icon: Receipt,
    color: "text-purple-300",
    bgLight: "bg-purple-500/20",
    bgHover: "group-hover/item:bg-purple-600",
    cardIndex: 0,
    href: "/features/gst-billing",
  },
  {
    title: "Inventory Management",
    description: "Real-time multi-warehouse stock & low-stock alerts",
    icon: Package,
    color: "text-blue-300",
    bgLight: "bg-blue-500/20",
    bgHover: "group-hover/item:bg-blue-600",
    cardIndex: 1,
    href: "/features/inventory",
  },
  {
    title: "POS Billing",
    description: "Lightning-fast retail checkout with offline barcode scans",
    icon: Store,
    color: "text-emerald-300",
    bgLight: "bg-emerald-500/20",
    bgHover: "group-hover/item:bg-emerald-600",
    cardIndex: 2,
    href: "/features/pos",
  },
  {
    title: "Customer Management",
    description: "Customer ledgers, credit limits, statements & WhatsApp bills",
    icon: Users,
    color: "text-amber-300",
    bgLight: "bg-amber-500/20",
    bgHover: "group-hover/item:bg-amber-600",
    cardIndex: 3,
    href: "/features/customers",
  },
  {
    title: "Vendor Management",
    description: "Supplier bills, purchase orders & smart payables tracking",
    icon: Building2,
    color: "text-rose-300",
    bgLight: "bg-rose-500/20",
    bgHover: "group-hover/item:bg-rose-600",
    cardIndex: 4,
    href: "/features/vendors",
  },
  {
    title: "Transaction Management",
    description:
      "Double-entry books, journal vouchers & automated reconciliation",
    icon: ArrowLeftRight,
    color: "text-indigo-300",
    bgLight: "bg-indigo-500/20",
    bgHover: "group-hover/item:bg-indigo-600",
    cardIndex: 5,
    href: "/features/transactions",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(false);
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(false);
  const [isFeaturesHovered, setIsFeaturesHovered] = useState(false);
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const { navigateWithTransition } = usePageTransition();

  const effectiveActiveSection = pathname === "/" ? activeSection : "";

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsFeaturesHovered(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsFeaturesHovered(false);
    }, 180);
  };

  const handleFeatureClick = (
    e: React.MouseEvent,
    cardIndex: number,
    href?: string,
  ) => {
    e.preventDefault();
    setIsFeaturesHovered(false);
    setIsMobileMenuOpen(false);

    if (href) {
      navigateWithTransition(href);
      return;
    }

    if (pathname !== "/") {
      router.push("/#the-features");
      return;
    }

    const section = document.getElementById("the-features");
    if (section) {
      if (window.__lenis) {
        window.__lenis.scrollTo(section);
      } else {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }

    if (cardIndex >= 0) {
      setTimeout(() => {
        const tabBtns =
          document.querySelectorAll<HTMLButtonElement>(".feature-tab-btn");
        if (tabBtns && tabBtns[cardIndex]) {
          tabBtns[cardIndex].click();
        }
      }, 350);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (pathname === "/") {
      const sections = [
        "hero",
        "industries",
        "testimonials",
        "the-features",
        "faq",
      ];
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: "-30% 0px -50% 0px" },
      );

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });

      return () => {
        window.removeEventListener("scroll", handleScroll);
        observer.disconnect();
      };
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFeaturesHovered(false);
        setIsIndustriesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".features-nav-container")) {
        setIsFeaturesHovered(false);
      }
      if (
        !target.closest(".industries-nav-container") &&
        !target.closest(".industries-morph-container")
      ) {
        setIsIndustriesOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const getHref = (hashHref: string) => {
    if (pathname !== "/" && hashHref.startsWith("#")) {
      return `/${hashHref}`;
    }
    return hashHref;
  };

  const navLinks = [
    { href: "/about", label: "About Us", id: "about" },
    { href: "#industries", label: "Industries", id: "industries" },
    { href: "#the-features", label: "Features", id: "the-features" },
    { href: "/pricing", label: "Pricing", id: "pricing" },
    // { href: "#faq", label: "FAQ", id: "faq" },
  ];

  return (
    <header
      id="navbar"
      className={`w-full fixed top-0 left-0 z-[100] transition-all duration-300 px-3 sm:px-6 md:px-8 lg:px-12 ${
        pathname !== "/"
          ? "bg-[#8270EF] backdrop-blur-md border-b border-white/20 shadow-lg  sm:py-3"
          : isScrolled
            ? "bg-primary/90 backdrop-blur-md shadow-xl border-b border-white/20  sm:py-3"
            : "py-3 sm:py-4"
      }`}
    >
      {/* DESKTOP 2-STAGE MORPHING EXPANDABLE INDUSTRIES CAPSULE (Increases length first, then height) */}
      <IndustriesMegaMenu
        open={isIndustriesOpen}
        onClose={() => setIsIndustriesOpen(false)}
      />

      {/* MOBILE FLOATING HEADER */}
      <div
        className={`
    grid lg:hidden grid-cols-[1fr_auto_1fr]  items-center w-full
    rounded-2xl px-3 py-2
    backdrop-blur-xl ${isScrolled ? "mt-4" : ""}
    ${pathname !== "/" ? "bg-transparent" : ""}
  `}
      >
        {/* Left: Menu Trigger */}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition-all hover:bg-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span
              className="flex flex-col justify-center gap-1 w-[18px]"
              id="mobile-menu-bars"
            >
              <span
                className={`block h-0.5 w-[18px] rounded-full bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-[18px] rounded-full bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Center: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="Vinimay home"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white p-1">
            <Image
              src="/vinimay_v_logo.png"
              alt=""
              width={56}
              height={56}
              quality={100}
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-white">
            Vinimay
          </span>
        </Link>

        {/* Right: Login Button */}
        <div className="flex justify-end">
          <a
            href={getAppUrl("/client-login")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center rounded-xl bg-slate-950 px-4 text-xs font-bold text-white transition-all hover:bg-black active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Login
          </a>
        </div>
      </div>
      {/* DESKTOP TOP BAR (lg and above) */}
      <div className="hidden lg:flex max-w-7xl mx-auto items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-purple-100 overflow-hidden  p-1 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0 shadow-sm">
            <Image
              src="/vinimay_v_logo.png"
              alt="Vinimay Logo"
              width={28}
              height={28}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-xl font-bold uppercase tracking-tight text-white">
            Vinimay
          </span>
        </Link>

        {/* Center Floating Pill Menu */}
        <nav className="flex items-center bg-white/15 backdrop-blur-md border border-white/25 rounded-full p-1 px-1.5 shadow-sm text-xs font-semibold">
          {navLinks.map((link) => {
            const isActive =
              link.id === "pricing"
                ? pathname === "/pricing"
                : effectiveActiveSection === link.id;

            if (link.id === "industries") {
              return (
                <div
                  key={link.id}
                  className="relative industries-nav-container"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsIndustriesOpen(true);
                      setIsFeaturesHovered(false);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                      isActive || isIndustriesOpen
                        ? "bg-primary text-white shadow-sm font-bold"
                        : "text-white/85 hover:text-white hover:bg-white/10"
                    }`}
                    aria-expanded={isIndustriesOpen}
                    aria-haspopup="true"
                  >
                    <OsmoRoll>{link.label}</OsmoRoll>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                  </button>
                </div>
              );
            }

            if (link.id === "the-features") {
              return (
                <div
                  key={link.id}
                  className="relative features-nav-container"
                  onClick={handleMouseEnter}
                  // onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsFeaturesHovered((prev) => !prev);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                      isActive || isFeaturesHovered
                        ? "hover:bg-white/10 text-white shadow-sm font-bold"
                        : "text-white/85 hover:text-white hover:bg-white/10"
                    }`}
                    aria-expanded={isFeaturesHovered}
                    aria-haspopup="true"
                  >
                    <OsmoRoll>{link.label}</OsmoRoll>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 opacity-80 ${
                        isFeaturesHovered ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop Dropdown Mega-Menu Card */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[600px] transition-all duration-200 z-50 ${
                      isFeaturesHovered
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                  >
                    <div className="bg-[#17141f]/95 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/60 rounded-2xl p-4 text-[#f4f2f8]">
                      {/* Header Badge */}
                      <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#a9a3bd]">
                            Business Operations Suite
                          </span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          100% Free Forever
                        </span>
                      </div>

                      {/* 2-Column Grid */}
                      <div className="grid grid-cols-2 gap-2">
                        {FEATURE_ITEMS.map((item) => {
                          const IconComponent = item.icon;
                          if (item.href) {
                            return (
                              <Link
                                key={item.title}
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setIsFeaturesHovered(false);
                                  setIsMobileMenuOpen(false);
                                  if (item.href)
                                    navigateWithTransition(item.href);
                                }}
                                className="group/item flex items-start gap-3 p-3 rounded-xl border border-[#2e2a3d] bg-[#211d2e] hover:border-[#4a4466] hover:bg-[#282336] transition-all text-left w-full cursor-pointer"
                              >
                                <div
                                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.bgLight} ${item.color} ${item.bgHover} group-hover/item:text-white transition-all shadow-xs`}
                                >
                                  <IconComponent className="w-4 h-4 transition-transform group-hover/item:scale-110" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs font-semibold text-[#f4f2f8] group-hover/item:text-[#e3b5d8] flex items-center justify-between transition-colors">
                                    <span>{item.title}</span>
                                    <span className="text-[9px] font-semibold text-[#e3b5d8] bg-white/10 px-1.5 py-0.5 rounded border border-white/15">
                                      View Page →
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-[#a9a3bd] leading-snug line-clamp-2 mt-0.5">
                                    {item.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          }

                          return (
                            <button
                              key={item.title}
                              type="button"
                              onClick={(e) =>
                                handleFeatureClick(e, item.cardIndex, item.href)
                              }
                              className="group/item flex items-start gap-3 p-3 rounded-xl border border-[#2e2a3d] bg-[#211d2e] hover:border-[#4a4466] hover:bg-[#282336] transition-all text-left w-full cursor-pointer"
                            >
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.bgLight} ${item.color} ${item.bgHover} group-hover/item:text-white transition-all shadow-xs`}
                              >
                                <IconComponent className="w-4 h-4 transition-transform group-hover/item:scale-110" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-semibold text-[#f4f2f8] group-hover/item:text-[#e3b5d8] flex items-center justify-between transition-colors">
                                  <span>{item.title}</span>
                                </div>
                                <p className="text-[11px] text-[#a9a3bd] leading-snug line-clamp-2 mt-0.5">
                                  {item.description}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Bottom Footer Bar */}
                      <div className="mt-3 pt-3 border-t border-[#2e2a3d] flex items-center justify-between text-xs bg-[#1a1624] -mx-4 -mb-4 px-4 py-2.5 rounded-b-2xl">
                        <button
                          type="button"
                          onClick={(e) => handleFeatureClick(e, 6)}
                          className="flex items-center gap-1.5 text-[11px] font-semibold text-[#a9a3bd] hover:text-[#f4f2f8] transition-colors cursor-pointer"
                        >
                          <Truck className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Trip &amp; Fleet Logistics</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleFeatureClick(e, -1)}
                          className="flex items-center gap-1 text-[11px] font-bold text-[#e3b5d8] hover:underline transition-colors cursor-pointer"
                        >
                          <span>Explore Interactive Tour</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.id}
                href={getHref(link.href)}
                className={`px-3.5 py-1.5 rounded-full transition-all ${
                  isActive
                    ? "bg-primary text-white shadow-sm font-bold"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                <OsmoRoll>{link.label}</OsmoRoll>
              </a>
            );
          })}
          <a
            href="https://vinimay.sharda.co.in/knowledge-base"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            <OsmoRoll>Knowledge Center</OsmoRoll>
          </a>
        </nav>

        {/* Right Action CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href={getAppUrl("/client-login")}
            target="_blank"
            className="text-xs sm:text-sm font-semibold text-white/90 hover:text-white transition-colors px-2.5 sm:px-3 py-1.5"
          >
            <OsmoRoll>Log in</OsmoRoll>
          </Link>
          {/* <Link
            href={getAppUrl("/client-signup")}
            target="_blank"
            className="inline-flex bg-slate-950 hover:bg-black text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full border border-white/20 shadow-md hover:scale-105 transition-all"
          >
            <OsmoRoll>Sign Up</OsmoRoll>
          </Link> */}
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      <div
        id="mobile-nav"
        data-lenis-prevent
        className={`lg:hidden overflow-hidden mt-2 bg-slate-950/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl transition-all duration-300 max-h-[85vh] overflow-y-auto ${
          isMobileMenuOpen
            ? "opacity-100 py-3"
            : "!max-h-0 opacity-0 py-0 pointer-events-none"
        }`}
      >
        <div
          id="mobile-nav-content"
          className="p-4 sm:p-5 flex flex-col gap-1 text-sm font-semibold text-white/95"
        >
          {navLinks.map((link) => {
            const isActive =
              link.id === "pricing"
                ? pathname === "/pricing"
                : effectiveActiveSection === link.id;

            if (link.id === "industries") {
              return (
                <div key={link.id} className="flex flex-col">
                  {/* Full Row Click Event for Industries on Mobile */}
                  <button
                    type="button"
                    onClick={() => setIsMobileIndustriesOpen((prev) => !prev)}
                    className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl hover:bg-white/15 text-white/90 hover:text-white transition-all text-left cursor-pointer"
                  >
                    <span className="font-semibold text-white/95">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-white/70">
                      <span className="text-[11px] font-medium opacity-80">
                        {isMobileIndustriesOpen ? "Hide" : "12 Solutions"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isMobileIndustriesOpen
                            ? "rotate-180 text-white"
                            : "text-white/80"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Expanded Mobile Industries Submenu */}
                  {isMobileIndustriesOpen && (
                    <div className="py-1 my-1">
                      <IndustriesMobileList
                        onNavigate={() => setIsMobileMenuOpen(false)}
                      />
                    </div>
                  )}
                </div>
              );
            }

            if (link.id === "the-features") {
              return (
                <div key={link.id} className="flex flex-col">
                  {/* Full Row Click Event for Features on Mobile */}
                  <button
                    type="button"
                    onClick={() => setIsMobileFeaturesOpen((prev) => !prev)}
                    className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl hover:bg-white/15 text-white/90 hover:text-white transition-all text-left cursor-pointer"
                  >
                    <span className="font-semibold text-white/95">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-white/70">
                      <span className="text-[11px] font-medium opacity-80">
                        {isMobileFeaturesOpen ? "Hide" : "More"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isMobileFeaturesOpen
                            ? "rotate-180 text-white"
                            : "text-white/80"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Expanded Mobile Features Submenu */}
                  {isMobileFeaturesOpen && (
                    <div className="pl-3 pr-1 py-1.5 flex flex-col gap-1 border-l-2 border-purple-400/40 ml-4 my-1">
                      {FEATURE_ITEMS.map((item) => {
                        const IconComponent = item.icon;
                        if (item.href) {
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={(e) => {
                                e.preventDefault();
                                setIsFeaturesHovered(false);
                                setIsMobileMenuOpen(false);
                                if (item.href)
                                  navigateWithTransition(item.href);
                              }}
                              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-white/85 hover:text-white hover:bg-white/15 text-left transition-all cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${item.bgLight} ${item.color}`}
                                >
                                  <IconComponent className="w-3.5 h-3.5" />
                                </span>
                                <span className="font-medium text-slate-100">
                                  {item.title}
                                </span>
                              </div>
                              <span className="text-[10px] text-purple-300 font-bold bg-white/10 px-1.5 py-0.5 rounded">
                                View Page →
                              </span>
                            </Link>
                          );
                        }

                        return (
                          <button
                            key={item.title}
                            type="button"
                            onClick={(e) =>
                              handleFeatureClick(e, item.cardIndex, item.href)
                            }
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-white/85 hover:text-white hover:bg-white/15 text-left transition-all cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${item.bgLight} ${item.color}`}
                              >
                                <IconComponent className="w-3.5 h-3.5" />
                              </span>
                              <span className="font-medium text-slate-100">
                                {item.title}
                              </span>
                            </div>
                            <span className="text-[10px] text-white/50">
                              Explore
                            </span>
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={(e) => handleFeatureClick(e, -1)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-primary bg-white/10 hover:bg-white/15 rounded-xl transition-all cursor-pointer mt-1"
                      >
                        <span>View All 7 Modules →</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.id}
                href={getHref(link.href)}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl hover:bg-white/15 transition-all ${
                  isActive
                    ? "bg-white/15 text-white font-bold"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="https://vinimay.sharda.co.in/knowledge-base"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-3.5 py-2.5 rounded-xl hover:bg-white/15 text-white/90 hover:text-white transition-all"
          >
            Knowledge Center
          </a>
          <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between gap-2.5">
            <Link
              href={getAppUrl("/client-login")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex-1 bg-white/15 hover:bg-white/25 border border-white/20 text-white text-center py-2.5 rounded-xl font-bold backdrop-blur-md transition-all active:scale-95"
            >
              Log In
            </Link>
            {/* <a
              href={getAppUrl("/client-signup")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex-1 bg-slate-950 hover:bg-black text-white text-center py-2.5 rounded-xl font-bold shadow-lg transition-all active:scale-95"
            >
              Signup
            </a> */}
          </div>
        </div>
      </div>
    </header>
  );
}
