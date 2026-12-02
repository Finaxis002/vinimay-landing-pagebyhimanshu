import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FeaturePageLayout from "@/components/features/FeaturePageLayout";
import AllIndustriesExplorer from "@/components/industries/AllIndustriesExplorer";
import IndustryFaqSection from "@/components/industries/IndustryFaqSection";
import { getIndustryFaq } from "@/content/industryFaqData";

export const metadata: Metadata = {
  title: "Industry-Specific Billing & Inventory Solutions | Vinimay",
  description:
    "Explore Vinimay workflows for transport, travel, courier, manufacturing, property, restaurants, fitness, retail, trading and services. Manage billing and business records in one place.",
  keywords: [
    "industry billing software",
    "business accounting solutions",
    "free GST billing India",
    "transport billing software",
    "marble tile accounting",
    "restaurant POS software",
    "gym management software",
    "kirana billing software",
    "manufacturing BOM software",
    "Vinimay accounting",
  ],
};

export default function IndustriesIndexPage() {
  const allFaq = getIndustryFaq("all");

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <FeaturePageLayout
          badge="Industry-Specific Workflows"
          title="Tailored Solutions for Every Industry"
          backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80"
          lead="Explore workflows for billing, inventory and transaction records across different industries. Each solution page explains how Vinimay can support the day-to-day records your business needs."
          trustChips={[
            "Billing and inventory tools",
            "Industry-specific workflows",
            "Customer and transaction records",
          ]}
          // screenComponent={}
        >
          {/* Light Mode Grid Section */}
          <AllIndustriesExplorer />

          {/* Industry Directory FAQ Section */}
          <IndustryFaqSection
            industryTitle="Industry Solutions"
            badge={allFaq.badge}
            headline={allFaq.headline}
            subtitle={allFaq.subtitle}
            items={allFaq.items}
          />
        </FeaturePageLayout>
      </main>

      <Footer />
    </>
  );
}
