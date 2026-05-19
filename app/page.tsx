"use client";

import { Header } from "@/components/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhatWeBuildSection } from "@/components/sections/WhatWeBuildSection";
import { DocsSection } from "@/components/sections/DocsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <WhatWeBuildSection />
      <DocsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
