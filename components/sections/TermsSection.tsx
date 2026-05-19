"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";

export const TermsSection = () => {
  const sections = [
    {
      title: "Acceptance of Terms",
      content:
        "By accessing and using Nexando, you accept and agree to be bound by the terms and provision of this agreement.",
    },
    {
      title: "Use License",
      content:
        "Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only.",
    },
    {
      title: "Disclaimer",
      content:
        "The materials on Nexando are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties.",
    },
    {
      title: "Limitations of Liability",
      content:
        "In no event shall Nexando or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the materials.",
    },
    {
      title: "Accuracy of Materials",
      content:
        "The materials appearing on Nexando could include technical, typographical, or photographic errors. We do not warrant that the materials on our website are accurate, complete, or current.",
    },
    {
      title: "Modifications",
      content:
        "We may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.",
    },
    {
      title: "Governing Law",
      content:
        "These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which we operate.",
    },
  ];

  return (
    <Section id="terms" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Terms of Service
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
              Last updated: May 2024. These Terms of Service are subject to change. We will notify
              users of any significant changes via email.
            </motion.p>
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
