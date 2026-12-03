import type { Metadata } from "next";
import FeaturePageLayout from "@/components/features/FeaturePageLayout";
import AboutSections from "@/components/sections/AboutSections";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";

import React from "react";

export const metadata: Metadata = {
  title: "About Vinimay | Free GST Billing, Inventory & Accounting Software",
  description:
    "Learn about Vinimay—India's 100% free cloud-based GST billing, inventory management, POS, and accounting software built by Chartered Accountants for SMEs, traders, and service businesses.",
  keywords: [
    "About Vinimay",
    "free GST billing software India",
    "cloud accounting software",
    "inventory management software",
    "POS billing software",
    "Vinimay Sharda",
  ],
};

export default function AboutUs() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <FeaturePageLayout
          badge="About VINIMAY"
          title="Simple, 100% Free GST Billing & Accounting for Every Business"
          lead="Vinimay is a cloud-based billing, inventory, POS, and accounting platform built by Chartered Accountants. We help Indian businesses create GST invoices, track stock, and manage accounts effortlessly—at zero cost."
          trustChips={[
            "Built by Chartered Accountants",
            "100% Free Cloud Platform",
            "Trusted by 40,000+ Businesses",
          ]}
        />

        {/* Scroll sections below the hero */}
        <AboutSections />
      </main>

      <Footer />
    </>
  );
}
