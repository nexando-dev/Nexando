import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function CookiesPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Cookie Policy"
        subtitle="How cookies and tracking are used."
        description="We use cookies to improve site performance, personalize content, and analyze how visitors use our platform."
        highlights={[
          "Essential cookies for functionality.",
          "Analytics cookies for performance insights.",
          "No intrusive tracking without consent.",
        ]}
        actionText="Update preferences"
        actionHref="/privacy"
      />
      <Footer />
    </main>
  );
}
