import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section, SectionTitle } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";

const pageData: Record<string, {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  cards?: { title: string; details: string; }[];
  actionText: string;
  actionHref: string;
  additional?: string[];
}> = {
  about: {
    title: "About Nexando",
    subtitle: "A modern innovation ecosystem for ambitious teams.",
    description:
      "Nexando brings together visionary thinkers, creative builders, and digital innovators to build products, platforms, and experiences that matter.",
    highlights: [
      "Future-oriented innovation focused on scalable growth.",
      "A collaborative approach across design, engineering, and strategy.",
      "Support for digital ventures, AI solutions, and creative products.",
    ],
    cards: [
      {
        title: "Our Mission",
        details:
          "To create an ecosystem where bold ideas become real products and strong digital brands.",
      },
      {
        title: "What We Value",
        details:
          "Transparency, speed, quality, and human-centered innovation in every step of the journey.",
      },
      {
        title: "Who We Serve",
        details:
          "Startups, enterprises, and creative teams that want to bring future-ready digital experiences to life.",
      },
    ],
    actionText: "Contact our team",
    actionHref: "/contact",
    additional: [
      "Nexando is designed to scale with teams from launch through growth.",
      "We combine product strategy, technology execution, and operational excellence.",
    ],
  },
  services: {
    title: "Services & Capabilities",
    subtitle: "Delivering end-to-end solutions for modern digital products.",
    description:
      "From strategy and product design to AI-powered systems and scalable infrastructure, Nexando helps teams build with confidence.",
    highlights: [
      "Product strategy and experience design.",
      "Custom web and mobile platforms.",
      "AI and data-driven system design.",
    ],
    cards: [
      {
        title: "Digital Experiences",
        details:
          "Beautiful, accessible web and mobile products that engage users and convert audiences.",
      },
      {
        title: "AI-Powered Systems",
        details:
          "Intelligent tools that use data and automation to reduce friction and accelerate growth.",
      },
      {
        title: "Creative Ventures",
        details:
          "Brand-driven digital products that merge design, storytelling, and technology.",
      },
      {
        title: "Scalable Infrastructure",
        details:
          "Flexible platforms designed to support expansion, performance, and operational stability.",
      },
    ],
    actionText: "Start a project",
    actionHref: "/contact",
  },
  docs: {
    title: "Documentation Hub",
    subtitle: "Browse guides, references, and integration resources.",
    description:
      "The Nexando documentation includes everything you need to get started, build integrations, and grow with our platform.",
    highlights: [
      "Getting Started guides for first-time users.",
      "API reference and integration examples.",
      "Support resources for development and operations.",
    ],
    cards: [
      {
        title: "Getting Started",
        details: "Install, configure, and launch your first project with step-by-step guidance.",
      },
      {
        title: "Developer Guide",
        details: "Use official SDKs, API examples, and integration patterns to build faster.",
      },
      {
        title: "Support Resources",
        details: "Find FAQs, troubleshooting tips, and assistance when you need it.",
      },
      {
        title: "Security & Compliance",
        details: "Learn how Nexando protects data and meets regulatory requirements.",
      },
    ],
    actionText: "Read the docs",
    actionHref: "/contact",
  },
  contact: {
    title: "Contact Nexando",
    subtitle: "Need help or want to explore a partnership? We’re ready to listen.",
    description:
      "Use the form below to send a message to our team. We typically respond within one business day.",
    highlights: [
      "Fast response for product inquiries.",
      "Custom proposals for startups and enterprises.",
      "Support for existing customers and partners.",
    ],
    actionText: "Back to home",
    actionHref: "/",
  },
  pricing: {
    title: "Pricing Plans",
    subtitle: "Flexible plans for teams at every stage.",
    description:
      "Nexando offers transparent pricing with options for growing startups, established teams, and enterprise customers.",
    highlights: [
      "Starter plans for early growth.",
      "Professional options with premium support.",
      "Enterprise packages with custom services.",
    ],
    cards: [
      {
        title: "Starter",
        details: "Perfect for small teams and early-stage projects.",
      },
      {
        title: "Professional",
        details: "Designed for growing companies who need extra support.",
      },
      {
        title: "Enterprise",
        details: "Custom solutions, dedicated support, and SLA guarantees.",
      },
    ],
    actionText: "Discuss pricing",
    actionHref: "/contact",
  },
  security: {
    title: "Security & Trust",
    subtitle: "A security-first approach for every product we build.",
    description:
      "Nexando maintains strong security practices, third-party audits, and compliance measures to protect your data.",
    highlights: [
      "GDPR, HIPAA, SOC 2, and ISO 27001 readiness.",
      "Regular penetration testing and audit cycles.",
      "Encrypted data handling and access controls.",
    ],
    cards: [
      {
        title: "Data Protection",
        details: "Encryption in transit and at rest, strong access controls, and secure storage practices.",
      },
      {
        title: "Compliance",
        details: "Built to help you meet regulatory requirements with privacy-focused systems.",
      },
      {
        title: "Monitoring",
        details: "Proactive monitoring, logging, and alerting for mission-critical services.",
      },
    ],
    actionText: "Request security info",
    actionHref: "/contact",
  },
  roadmap: {
    title: "Roadmap & Future Plans",
    subtitle: "What’s next for Nexando.",
    description:
      "We’re building new capabilities around AI, collaboration, and connectivity to power the next generation of platforms.",
    highlights: [
      "Expanded developer tooling and APIs.",
      "Deeper integrations for partner ecosystems.",
      "New community and collaboration experiences.",
    ],
    cards: [
      {
        title: "AI-driven products",
        details: "Enhanced automation and intelligent workflows across the platform.",
      },
      {
        title: "Partner ecosystems",
        details: "Stronger integrations with third-party services and tools.",
      },
      {
        title: "Growth enablement",
        details: "Tools that help teams scale faster and deliver more value.",
      },
    ],
    actionText: "Share feedback",
    actionHref: "/contact",
  },
  blog: {
    title: "Nexando Blog",
    subtitle: "Insights from product, design, and innovation leaders.",
    description:
      "Explore stories, best practices, and trends that shape how digital experiences are built today.",
    highlights: [
      "Industry trends and strategy.",
      "Product and design insights.",
      "Technical case studies and guides.",
    ],
    cards: [
      {
        title: "Innovation trends",
        details: "Stay ahead with the latest thinking in digital product development.",
      },
      {
        title: "Design systems",
        details: "Learn how to build consistent, usable interfaces for modern audiences.",
      },
      {
        title: "Scaling products",
        details: "Best practices for growing platforms without sacrificing quality.",
      },
    ],
    actionText: "Explore more posts",
    actionHref: "/contact",
  },
  api: {
    title: "API Reference",
    subtitle: "Integrate Nexando with confidence.",
    description:
      "Our APIs are built to make integrations easy, performant, and secure.",
    highlights: [
      "RESTful endpoints with clear responses.",
      "Webhooks for real-time updates.",
      "SDK support for popular languages.",
    ],
    cards: [
      {
        title: "Authentication",
        details: "Secure access with token-based authentication and role controls.",
      },
      {
        title: "Webhooks",
        details: "Receive instant event data for critical workflows and automation.",
      },
      {
        title: "Client libraries",
        details: "Official SDKs to help you integrate faster and more reliably.",
      },
    ],
    actionText: "See developer docs",
    actionHref: "/docs",
  },
  community: {
    title: "Community & Collaboration",
    subtitle: "Join a network of founders, designers, and builders.",
    description:
      "Nexando’s community supports sharing ideas, learning together, and collaborating on meaningful projects.",
    highlights: [
      "Live discussions and mentorship.",
      "Events, workshops, and shared resources.",
      "Collaborative projects and community initiatives.",
    ],
    cards: [
      {
        title: "Peer support",
        details: "Find answers, share progress, and connect with others building similar products.",
      },
      {
        title: "Events",
        details: "Participate in monthly sessions, fireside chats, and collaborative workshops.",
      },
      {
        title: "Shared knowledge",
        details: "Tap into templates, playbooks, and best practices from the community.",
      },
    ],
    actionText: "Join now",
    actionHref: "/contact",
  },
  support: {
    title: "Support & Help",
    subtitle: "We’re here whenever you need us.",
    description:
      "Access self-service resources or reach out to our team for direct assistance.",
    highlights: [
      "Knowledge base and documentation.",
      "Response-focused support channels.",
      "Dedicated help for enterprise customers.",
    ],
    cards: [
      {
        title: "Self-service help",
        details: "Browse guides, FAQs, and troubleshooting content.",
      },
      {
        title: "Live support",
        details: "Get in touch with a support specialist when you need urgent help.",
      },
      {
        title: "Priority access",
        details: "Premium support plans for teams with high-impact needs.",
      },
    ],
    actionText: "Get support",
    actionHref: "/contact",
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "How we protect your information.",
    description:
      "Nexando collects only the data needed to deliver our services, and we use strong safeguards to keep it private.",
    highlights: [
      "Respect for user consent and data rights.",
      "Secure storage and processing practices.",
      "Transparent handling of personal information.",
    ],
    actionText: "Review compliance",
    actionHref: "/compliance",
  },
  terms: {
    title: "Terms of Service",
    subtitle: "The agreement that governs our relationship.",
    description:
      "Our terms describe how Nexando provides services, what’s included, and what customers can expect.",
    highlights: [
      "Clear service commitments and responsibilities.",
      "Usage expectations for all subscribers.",
      "Privacy, security, and support guidelines.",
    ],
    actionText: "Read our policies",
    actionHref: "/privacy",
  },
  cookies: {
    title: "Cookie Policy",
    subtitle: "How cookies and tracking are used.",
    description:
      "We use cookies to improve site performance, personalize content, and analyze how visitors use our platform.",
    highlights: [
      "Essential cookies for functionality.",
      "Analytics cookies for performance insights.",
      "No intrusive tracking without consent.",
    ],
    actionText: "Update preferences",
    actionHref: "/privacy",
  },
  compliance: {
    title: "Compliance Overview",
    subtitle: "Data and security controls you can trust.",
    description:
      "Nexando follows industry standards and regulatory requirements to protect your data and maintain trust.",
    highlights: [
      "GDPR, HIPAA, SOC 2, ISO 27001 readiness.",
      "Regular audits and third-party reviews.",
      "Strong internal governance and controls.",
    ],
    cards: [
      {
        title: "Audit readiness",
        details: "Regular reviews and reporting to maintain compliance with key regulations.",
      },
      {
        title: "Certifications",
        details: "Best-practice security controls aligned with global standards.",
      },
      {
        title: "Privacy-first design",
        details: "Data handling that respects consent, access rights, and transparency.",
      },
    ],
    actionText: "Contact compliance",
    actionHref: "/contact",
  },
};

