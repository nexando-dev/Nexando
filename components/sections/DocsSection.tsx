"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { BookOpen, Code, Zap, Users } from "lucide-react";

const DocCategory = ({
  icon: Icon,
  title,
  description,
  items,
}: {
  icon: any;
  title: string;
  description: string;
  items: string[];
}) => (
  <motion.div variants={staggerItem}>
    <Card hover>
      <div className="mb-4">
        <div className="p-3 rounded-lg bg-accent/20 w-fit">
          <Icon className="w-6 h-6 text-accent" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/60 text-sm mb-4">{description}</p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-white/70 text-sm">
            → {item}
          </li>
        ))}
      </ul>
    </Card>
  </motion.div>
);

export const DocsSection = () => {
  const categories = [
    {
      icon: BookOpen,
      title: "Getting Started",
      description: "Begin your journey with Nexando",
      items: ["Installation", "Configuration", "First steps", "Best practices"],
    },
    {
      icon: Code,
      title: "Developer Guide",
      description: "Build with our platform",
      items: ["API reference", "SDKs", "Code examples", "Webhooks"],
    },
    {
      icon: Zap,
      title: "Features",
      description: "Explore all capabilities",
      items: [
        "Core features",
        "Advanced tools",
        "Integrations",
        "Plugins",
      ],
    },
    {
      icon: Users,
      title: "Support & Help",
      description: "Get assistance when you need it",
      items: ["FAQ", "Troubleshooting", "Community", "Contact support"],
    },
  ];

  return (
    <Section id="docs" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Documentation
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Everything you need to get started and build amazing things with Nexando.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {categories.map((category, i) => (
              <DocCategory key={i} {...category} />
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Link href="/docs" className="inline-flex">
              <button className="px-8 py-3 rounded-lg bg-white/10 hover:bg-accent/20 text-white transition-colors duration-300 font-medium">
                Visit Documentation
              </button>
            </Link>
          </div>
        </SectionContent>
      </Container>
    </Section>
  );
};
