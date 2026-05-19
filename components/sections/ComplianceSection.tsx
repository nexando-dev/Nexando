"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { CheckCircle } from "lucide-react";

const ComplianceItem = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <motion.div variants={staggerItem}>
    <Card>
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-lg bg-accent/20 flex-shrink-0">
          <CheckCircle className="w-6 h-6 text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
          <p className="text-white/60 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  </motion.div>
);

export const ComplianceSection = () => {
  const certifications = [
    {
      title: "GDPR Compliant",
      description:
        "Fully compliant with General Data Protection Regulation for EU users. We respect your data privacy rights.",
    },
    {
      title: "HIPAA Ready",
      description:
        "Meet HIPAA requirements for healthcare data protection and patient privacy.",
    },
    {
      title: "SOC 2 Type II",
      description:
        "Audited and certified for security, availability, processing integrity, confidentiality, and privacy.",
    },
    {
      title: "ISO 27001 Certified",
      description:
        "International standard for information security management systems.",
    },
    {
      title: "CCPA Compliant",
      description:
        "Comply with California Consumer Privacy Act requirements for data protection.",
    },
    {
      title: "LGPD Compliant",
      description:
        "Respect Brazilian data protection regulations for user privacy.",
    },
  ];

  return (
    <Section id="compliance" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Compliance & Certifications
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            We maintain the highest standards of security and compliance to protect your data.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {certifications.map((cert, i) => (
              <ComplianceItem key={i} {...cert} />
            ))}
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-16 p-8 rounded-lg bg-white/5 border border-white/10 text-center"
          >
            <h3 className="text-2xl font-semibold text-white mb-2">
              Security Audits
            </h3>
            <p className="text-white/70 mb-6">
              We undergo regular third-party security audits and penetration testing to ensure our
              systems remain secure.
            </p>
            <button className="px-6 py-3 rounded-lg bg-accent hover:bg-accent/90 text-black font-semibold transition-colors duration-300">
              View Security Reports
            </button>
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
