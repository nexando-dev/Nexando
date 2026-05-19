"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";

const RoadmapPhase = ({
  quarter,
  status,
  items,
}: {
  quarter: string;
  status: "completed" | "in-progress" | "upcoming";
  items: string[];
}) => (
  <motion.div variants={staggerItem}>
    <Card
      className={`h-full ${
        status === "completed"
          ? "bg-green-500/10 border-green-500/20"
          : status === "in-progress"
            ? "bg-blue-500/10 border-blue-500/20"
            : ""
      }`}
    >
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">{quarter}</h3>
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full ${
              status === "completed"
                ? "bg-green-500/20 text-green-400"
                : status === "in-progress"
                  ? "bg-blue-500/20 text-blue-400"
                  : "bg-white/10 text-white/60"
            }`}
          >
            {status === "completed"
              ? "Completed"
              : status === "in-progress"
                ? "In Progress"
                : "Upcoming"}
          </span>
        </div>
      </div>

      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-white/70 text-sm">
            • {item}
          </li>
        ))}
      </ul>
    </Card>
  </motion.div>
);

export const RoadmapSection = () => {
  const phases = [
    {
      quarter: "Q2 2024",
      status: "completed" as const,
      items: [
        "Core platform launch",
        "User authentication",
        "Basic analytics dashboard",
      ],
    },
    {
      quarter: "Q3 2024",
      status: "completed" as const,
      items: [
        "Mobile app beta",
        "Advanced integrations",
        "Team collaboration features",
      ],
    },
    {
      quarter: "Q4 2024",
      status: "in-progress" as const,
      items: [
        "AI-powered features",
        "Enhanced security",
        "Enterprise suite",
      ],
    },
    {
      quarter: "Q1 2025",
      status: "upcoming" as const,
      items: [
        "Global expansion",
        "Advanced customization",
        "API v2.0 release",
      ],
    },
    {
      quarter: "Q2 2025",
      status: "upcoming" as const,
      items: [
        "Machine learning models",
        "Blockchain integration",
        "Marketplace platform",
      ],
    },
    {
      quarter: "Q3 2025",
      status: "upcoming" as const,
      items: [
        "Web3 features",
        "Extended analytics",
        "Community tools",
      ],
    },
  ];

  return (
    <Section id="roadmap" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Product Roadmap
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Our vision for the future, quarter by quarter. We{"'"}re constantly innovating and improving.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {phases.map((phase, i) => (
              <RoadmapPhase key={i} {...phase} />
            ))}
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
