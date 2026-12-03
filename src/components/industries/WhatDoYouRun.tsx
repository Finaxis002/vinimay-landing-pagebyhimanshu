"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ArcHeading from "@/components/common/ArcHeading";
import {
  CheckCircle2,
  PlusCircle,
  MinusCircle,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Store,
  ArrowLeftRight,
  ShoppingBasket,
  Dumbbell,
  UtensilsCrossed,
  Building2,
  Factory,
  Plane,
  Package,
  Layers,
  Truck,
} from "lucide-react";
import { IndustryCardItem } from "./AllIndustriesExplorer";
import IndustrySearch from "./IndustrySearch";
import { OsmoRoll } from "@/components/common/OsmoRoll";
// In your AllIndustriesExplorer file, change `const ALL_INDUSTRIES` to `export const ALL_INDUSTRIES`
const ALL_INDUSTRIES: IndustryCardItem[] = [
  {
    id: "transportation",
    title: "Transportation & Freight",
    category: "logistics",
    categoryLabel: "Logistics & Fleet",
    badge: "Trip billing",
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    icon: Truck,
    accentColor: "indigo",
    tags: "TRIPS / FREIGHT / EXPENSES",
    description:
      "Record trip, route, cargo and freight details, then prepare customer invoices for transport services.",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "marbles",
    title: "Marble, Granite & Tiles",
    category: "production",
    categoryLabel: "Materials & Stones",
    badge: "Slab billing",
    badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
    icon: Layers,
    accentColor: "teal",
    tags: "SLAB SIZES / AREA / INVOICES",
    description:
      "Enter slab dimensions and quantities, review area-based amounts, and include delivery details on the customer invoice.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "courier",
    title: "Courier & Parcel Delivery",
    category: "logistics",
    categoryLabel: "Logistics & Fleet",
    badge: "Courier billing",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    icon: Package,
    accentColor: "blue",
    tags: "BOOKINGS / PARCELS / CUSTOMER BILLS",
    description:
      "Keep sender, recipient, parcel and charge details together for each courier booking and invoice.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "travels",
    title: "Tours & Travel Operators",
    category: "logistics",
    categoryLabel: "Logistics & Fleet",
    badge: "Travel billing",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    icon: Plane,
    accentColor: "purple",
    tags: "ROUTES / VEHICLES / TRIP CHARGES",
    description:
      "Organize travel dates, routes, vehicle details and trip charges before preparing a customer invoice.",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "manufacturing",
    title: "Manufacturing & Assembly",
    category: "production",
    categoryLabel: "Materials & Stones",
    badge: "BOM & production",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
    icon: Factory,
    accentColor: "rose",
    tags: "MATERIALS / PRODUCTION / STOCK",
    description:
      "Define product materials, record production quantities, and keep raw-material and finished-goods inventory connected.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "properties",
    title: "Real Estate & Builders",
    category: "services",
    categoryLabel: "Hospitality & Services",
    badge: "Property billing",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    icon: Building2,
    accentColor: "amber",
    tags: "PROPERTY / BUYER / TRANSACTIONS",
    description:
      "Keep property and buyer information with transaction, payment and billing records.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "restaurant",
    title: "Restaurant & Cafe POS",
    category: "services",
    categoryLabel: "Hospitality & Services",
    badge: "Restaurant billing",
    badgeColor: "bg-orange-100 text-orange-800 border-orange-200",
    icon: UtensilsCrossed,
    accentColor: "orange",
    tags: "MENU ITEMS / SALES / BILLS",
    description:
      "Record food and beverage sales, create customer bills, and keep product and transaction details organized.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "gyms",
    title: "Gyms & Fitness Centers",
    category: "services",
    categoryLabel: "Hospitality & Services",
    badge: "Membership billing",
    badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
    icon: Dumbbell,
    accentColor: "teal",
    tags: "MEMBERS / PLANS / PAYMENTS",
    description:
      "Organize member and plan details, record payments, and prepare bills for memberships and fitness services.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "kirana",
    title: "Kirana & Grocery Retail",
    category: "retail",
    categoryLabel: "Retail & Commerce",
    badge: "Grocery billing",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: ShoppingBasket,
    accentColor: "emerald",
    tags: "ITEMIZED BILLS / PRODUCTS / CUSTOMER RECORDS",
    description:
      "Create itemized grocery bills, record purchases and product quantities, and review customer balances.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "trading",
    title: "Wholesale & B2B Trading",
    category: "retail",
    categoryLabel: "Retail & Commerce",
    badge: "Wholesale billing",
    badgeColor: "bg-violet-100 text-violet-800 border-violet-200",
    icon: ArrowLeftRight,
    accentColor: "violet",
    tags: "GST BILLS / PURCHASES / PARTY RECORDS",
    description:
      "Create customer sales bills, record supplier purchases, and keep product and party records organized.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&auto=format&fit=crop&q=80",
  },

  {
    id: "general",
    title: "General Business & Retail",
    category: "retail",
    categoryLabel: "Retail & Commerce",
    badge: "Business billing",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    icon: Store,
    accentColor: "purple",
    tags: "BILLING / STOCK / BUSINESS RECORDS",
    description:
      "Bring invoicing, product records, purchases, customer balances and business reports together.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80",
  },
];

