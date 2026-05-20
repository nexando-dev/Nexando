"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { motion } from "framer-motion";

type PageCard = { title: string; details: string };

export type PageTemplateProps = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  cards?: PageCard[];
  actionText: string;
  actionHref: string;
  actionExternal?: boolean;
};

export const PageTemplate = ({
  title,
  subtitle,
  description,
  highlights,
  cards = [],
  actionText,
  actionHref,
  actionExternal = false,
}: PageTemplateProps) => (
  <Section className="relative pt-28 pb-24 md:pt-32 md:pb-28">
    <Container>
      <SectionContent>
        <div className="max-w-5xl mx-auto text-center">
          <SectionTitle align="center" subtitle={subtitle}>
            {title}
          </SectionTitle>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-16">
            {description}
          </p>
        </div>

        <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16"
      >
        {highlights.map((item, index) => (
          <motion.div key={index} variants={staggerItem} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-white/80 leading-relaxed">{item}</p>
          </motion.div>
        ))}
      </motion.div>

      {cards.length > 0 && (
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16"
        >
          {cards.map((card, index) => (
            <motion.div key={index} variants={staggerItem}>
              <Card hover className="h-full">
                <div className="space-y-4 p-6">
                  <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                  <p className="text-white/60 leading-relaxed">{card.details}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="text-center">
        {actionExternal ? (
          <a href={actionHref} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg">{actionText}</Button>
          </a>
        ) : (
          <Link href={actionHref}>
            <Button variant="primary" size="lg">{actionText}</Button>
          </Link>
        )}
      </div>
      </SectionContent>
    </Container>
  </Section>
);
