"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Check } from "lucide-react";

const PricingCard = ({
  name,
  description,
  price,
  features,
  highlighted = false,
}: {
  name: string;
  description: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}) => (
  <motion.div variants={staggerItem}>
    <Card
      hover
      className={`h-full flex flex-col ${
        highlighted ? "ring-2 ring-accent" : ""
      }`}
    >
      <div className="mb-6">
        <h3 className="text-2xl font-semibold text-white mb-2">{name}</h3>
        <p className="text-white/60 text-sm">{description}</p>
      </div>

      <div className="mb-8">
        <span className="text-4xl font-bold text-white">{price}</span>
        {price !== "Custom" && (
          <span className="text-white/60 text-sm ml-2">/month</span>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <span className="text-white/80 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <button className="w-full px-4 py-3 rounded-lg bg-white/10 hover:bg-accent/20 text-white transition-colors duration-300 font-medium">
        Get Started
      </button>
    </Card>
  </motion.div>
);

export const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      description: "For small projects",
      price: "$29",
      features: [
        "Up to 5 projects",
        "Basic analytics",
        "Community support",
        "Core features",
      ],
    },
    {
      name: "Professional",
      description: "For growing teams",
      price: "$99",
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "Priority support",
        "All features",
        "Custom integrations",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: "Custom",
      features: [
        "Dedicated support",
        "Custom solutions",
        "SLA guarantee",
        "Advanced security",
        "Consulting included",
      ],
    },
  ];

  return (
    <Section id="pricing" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Simple, Transparent Pricing
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Choose the perfect plan for your needs. Scale up or down anytime.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {plans.map((plan, i) => (
              <PricingCard key={i} {...plan} />
            ))}
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
