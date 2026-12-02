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
  title: "Free GST Billing, Inventory & Accounting Software | Vinimay",
  description:
    "Manage GST and non-GST billing, product stock, customer and supplier balances, and business reports in one place. Share invoices on WhatsApp with Vinimay.",
  keywords: [
    "free GST billing software India",
    "business billing software India",
    "GST billing and inventory software",
    "online invoicing and accounting software",
  ],
};

const GENERAL_WORKFLOW: WorkflowSectionData = {
  titlePrefix: "Manage daily billing in",
  handwrittenScript: "one clear",
  titleSuffix: "workflow",
  subtitle:
    "Create bills, record purchases, and keep stock and customer balances together.",
  steps: [
    {
      id: "gen-step-1",
      title: "Set Up Your Business Profile",
      description:
        "Add your business details and GSTIN, then set up the invoice details you want customers to see.",
      category: "BUSINESS DETAILS • INVOICE SETUP",
      badgeTime: "STEP 01",
      badgeTag: "SETUP",
      previewVariant: "catalog",
    },
    {
      id: "gen-step-2",
      title: "Add Products, Services & Parties",
      description:
        "Add the products or services you sell, along with customer and supplier details for billing and records.",
      category: "PRODUCTS • CUSTOMERS • SUPPLIERS",
      badgeTime: "STEP 02",
      badgeTag: "CATALOG & PARTIES",
      previewVariant: "inventory",
    },
    {
      id: "gen-step-3",
      title: "Create & Share Bills on WhatsApp",
      description:
        "Add items, quantities, and applicable taxes, then download the invoice PDF or share it with your customer on WhatsApp.",
      category: "GST BILLING • PDF SHARING",
      badgeTime: "STEP 03",
      badgeTag: "INVOICING",
      previewVariant: "billing",
    },
    {
      id: "gen-step-4",
      title: "Record Payments & Review Balances",
      description:
        "Record customer receipts and supplier payments, then review outstanding balances across your accounts.",
      category: "PAYMENTS • CUSTOMER & SUPPLIER ACCOUNTS",
      badgeTime: "STEP 04",
      badgeTag: "PAYMENTS & BALANCES",
      previewVariant: "reports",
    },
    {
      id: "gen-step-5",
      title: "Review Stock & Business Reports",
      description:
        "Check product stock and review the GST and accounting reports available in your account to understand business activity.",
      category: "STOCK • GST & ACCOUNTING REPORTS",
      badgeTime: "STEP 05",
      badgeTag: "REPORTS & STOCK",
      previewVariant: "reports",
    },
  ],
};

const GENERAL_CAPABILITIES: CapabilitiesSectionData = {
  eyebrow: "BUSINESS TOOLS ACROSS INDUSTRIES",
  headline: "Bring billing, stock and business accounts together",
  subtitle:
    "Connect day-to-day invoicing with product stock, party balances, and business reports.",
  items: [
    {
      number: "01",
      title: "GST & Non-GST Invoicing",
      description:
        "Create GST invoices and non-GST bills with product details and applicable taxes. Download invoice PDFs or share them with customers through WhatsApp.",
    },
    {
      number: "02",
      title: "Product Stock Tracking",
      description:
        "Record product quantities with sales and purchase entries, organize items using the units your business works with, and review stock levels and low-stock alerts.",
    },
    {
      number: "03",
      title: "Customer & Supplier Balances",
      description:
        "Record receipts and payments, then review outstanding balances in customer and supplier accounts. Share statements or payment reminders when you need to follow up.",
    },
    {
      number: "04",
      title: "Purchase & Payment Records",
      description:
        "Keep purchase entries, payments, and other business transactions organized alongside your sales and customer records.",
    },
    {
      number: "05",
      title: "Business & GST Reports",
      description:
        "Review the GST and accounting reports available in your account to understand business activity and prepare information for your accountant.",
    },
    {
      number: "06",
      title: "Online Access",
      description:
        "Open Vinimay in a web browser to manage billing and business records without installing traditional desktop billing software.",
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
          badge="GENERAL BUSINESS, TRADERS & SERVICES"
          statusText="BILLING, STOCK & BUSINESS REPORTS"
          editionText="100% FREE"
          title="GST Billing, Inventory & Accounting for Every Business"
          lead="Create GST and non-GST invoices, track products and purchases, manage customer and supplier balances, and review business reports in one place. Share invoice PDFs on WhatsApp and access Vinimay in your browser."
          ctaLabel="See How Billing Works"
          briefBottomLeft="GST & Non-GST Billing"
          briefBottomRight="WhatsApp PDF Sharing"
          trustChips={[
            "GST & non-GST billing",
            "Stock and party balances",
            "WhatsApp invoice sharing",
          ]}
          workflow={GENERAL_WORKFLOW}
          capabilities={GENERAL_CAPABILITIES}
        >
          <IndustryBlogsSection
            industryTitle="General Business, Traders & Services"
            data={generalBlogs}
          />
          <IndustryFaqSection
            industryTitle="General Business, Traders & Services"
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
