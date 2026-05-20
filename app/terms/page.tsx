import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function TermsPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Terms of Service"
        subtitle="The agreement that governs our relationship."
        description="Our terms describe how Nexando provides services, what’s included, and what customers can expect."
        highlights={[
          "Clear service commitments and responsibilities.",
          "Usage expectations for all subscribers.",
          "Privacy, security, and support guidelines.",
        ]}
        actionText="Read our policies"
        actionHref="/privacy"
      />
      <Footer />
    </main>
  );
}
