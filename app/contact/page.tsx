"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <section className="relative pt-28 pb-24 md:pt-32 md:pb-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">Contact Nexando</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Need help or want to explore a partnership?</h1>
            <p className="text-lg text-white/70 leading-relaxed">
              Use the form below to send a message to our team. We typically respond within one business day.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <ContactForm onClose={() => {}} />
          </div>
        </Container>
      </section>
      <Footer />
    </main>
  );
}
