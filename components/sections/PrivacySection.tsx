"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";

export const PrivacySection = () => {
  const sections = [
    {
      title: "Data Collection",
      content:
        "We collect information necessary to provide our services. This includes personal information like name, email, and usage data.",
    },
    {
      title: "Data Usage",
      content:
        "Your data is used to improve our services, provide customer support, and personalize your experience.",
    },
    {
      title: "Data Protection",
      content:
        "We use industry-standard encryption and security practices to protect your information.",
    },
    {
      title: "Third-Party Sharing",
      content:
        "We never sell your data to third parties. We only share information with trusted partners who help us provide services.",
    },
    {
      title: "Your Rights",
      content:
        "You have the right to access, modify, or delete your personal data at any time.",
    },
    {
      title: "Contact Us",
      content:
        "Questions about privacy? Contact our privacy team at privacy@nexando.io",
    },
  ];

  return (
    <Section id="privacy" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Privacy Policy
          </SectionTitle>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            {sections.map((section, i) => (
              <motion.div key={i} variants={staggerItem} className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-3">
                  {section.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}

            <motion.p
              variants={staggerItem}
              className="text-white/60 text-sm mt-12 pt-8 border-t border-white/10"
            >
              Last updated: May 2024. We may update this policy periodically. Continued use of our
              services indicates acceptance of any changes.
            </motion.p>
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
