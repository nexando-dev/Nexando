import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function APIPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="API Reference"
        subtitle="Integrate Nexando with confidence."
        description="Our APIs are built to make integrations easy, performant, and secure."
        highlights={[
          "RESTful endpoints with clear responses.",
          "Webhooks for real-time updates.",
          "SDK support for popular languages.",
        ]}
        cards={[
          { title: "Authentication", details: "Secure access with token-based authentication and role controls." },
          { title: "Webhooks", details: "Receive instant event data for critical workflows and automation." },
          { title: "Client libraries", details: "Official SDKs to help you integrate faster and more reliably." },
        ]}
        actionText="See developer docs"
        actionHref="/docs"
      />
      <Footer />
    </main>
  );
}