export function generateMetadata({ params }: { params: { slug: string } }) {
  const page = pageData[params.slug];
  if (!page) {
    return { title: "Page not found" };
  }
  return {
    title: `${page.title} | Nexando`,
    description: page.description,
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const page = pageData[params.slug];
  if (!page) notFound();

  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <section className="relative pt-28 pb-20 md:pt-32 md:pb-24">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">
              {page.title}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {page.subtitle}
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-10">
              {page.description}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href={page.actionHref} className="inline-flex">
                <Button variant="primary" size="lg">
                  {page.actionText}
                </Button>
              </Link>
              <Link href="/" className="inline-flex">
                <Button variant="secondary" size="lg">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <SectionTitle align="left">Key details</SectionTitle>
              {page.highlights.map((highlight, index) => (
                <div key={index} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-white/80 leading-relaxed">{highlight}</p>
                </div>
              ))}
            </div>

            {params.slug === "contact" ? (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <ContactForm onClose={() => {}} />
              </div>
            ) : (
              <div className="space-y-6">
                {page.cards?.map((card, index) => (
                  <div key={index} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-2xl font-semibold text-white mb-3">{card.title}</h2>
                    <p className="text-white/70 leading-relaxed">{card.details}</p>
                  </div>
                ))}
                {page.additional?.map((item, index) => (
                  <p key={index} className="text-white/70 leading-relaxed">{item}</p>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      <Section id="related" className="bg-white/5 py-16 md:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Need help?</h3>
              <p className="text-white/70 leading-relaxed">
                If you want more information, reach out to our team and we’ll help you move forward.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
              <h3 className="text-xl font-semibold text-white mb-3">More pages</h3>
              <ul className="space-y-3 text-white/70">
                {Object.entries(pageData)
                  .filter(([key]) => key !== params.slug)
                  .slice(0, 5)
                  .map(([key, value]) => (
                    <li key={key}>
                      <Link href={`/${key}`} className="text-accent hover:text-white transition-colors">
                        {value.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Still curious?</h3>
              <p className="text-white/70 leading-relaxed">
                Explore our full platform by visiting other detail pages for features, support, and compliance.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Footer />
    </main>
  );
}
