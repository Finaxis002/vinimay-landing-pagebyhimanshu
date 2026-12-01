"use client";

import React from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FeaturePageLayout from "@/components/features/FeaturePageLayout";
import IndustryFaqSection from "@/components/industries/IndustryFaqSection";
import IndustryBlogsSection from "@/components/industries/IndustryBlogsSection";
import { getIndustryFaq } from "@/content/industryFaqData";
import { getIndustryBlogs } from "@/content/industryBlogsData";
import { IndustryPageData } from "@/content/industryPagesData";

export default function IndustryPageTemplate({
  data,
}: {
  data: IndustryPageData;
}) {
  const { hero, capabilities, workflow } = data;
  const faqData = getIndustryFaq(data.id);
  const blogsData = getIndustryBlogs(data.id);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fcfbf9] text-stone-900 selection:bg-[#635CB7] selection:text-white">
        <FeaturePageLayout
          badge={hero.badge}
          title={hero.title}
          lead={hero.lead}
          trustChips={hero.trustChips}
          workflow={workflow}
          capabilities={capabilities}
        >
          <IndustryBlogsSection industryTitle={hero.badge} data={blogsData} />

          <IndustryFaqSection
            industryTitle={hero.badge}
            badge={faqData.badge}
            headline={faqData.headline}
            subtitle={faqData.subtitle}
            items={faqData.items}
          />
        </FeaturePageLayout>
      </main>

      <Footer />
    </>
  );
}