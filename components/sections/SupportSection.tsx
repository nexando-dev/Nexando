"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { HelpCircle, Clock, Headphones, Zap } from "lucide-react";

const SupportChannel = ({
  icon: Icon,
  title,
  description,
  availability,
}: {
  icon: any;
  title: string;
  description: string;
  availability: string;
}) => (
  <motion.div variants={staggerItem}>
    <Card hover>
      <div className="mb-4">
        <div className="p-3 rounded-lg bg-accent/20 w-fit">
          <Icon className="w-6 h-6 text-accent" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/60 text-sm mb-3">{description}</p>
      <p className="text-accent text-xs font-medium">{availability}</p>
    </Card>
  </motion.div>
);

export const SupportSection = () => {
  const channels = [
    {
      icon: HelpCircle,
      title: "Knowledge Base",
      description: "Browse our comprehensive library of articles and guides.",
      availability: "Available 24/7",
    },
    {
      icon: Headphones,
      title: "Live Chat Support",
      description: "Connect with our support team for immediate assistance.",
      availability: "9 AM - 6 PM PT, Mon-Fri",
    },
    {
      icon: Clock,
      title: "Email Support",
      description: "Detailed responses to your questions within 24 hours.",
      availability: "Always available",
    },
    {
      icon: Zap,
      title: "Priority Support",
      description: "Premium support plan for enterprise customers.",
      availability: "24/7 dedicated support",
    },
  ];

  return (
    <Section id="support" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Support & Resources
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            We{"'"}re here to help you succeed. Get support through multiple channels.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          >
            {channels.map((channel, i) => (
              <SupportChannel key={i} {...channel} />
            ))}
          </motion.div>

          <div className="p-8 rounded-lg bg-white/5 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-2">
                  Still have questions?
                </h3>
                <p className="text-white/60">
                  Contact our support team, we{"'"}re always happy to help.
                </p>
              </div>
              <button className="px-6 py-3 rounded-lg bg-accent hover:bg-accent/90 text-black font-semibold transition-colors duration-300 whitespace-nowrap">
                Contact Support
              </button>
            </div>
          </div>
        </SectionContent>
      </Container>
    </Section>
  );
};
