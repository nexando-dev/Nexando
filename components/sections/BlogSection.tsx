"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Section, SectionTitle, SectionContent } from "@/components/ui/Section";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { ArrowRight } from "lucide-react";

const BlogPost = ({
  title,
  excerpt,
  author,
  date,
  category,
}: {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
}) => (
  <motion.div variants={staggerItem}>
    <Card hover className="flex flex-col h-full group cursor-pointer">
      <div className="mb-4">
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-accent/20 text-accent">
          {category}
        </span>
      </div>
      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-white/60 text-sm mb-6 flex-1">{excerpt}</p>
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="text-xs text-white/50">
          <p className="font-medium text-white/70">{author}</p>
          <p>{date}</p>
        </div>
        <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-2 transition-transform" />
      </div>
    </Card>
  </motion.div>
);

export const BlogSection = () => {
  const posts = [
    {
      title: "The Future of Digital Innovation",
      excerpt:
        "Exploring how emerging technologies are reshaping the digital landscape and creating new opportunities.",
      author: "Sarah Chen",
      date: "May 15, 2024",
      category: "Innovation",
    },
    {
      title: "Building Scalable Solutions",
      excerpt:
        "Best practices for designing systems that can grow with your business needs.",
      author: "Alex Rodriguez",
      date: "May 10, 2024",
      category: "Development",
    },
    {
      title: "Design Trends for 2024",
      excerpt:
        "A comprehensive look at the latest design movements and how to incorporate them into your projects.",
      author: "Emma Wilson",
      date: "May 5, 2024",
      category: "Design",
    },
  ];

  return (
    <Section id="blog" className="relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <Container>
        <SectionContent>
          <SectionTitle align="center">
            Latest from Our Blog
          </SectionTitle>

          <p className="text-center text-white/60 max-w-2xl mx-auto mb-16">
            Insights, stories, and updates from the Nexando team.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {posts.map((post, i) => (
              <BlogPost key={i} {...post} />
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <button className="px-8 py-3 rounded-lg bg-white/10 hover:bg-accent/20 text-white transition-colors duration-300 font-medium">
              View All Posts
            </button>
          </div>
        </SectionContent>
      </Container>
    </Section>
  );
};
