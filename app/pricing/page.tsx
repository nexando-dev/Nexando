import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function PricingPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Pricing"
        subtitle="Simple, transparent pricing for growing projects."
        description="Choose the perfect plan for your needs. Scale up or down anytime while keeping budget and growth aligned."
        highlights={[
          "Starter plan for small initiatives.",
          "Professional plan for growing teams.",
          "Enterprise support for large organizations.",
        ]}
        cards={[
          { title: "Starter", details: "Perfect for early-stage projects looking for a reliable, entry-level option." },
          { title: "Professional", details: "Designed for teams that need more flexibility, integrations, and support." },
          { title: "Enterprise", details: "Custom plans and dedicated support for complex initiatives." },
        ]}
        actionText="Contact sales"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
