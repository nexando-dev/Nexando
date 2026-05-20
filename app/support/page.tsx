import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function SupportPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Support & Help"
        subtitle="We’re here whenever you need us."
        description="Access self-service resources or reach out to our team for direct assistance."
        highlights={[
          "Knowledge base and documentation.",
          "Response-focused support channels.",
          "Dedicated help for enterprise customers.",
        ]}
        cards={[
          { title: "Self-service help", details: "Browse guides, FAQs, and troubleshooting content." },
          { title: "Live support", details: "Get in touch with a support specialist when you need urgent help." },
          { title: "Priority access", details: "Premium support plans for teams with high-impact needs." },
        ]}
        actionText="Get support"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
