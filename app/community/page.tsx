import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { PageTemplate } from "@/components/PageTemplate";

export default function CommunityPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <PageTemplate
        title="Community & Collaboration"
        subtitle="Join a network of founders, designers, and builders."
        description="Nexando’s community supports sharing ideas, learning together, and collaborating on meaningful projects."
        highlights={[
          "Live discussions and mentorship.",
          "Events, workshops, and shared resources.",
          "Collaborative projects and community initiatives.",
        ]}
        cards={[
          { title: "Peer support", details: "Find answers, share progress, and connect with others building similar products." },
          { title: "Events", details: "Participate in monthly sessions, fireside chats, and collaborative workshops." },
          { title: "Shared knowledge", details: "Tap into templates, playbooks, and best practices from the community." },
        ]}
        actionText="Join now"
        actionHref="/contact"
      />
      <Footer />
    </main>
  );
}
