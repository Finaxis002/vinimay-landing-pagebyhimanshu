import dynamic from "next/dynamic";
import Loader from "@/components/sections/Loader";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Goal from "@/components/sections/Goal";
import StickyCurtainStack from "@/components/common/StickyCurtainStack";
import AskVinimayWidget from "@/components/common/AskVinimayWidget";
import PageSpeaker from "@/components/common/PageSpeaker";

// Dynamic imports for below-the-fold components to reduce initial mobile bundle and TBT
const WhatIsVinimay = dynamic(
  () => import("@/components/sections/WhatIsVinimay"),
);
const ChaosToClarity = dynamic(
  () => import("@/components/sections/ChaosToClarity"),
);
const Industries = dynamic(() => import("@/components/sections/Industries"));
const HowItWorks = dynamic(() => import("@/components/sections/HowItWorks"));
// const AccountingSolutions = dynamic(() => import("@/components/sections/AccountingSolutions"));
const SoftwareTour = dynamic(
  () => import("@/components/sections/SoftwareTour"),
);
const HowToCreateBill = dynamic(
  () => import("@/components/sections/HowToCreateBill"),
);
const FeaturesOrbital = dynamic(
  () => import("@/components/sections/FeaturesOrbital"),
);
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials"),
);
const Faq = dynamic(() => import("@/components/sections/Faq"));
const Footer = dynamic(() => import("@/components/sections/Footer"));

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Goal />
        <WhatIsVinimay />
        {/* <ChaosToClarity /> */}
        <Industries />
        <HowItWorks />
        <StickyCurtainStack>
          <div className="curtain-panel relative z-10">
            <HowToCreateBill />
          </div>

          <div className="curtain-panel relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.65)]">
            <FeaturesOrbital />
          </div>
        </StickyCurtainStack>

        <SoftwareTour />

        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <AskVinimayWidget />
    </>
  );
}
