"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";

export const CookiesSection = () => {
  const sections = [
    {
      title: "What are Cookies?",
      content:
        "Cookies are small files placed on your device when you visit our website. They help us remember your preferences and improve your experience.",
    },
    {
      title: "Types of Cookies",
      content:
        "We use essential cookies for functionality, analytics cookies to understand how you use our site, and marketing cookies to show relevant content.",
    },
    {
      title: "Essential Cookies",
      content:
        "These cookies are necessary for our website to function properly. They enable basic functionality like page navigation and access to secure areas.",
    },
    {
      title: "Analytics Cookies",
      content:
        "We use analytics cookies to understand how visitors interact with our website, helping us improve the user experience.",
    },
    {
      title: "Marketing Cookies",
      content:
        "These cookies track your browsing patterns to provide personalized content and relevant advertisements.",
    },
    {
      title: "Cookie Control",
      content:
        "You can control cookies through your browser settings. You can block cookies entirely or receive a warning before they are placed. Please note that disabling cookies may affect website functionality.",
    },
    {
      title: "Third-Party Cookies",
      content:
        "Some third-party services we use may set their own cookies. We recommend reviewing their privacy policies for more information.",
    },
  ];

  return (
    <Section id="cookies" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Cookie Policy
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
              Last updated: May 2024. For more information about cookies and your privacy rights,
              please contact us at privacy@nexando.io
            </motion.p>
          </motion.div>
        </SectionContent>
      </Container>
    </Section>
  );
};
