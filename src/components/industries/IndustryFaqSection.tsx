"use client";

import React from "react";
import {
  BadgeIndianRupee,
  FileCheck2,
  Printer,
  ShieldCheck,
  Building2,
  Share2,
} from "lucide-react";
import FaqFolderShowcase, {
  type FaqFolderItem,
} from "@/components/common/FaqFolderShowcase";

export interface IndustryFaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface IndustryFaqSectionProps {
  industryTitle: string;
  badge?: string;
  headline?: string;
  subtitle?: string;
  items: IndustryFaqItem[];
}

const SHEET_ICONS = [
  FileCheck2,
  Printer,
  BadgeIndianRupee,
  ShieldCheck,
  Building2,
  Share2,
];

const SHEET_ACCENTS = [
  "#8B77FF",
  "#3697c4",
  "#10B981",
  "#F59E0B",
  "#8f47cb",
  "#6366F1",
];

const FAN_PRESETS = [
  { fanRotation: -22, fanX: -50, fanY: 14 },
  { fanRotation: -12, fanX: -26, fanY: 5 },
  { fanRotation: -3, fanX: -6, fanY: 0 },
  { fanRotation: 6, fanX: 14, fanY: 3 },
  { fanRotation: 14, fanX: 28, fanY: 6 },
  { fanRotation: 22, fanX: 44, fanY: 12 },
];

export default function IndustryFaqSection({
  industryTitle,
  badge = "Help Center • FAQ",
  headline = "Frequently Asked Questions",
  subtitle,
  items,
}: IndustryFaqSectionProps) {
  const defaultSubtitle = `Everything you need to know about ${industryTitle} billing, statutory tax compliance, and workflow management in Vinimay.`;

  const folderItems: FaqFolderItem[] = items.map((item, idx) => {
    const preset = FAN_PRESETS[idx % FAN_PRESETS.length];
    return {
      id: item.id,
      question: item.question,
      answer: item.answer,
      icon: SHEET_ICONS[idx % SHEET_ICONS.length],
      sheetTitle: `${industryTitle.toUpperCase()} • 0${idx + 1}`,
      sheetBadge: "GUIDE",
      sheetAccent: SHEET_ACCENTS[idx % SHEET_ACCENTS.length],
      fanRotation: preset.fanRotation,
      fanX: preset.fanX,
      fanY: preset.fanY,
    };
  });

  return (
    <FaqFolderShowcase
      id="faq"
      badge={badge}
      headline={headline}
      subtitle={subtitle || defaultSubtitle}
      items={folderItems}
      whatsappPrompt={`Have a question specific to your ${industryTitle} operations?`}
      whatsappCta="Ask our team on WhatsApp"
      whatsappHref={`https://wa.me/919999999999?text=Hi%20Vinimay%20team,%20I%20have%20a%20query%20about%20billing%20for%20${encodeURIComponent(
        industryTitle
      )}`}
    />
  );
}
