import {
  Button,
  Card,
  Container,
  Footer,
  Navbar,
  Section,
} from "@genmhy/ui";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <Section>
        <Container>
          <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
            <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-400">
              GENMHY DATALAB
            </div>

            <h1 className="max-w-5xl text-5xl font-bold tracking-tight md:text-7xl">
              Building Intelligent Digital Infrastructure
            </h1>

            <p className="mt-8 max-w-2xl text-lg text-zinc-400">
              AI Systems, Automation, Analytics, Revenue Operations
              and Scalable Digital Ecosystems.
            </p>

            <div className="mt-10">
              <Button>
                Explore Platform
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <h3 className="mb-3 text-xl font-semibold">
                AI Agents
              </h3>
              <p className="text-zinc-400">
                Autonomous agents for research,
                content creation and automation.
              </p>
            </Card>

            <Card>
              <h3 className="mb-3 text-xl font-semibold">
                Command Center
              </h3>
              <p className="text-zinc-400">
                Executive dashboard for KPIs,
                revenue and operations.
              </p>
            </Card>

            <Card>
              <h3 className="mb-3 text-xl font-semibold">
                Delivery OS
              </h3>
              <p className="text-zinc-400">
                Analytics and optimization for
                delivery and gig economy operations.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Footer />
    </main>
  );
}