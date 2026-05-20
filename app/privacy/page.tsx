import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function PrivacyPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Privacy Policy"
        subtitle="How we protect your information."
        description="Nexando collects only the data needed to deliver our services, and we use strong safeguards to keep it private."
        highlights={[
          "Respect for user consent and data rights.",
          "Secure storage and processing practices.",
          "Transparent handling of personal information.",
        ]}
        actionText="Back to home"
        actionHref="/"
      />
      <Footer />
    </main>
  );
}
