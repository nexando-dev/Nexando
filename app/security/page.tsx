import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function SecurityPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Security & Trust"
        subtitle="A security-first approach for every product we build."
        description="Nexando maintains strong security practices, third-party audits, and compliance measures to protect your data."
        highlights={[
          "Strong data protection and encryption.",
          "Regular audits and monitoring.",
          "Privacy-first operating principles.",
        ]}
        cards={[
          { title: "Data Protection", details: "Encryption in transit and at rest with strict access controls." },
          { title: "Compliance", details: "Built to support GDPR, HIPAA, SOC 2, and ISO certification readiness." },
          { title: "Monitoring", details: "Proactive security monitoring and incident response for mission-critical services." },
        ]}
        actionText="Request security info"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
