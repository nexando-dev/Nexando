"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Code2, Zap, GitBranch, Database } from "lucide-react";

const APIFeature = ({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) => (
  <motion.div variants={staggerItem}>
    <Card>
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-accent/20">
          <Icon className="w-6 h-6 text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
          <p className="text-white/60 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  </motion.div>
);

export const APISection = () => {
  const features = [
    {
      icon: Code2,
      title: "RESTful API",
      description:
        "Modern, well-documented API endpoints with comprehensive error handling and rate limiting.",
    },
    {
      icon: Zap,
      title: "Real-time Webhooks",
      description:
        "Receive instant notifications when events occur in your account.",
    },
    {
      icon: GitBranch,
      title: "SDKs & Libraries",
      description:
        "Official SDKs for JavaScript, Python, Go, Ruby, and more.",
    },
    {
      icon: Database,
      title: "GraphQL Support",
      description:
        "Query exactly the data you need with our flexible GraphQL API.",
    },
  ];

  return (
    <Section id="api" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            API & Integrations
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Powerful APIs and integrations to connect everything you need.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, i) => (
              <APIFeature key={i} {...feature} />
            ))}
          </motion.div>

          <div className="mt-16 p-8 rounded-lg bg-white/5 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-2">
                  Ready to integrate?
                </h3>
                <p className="text-white/60">
                  Check our API documentation to get started in minutes.
                </p>
              </div>
              <button className="px-6 py-3 rounded-lg bg-accent hover:bg-accent/90 text-black font-semibold transition-colors duration-300 whitespace-nowrap">
                View API Docs
              </button>
            </div>
          </div>
        </SectionContent>
      </Container>
    </Section>
  );
};
