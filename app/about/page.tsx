import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <main className="w-full bg-background overflow-hidden">
      <Header />
      <section className="relative pt-28 pb-24 md:pt-32 md:pb-28">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">About Nexando</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">A personal umbrella for creative tech experiments</h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Nexando is a personal project for exploring ideas in web, app, and game development. It is not a commercial agency or product suite — it is a space for sharing work, documenting progress, and testing new concepts.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/" className="inline-flex">
                <Button variant="secondary" size="lg">Back to Home</Button>
              </Link>
              <a href="mailto:hello@nexando.io" className="inline-flex">
                <Button variant="primary" size="lg">Say Hello</Button>
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">What this is</h2>
              <p className="text-white/70 leading-relaxed">
                A growing home for digital experiments, creative notes, and prototypes. This site collects ideas across web, app, and playful interactive work.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">Who is behind it</h2>
              <p className="text-white/70 leading-relaxed">
                Built and maintained by a small independent team with a focus on learning, iteration, and sharing what we discover along the way.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">What to expect</h2>
              <p className="text-white/70 leading-relaxed">
                Practical experiments, technical notes, prototype demos, and occasional thoughts about technology and design. Nothing here is a formal product offering.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24 md:pb-32 bg-white/5">
        <Container>
          <div className="max-w-3xl mx-auto space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Found{'\''}s note</h2>
              <p className="text-white/70 leading-relaxed">
                Nexando began as a place to gather ideas and projects that deserve a home beyond one-off experiments. It is meant to be an open, honest space for learning and sharing rather than a polished commercial site.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">A note on scale</h2>
              <p className="text-white/70 leading-relaxed">
                The focus is on small, meaningful work: web experiments, app concepts, prototypes, and game-like interactions. This is not a source for enterprise services or productized consulting.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">How to follow</h2>
              <p className="text-white/70 leading-relaxed">
                Follow the projects here, check the homepage for new ideas, or get in touch by email when something resonates. Nexando is a journey rather than a pitch.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
