
import FeaturePageLayout from "@/components/features/FeaturePageLayout";
import AboutSections from "@/components/sections/AboutSections";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";

import React from "react";

export default function AboutUs() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        
        <FeaturePageLayout
          badge="About VINIMAY"
          title="Accounting, Billing & POS Software "
          lead="                    Vinimay helps businesses move from scattered records to one
                    organized financial workspace. From GST invoices and
                    inventory to customers, vendors, ledgers, payments,
                    expenses, reports, and PDFs, every important workflow stays
                    connected."
          trustChips={[
            "👥 For Every Business",
            "💬 Secure & Reliable",
            "📈 Built for Growth",
          ]}
        />

        {/* Scroll sections below the hero */}
        <AboutSections />
      </main>

      <Footer/>
    </>
  );
}
