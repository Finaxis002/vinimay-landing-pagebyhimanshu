import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FeaturePageLayout, {
  CapabilitiesSectionData,
  WorkflowSectionData,
} from "@/components/features/FeaturePageLayout";
import IndustryFaqSection from "@/components/industries/IndustryFaqSection";
import IndustryBlogsSection from "@/components/industries/IndustryBlogsSection";
import { getIndustryFaq } from "@/content/industryFaqData";
import { getIndustryBlogs } from "@/content/industryBlogsData";

export const metadata: Metadata = {
  title: "General Business Suite – Billing, Inventory & Accounts | Vinimay",
  description:
    "Complete billing, inventory, and accounting software built for general stores, retailers, traders, and services. 100% Free Forever with zero setup fees.",
  keywords: [
    "general billing software",
    "retail shop POS",
    "general store accounting software",
    "inventory management for general store",
    "free GST billing India",
    "Vinimay accounting",
  ],
};

const GENERAL_WORKFLOW: WorkflowSectionData = {
  titlePrefix: "Run your entire store in",
  handwrittenScript: "one effortless",
  titleSuffix: "daily flow",
  subtitle:
    "Built directly on Vinimay's unified POS, Inventory, and Auto-Ledger architecture.",
  steps: [
    {
      id: "gen-step-1",
      title: "Add Products, Barcode & HSN Codes",
      category: "ITEM MASTER • MRP & TAX SLABS",
      badgeTime: "STEP 1",
      badgeTag: "CATALOG",
      previewVariant: "catalog",
    },
    {
      id: "gen-step-2",
      title: "Real-Time Stock & Low-Inventory Alerts",
      category: "WAREHOUSE & COUNTER SYNC",
      badgeTime: "STEP 2",
      badgeTag: "INVENTORY",
      previewVariant: "inventory",
    },
    {
      id: "gen-step-3",
      title: "1-Click GST & Non-GST Counter Billing",
      category: "THERMAL POS • WHATSAPP PDF",
      badgeTime: "STEP 3",
      badgeTag: "BILLING",
      previewVariant: "billing",
    },
    {
      id: "gen-step-4",
      title: "Customer Khata, Credit & Payment Reminders",
      category: "PARTY LEDGER • UPI & CASH",
      badgeTime: "STEP 4",
      badgeTag: "PARTIES",
      previewVariant: "parties",
    },
    {
      id: "gen-step-5",
      title: "Instant GSTR-1, GSTR-3B & Profit Reports",
      category: "AUDIT-READY • CA EXPORT",
      badgeTime: "STEP 5",
      badgeTag: "REPORTS",
      previewVariant: "reports",
    },
  ],
};

const GENERAL_CAPABILITIES: CapabilitiesSectionData = {
  headline: "Everything your retail shop, agency, or trading desk needs",
  items: [
    {
      number: "01",
      title: "Fast GST & Non-GST Invoicing",
      description:
        "Generate thermal receipts, A4 tax invoices, or estimates in seconds with barcode scanning and instant WhatsApp PDF sharing.",
    },
    {
      number: "02",
      title: "Live Stock & Batch Tracking",
      description:
        "Every sale and purchase automatically updates stock levels across godowns and counters with low-stock reorder alerts.",
    },
    {
      number: "03",
      title: "Automated Customer & Supplier Khata",
      description:
        "Track receivables, payables, partial UPI/cash splits, and send automated payment reminders without manual diary entries.",
    },
    {
      number: "04",
      title: "Zero-Effort GSTR & CA-Ready Books",
      description:
        "Your trial balance, P&L, and GSTR-1/2B/3B summaries stay reconciled automatically—ready to share with your Chartered Accountant.",
    },
  ],
};

export default function GeneralIndustryPage() {
  const generalFaq = getIndustryFaq("general");
  const generalBlogs = getIndustryBlogs("general");

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fcfbf9] text-stone-900 selection:bg-[#635CB7] selection:text-white">
        <FeaturePageLayout
          badge="General Business & Retail"
          title="Simple Billing, Inventory & Accounts for every Business"
          lead="Add products and services, manage live stock, create GST or non-GST invoices, and handle your entire business accounting in one place."
          trustChips={[
            "🛡 100% GST & Non-GST Billing",
            "⚡ No Credit Card required",
            "⚡ Setup in Minutes",
          ]}
          workflow={GENERAL_WORKFLOW}
          capabilities={GENERAL_CAPABILITIES}
        >
          <IndustryBlogsSection
            industryTitle="General Business & Retail"
            data={generalBlogs}
          />
          <IndustryFaqSection
            industryTitle="General Business & Retail"
            badge={generalFaq.badge}
            headline={generalFaq.headline}
            subtitle={generalFaq.subtitle}
            items={generalFaq.items}
          />
        </FeaturePageLayout>
      </main>

      <Footer />
    </>
  );
}