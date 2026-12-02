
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
          lead="Store customer profiles, view complete purchase history, send automated WhatsApp payment reminders, and keep customer credit strictly under control."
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
