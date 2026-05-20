import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function BlogPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Nexando Blog"
        subtitle="Insights from product, design, and innovation leaders."
        description="Explore stories, best practices, and trends that shape how digital experiences are built today."
        highlights={[
          "Industry trends and strategy.",
          "Product and design insights.",
          "Technical case studies and guides.",
        ]}
        cards={[
          { title: "Innovation trends", details: "Stay ahead with the latest thinking in digital product development." },
          { title: "Design systems", details: "Learn how to build consistent, usable interfaces for modern audiences." },
          { title: "Scaling products", details: "Best practices for growing platforms without sacrificing quality." },
        ]}
        actionText="Explore more posts"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
