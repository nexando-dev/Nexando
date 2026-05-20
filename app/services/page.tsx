import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function ServicesPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Services & Capabilities"
        subtitle="Delivering end-to-end solutions for modern digital products."
        description="From strategy and product design to AI-powered systems and scalable infrastructure, Nexando helps teams build with confidence."
        highlights={[
          "Product strategy and experience design.",
          "Custom web and mobile platforms.",
          "AI and data-driven system design.",
        ]}
        cards={[
          { title: "Digital Experiences", details: "Beautiful, accessible web and mobile products that engage users and convert audiences." },
          { title: "AI-Powered Systems", details: "Intelligent tools that use data and automation to reduce friction and accelerate growth." },
          { title: "Creative Ventures", details: "Brand-driven digital products that merge design, storytelling, and technology." },
          { title: "Scalable Infrastructure", details: "Flexible platforms designed to support expansion, performance, and operational stability." },
        ]}
        actionText="Start a project"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
