"use client";

import { Header } from "@/components/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhatWeBuildSection } from "@/components/sections/WhatWeBuildSection";
import { VisionPhilosophySection } from "@/components/sections/VisionPhilosophySection";
import { FutureInitiativesSection } from "@/components/sections/FutureInitiativesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { DocsSection } from "@/components/sections/DocsSection";
import { APISection } from "@/components/sections/APISection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { SupportSection } from "@/components/sections/SupportSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { TermsSection } from "@/components/sections/TermsSection";
import { CookiesSection } from "@/components/sections/CookiesSection";
import { ComplianceSection } from "@/components/sections/ComplianceSection";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <WhatWeBuildSection />
      <VisionPhilosophySection />
      <FutureInitiativesSection />
      <PricingSection />
      <SecuritySection />
      <RoadmapSection />
      <BlogSection />
      <DocsSection />
      <APISection />
      <CommunitySection />
      <SupportSection />
      <PrivacySection />
      <TermsSection />
      <CookiesSection />
      <ComplianceSection />
      <CTASection />
      <Footer />
    </main>
  );
}
