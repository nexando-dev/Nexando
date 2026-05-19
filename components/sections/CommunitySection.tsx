"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Users, MessageSquare, Heart, Lightbulb } from "lucide-react";

const CommunityCard = ({
  icon: Icon,
  title,
  description,
  stat,
}: {
  icon: any;
  title: string;
  description: string;
  stat: string;
}) => (
  <motion.div variants={staggerItem}>
    <Card hover className="h-full">
      <div className="mb-4">
        <div className="p-3 rounded-lg bg-accent/20 w-fit">
          <Icon className="w-6 h-6 text-accent" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/60 text-sm mb-4 flex-1">{description}</p>
      <div className="text-2xl font-bold text-accent">{stat}</div>
    </Card>
  </motion.div>
);

export const CommunitySection = () => {
  const community = [
    {
      icon: Users,
      title: "Active Members",
      description: "Join thousands of innovators building the future",
      stat: "15K+",
    },
    {
      icon: MessageSquare,
      title: "Daily Discussions",
      description: "Engage in meaningful conversations and knowledge sharing",
      stat: "2K+",
    },
    {
      icon: Heart,
      title: "Community Love",
      description: "Share, support, and celebrate each other's wins",
      stat: "100%",
    },
    {
      icon: Lightbulb,
      title: "Shared Ideas",
      description: "Collaborate on innovative projects and initiatives",
      stat: "500+",
    },
  ];

  return (
    <Section id="community" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Join Our Community
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Connect with innovators, share ideas, and grow together.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          >
            {community.map((item, i) => (
              <CommunityCard key={i} {...item} />
            ))}
          </motion.div>

          <div className="text-center">
            <button className="px-8 py-3 rounded-lg bg-accent hover:bg-accent/90 text-black font-semibold transition-colors duration-300">
              Join Community
            </button>
          </div>
        </SectionContent>
      </Container>
    </Section>
  );
};
