"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Shield, Lock, Eye, Key, AlertCircle, CheckCircle } from "lucide-react";

const SecurityFeature = ({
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

export const SecuritySection = () => {
  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-level encryption and security protocols protect your data 24/7.",
    },
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description:
        "All data in transit and at rest is encrypted with industry-standard algorithms.",
    },
    {
      icon: Eye,
      title: "Privacy First",
      description:
        "Your data belongs to you. We never sell or share your information.",
    },
    {
      icon: Key,
      title: "Access Control",
      description:
        "Fine-grained permissions and role-based access control for your team.",
    },
    {
      icon: AlertCircle,
      title: "Security Monitoring",
      description:
        "Real-time threat detection and automated response systems.",
    },
    {
      icon: CheckCircle,
      title: "Compliance Ready",
      description:
        "GDPR, HIPAA, SOC 2, and ISO 27001 certified compliance.",
    },
  ];

  return (
    <Section id="security" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Security & Compliance
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Your security is our top priority. Enterprise-grade protection for your peace of mind.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, i) => (
              <SecurityFeature key={i} {...feature} />
            ))}
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
