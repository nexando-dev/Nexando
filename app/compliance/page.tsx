import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function CompliancePage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Compliance Overview"
        subtitle="Data and security controls you can trust."
        description="Nexando follows industry standards and regulatory requirements to protect your data and maintain trust."
        highlights={[
          "GDPR, HIPAA, SOC 2, ISO 27001 readiness.",
          "Regular audits and third-party reviews.",
          "Strong internal governance and controls.",
        ]}
        cards={[
          { title: "Audit readiness", details: "Regular reviews and reporting to maintain compliance with key regulations." },
          { title: "Certifications", details: "Best-practice security controls aligned with global standards." },
          { title: "Privacy-first design", details: "Data handling that respects consent, access rights, and transparency." },
        ]}
        actionText="Contact compliance"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
