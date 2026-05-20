import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function DocsPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Documentation Hub"
        subtitle="Browse guides, references, and integration resources."
        description="The Nexando documentation includes everything you need to get started, build integrations, and grow with our platform."
        highlights={[
          "Getting Started guides for first-time users.",
          "API reference and integration examples.",
          "Support resources for development and operations.",
        ]}
        cards={[
          { title: "Getting Started", details: "Install, configure, and launch your first project with step-by-step guidance." },
          { title: "Developer Guide", details: "Use official SDKs, API examples, and integration patterns to build faster." },
          { title: "Support Resources", details: "Find FAQs, troubleshooting tips, and assistance when you need it." },
          { title: "Security & Compliance", details: "Learn how Nexando protects data and meets regulatory requirements." },
        ]}
        actionText="Read the docs"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