/**
 * Optional honest fit details, keyed by industry id.
 * Fill in only what is true for Vinimay. Empty = the column is hidden.
 * Example:
 *   gyms: { addOns: ["WhatsApp reminders"], notYet: ["Biometric attendance"] },
 */
const FIT: Record<string, { addOns?: string[]; notYet?: string[] }> = {};

const OTHER = "other";

const SEARCH_TO_INDUSTRY_ID: Record<string, string> = {
  general: "general",
  travels: "travels",
  courier: "courier",
  trip_transportation: "transportation",
  marbles: "marbles",
  restaurants_cafe: "restaurant",
  jewellery: "general",
  kirana_grocery_store: "kirana",
  manufacturing: "manufacturing",
  properties: "properties",
};

const ALL_MOBILE_ACCORDION_IDS = [OTHER, ...ALL_INDUSTRIES.map((i) => i.id)];

export default function WhatDoYouRun() {
  const [selected, setSelected] = useState<string>(OTHER);
  const [mobileOpenIds, setMobileOpenIds] = useState<string[]>(
    ALL_MOBILE_ACCORDION_IDS,
  );
  const effectiveDesktopSelected = selected;
  const desktopItem = ALL_INDUSTRIES.find(
    (i) => i.id === effectiveDesktopSelected,
  );

  const toggleMobileAccordion = (id: string) => {
    setMobileOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectFromSearch = (categoryValue: string) => {
    const targetId = SEARCH_TO_INDUSTRY_ID[categoryValue] ?? "general";
    setSelected(targetId);
    setMobileOpenIds((prev) =>
      prev.includes(targetId) ? prev : [...prev, targetId],
    );
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        document
          .getElementById(`what-run-trigger-${targetId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <section className="relative py-16 sm:py-24 bg-[#F6F4F0] text-slate-900 border-t border-slate-200/70 overflow-hidden">
      <style>{`@keyframes vm-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <ArcHeading
            as="h2"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4"
          >
            What do you run?
          </ArcHeading>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Pick your business to see what you can record and bill in Vinimay.
            Not listed? Tell us and we will answer honestly.
          </p>
        </div>

        {/* MOBILE & TABLET (< lg): Theme-matched Accordion */}
        <div className="space-y-2.5 lg:hidden">
          {[
            {
              id: OTHER,
              title: "What Do you run ?",
              subtitle: "Search 150+ business types",
              icon: MessageCircle,
              isDashed: true,
              industryItem: null as IndustryCardItem | null,
            },
            ...ALL_INDUSTRIES.map((industry) => ({
              id: industry.id,
              title: industry.title,
              subtitle: industry.categoryLabel,
              icon: industry.icon,
              isDashed: false,
              industryItem: industry,
            })),
          ].map((entry) => {
            const EntryIcon = entry.icon;
            const isOpen = mobileOpenIds.includes(entry.id);
            const triggerId = `what-run-trigger-${entry.id}`;
            const panelId = `what-run-panel-${entry.id}`;

            return (
              <div
                key={entry.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-primary/40 bg-slate-50 shadow-sm"
                    : entry.isDashed
                      ? "border-dashed border-slate-300 bg-white"
                      : "border-slate-200 bg-white"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleMobileAccordion(entry.id)}
                  className={`scroll-mt-20 flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isOpen
                      ? "bg-primary text-white"
                      : "bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isOpen
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-primary"
                      }`}
                    >
                      <EntryIcon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {entry.title}
                      </span>
                      <span
                        className={`block truncate text-xs ${
                          isOpen ? "text-white/80" : "text-slate-500"
                        }`}
                      >
                        {entry.subtitle}
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-white" : "text-slate-400"
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div
                    className={`min-h-0 overflow-hidden ${
                      isOpen ? "visible" : "invisible"
                    }`}
                  >
                    <div className="border-t border-slate-200/80 p-4 sm:p-6">
                      {entry.industryItem ? (
                        <IndustryDetailPanel item={entry.industryItem} compact />
                      ) : (
                        <OtherSearchPanel
                          onSelectCategory={handleSelectFromSearch}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP (lg+): Sidebar Tabs + Result Panel */}
        <div className="hidden lg:grid gap-6 lg:grid-cols-[20rem_1fr] lg:items-stretch">
          {/* Business picker */}
          <div className="relative">
            <div
              role="group"
              aria-label="Choose your business"
              className="flex flex-col gap-2 lg:absolute lg:inset-0 lg:overflow-y-auto"
            >
              <button
                type="button"
                aria-pressed={effectiveDesktopSelected === OTHER}
                onClick={() => setSelected(OTHER)}
                className={`flex items-center gap-2.5 rounded-full border lg:flex-1 border-dashed px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  effectiveDesktopSelected === OTHER
                    ? "bg-primary border-primary text-white"
                    : "bg-white border-slate-300 text-slate-700"
                }`}
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <OsmoRoll className="min-w-0">What Do you run ?</OsmoRoll>
              </button>
              {ALL_INDUSTRIES.map((i) => {
                const I = i.icon;
                const on = i.id === effectiveDesktopSelected;
                return (
                  <button
                    key={i.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelected(i.id)}
                    className={`flex items-center gap-2.5 rounded-full border lg:flex-1 px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      on
                        ? "bg-primary border-primary text-white"
                        : "bg-white border-slate-200 text-slate-700"
                    }`}
                  >
                    <I className="h-4 w-4 shrink-0" />
                    <OsmoRoll className="min-w-0">{i.title}</OsmoRoll>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Result panel */}
          <div
            key={effectiveDesktopSelected}
            aria-live="polite"
            className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8 lg:min-h-[42rem] motion-safe:animate-[vm-in_.45s_ease-out]"
          >
            {desktopItem ? (
              <IndustryDetailPanel item={desktopItem} />
            ) : (
              <OtherSearchPanel onSelectCategory={handleSelectFromSearch} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryDetailPanel({
  item,
  compact = false,
}: {
  item: IndustryCardItem;
  compact?: boolean;
}) {
  const Icon = item.icon;
  const fit = FIT[item.id];
  const records = item.tags.split("/").map((t) => t.trim().toLowerCase());
  const hasExtra = Boolean(fit?.addOns?.length || fit?.notYet?.length);

  return (
    <>
      {/* Hero */}
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-slate-200 ${
          compact ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[21/9]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
        <div
          className={`absolute inset-x-0 bottom-0 flex items-end gap-3 sm:gap-4 ${
            compact ? "p-4" : "p-5 sm:p-8"
          }`}
        >
          <span
            className={`flex shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm ${
              compact ? "h-10 w-10" : "h-12 w-12"
            }`}
          >
            <Icon className={compact ? "h-5 w-5" : "h-6 w-6"} />
          </span>
          <div className="min-w-0">
            <h3
              className={`font-bold tracking-tight text-white ${
                compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl"
              }`}
            >
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-white/80">
              {item.categoryLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Description + actions */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_16rem] lg:items-start lg:gap-12">
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 lg:text-lg">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-3 lg:flex-col">
          <Link
            href={`/industries/${item.id}`}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover"
          >
            See the {item.badge.toLowerCase()} workflow
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Capabilities panel */}
      <div className="mt-5 lg:pt-6">
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <div
            className={`grid divide-y divide-slate-200 md:divide-y-0 ${
              hasExtra ? "md:grid-cols-3 md:divide-x" : ""
            }`}
          >
            <FitList
              title="What you can record"
              wide={!hasExtra}
              className="bg-white"
              items={records.map(
                (r) => r.charAt(0).toUpperCase() + r.slice(1),
              )}
              icon={
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              }
            />
            {fit?.addOns?.length ? (
              <FitList
                title="Needs an add-on"
                className="bg-slate-50"
                items={fit.addOns}
                icon={
                  <PlusCircle className="h-5 w-5 shrink-0 text-amber-600" />
                }
              />
            ) : null}
            {fit?.notYet?.length ? (
              <FitList
                title="Not supported yet"
                className="bg-slate-50"
                items={fit.notYet}
                icon={
                  <MinusCircle className="h-5 w-5 shrink-0 text-rose-600" />
                }
              />
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

function OtherSearchPanel({
  onSelectCategory,
}: {
  onSelectCategory: (categoryValue: string) => void;
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-xl sm:text-3xl font-bold tracking-tight">
            What do you run?
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Search 150+ business types for an instant answer
          </p>
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
        Type your business category below—we&apos;ll immediately show whether
        Vinimay supports it out of the box and point you to the closest
        workflow.
      </p>

      <IndustrySearch
        inlineResults
        className="mt-5 max-w-2xl"
        onSelectCategory={onSelectCategory}
      />

      <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 sm:pt-6">
        <Link
          href="/industries/general"
          className="inline-flex items-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-bold text-white transition-colors"
        >
          Explore the General Suite <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function FitList({
  title,
  items,
  icon,
  wide = false,
  className = "",
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
  wide?: boolean;
  className?: string;
}) {
  return (
    <section className={`p-6 sm:p-7 ${className}`}>
      <h4 className="flex items-baseline gap-2 text-base font-semibold text-slate-900">
        {title}
        <span className="text-sm font-normal text-slate-400">
          {items.length}
        </span>
      </h4>
      <ul
        className={`mt-4 grid gap-x-8 gap-y-3 ${wide ? "sm:grid-cols-2" : ""}`}
      >
        {items.map((text) => (
          <li
            key={text}
            className="flex items-start gap-3 text-sm leading-snug text-slate-700"
          >
            {icon}
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
