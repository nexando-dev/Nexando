import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function RoadmapPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Roadmap & Future Plans"
        subtitle="What’s next for Nexando."
        description="We’re building new capabilities around AI, collaboration, and connectivity to power the next generation of platforms."
        highlights={[
          "Expanded developer tooling and APIs.",
          "Deeper integrations for partner ecosystems.",
          "New community and collaboration experiences.",
        ]}
        cards={[
          { title: "AI-driven products", details: "Enhanced automation and intelligent workflows across the platform." },
          { title: "Partner ecosystems", details: "Stronger integrations with third-party services and tools." },
          { title: "Growth enablement", details: "Tools that help teams scale faster and deliver more value." },
        ]}
        actionText="Share feedback"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
