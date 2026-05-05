import { createFileRoute, Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Relocation Mapper — Internal" },
      { name: "description", content: "Internal relocation astrology research tool." },
    ],
  }),
});

function Landing() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Internal tool</div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-ink leading-tight">
          Relocation astrology research, beyond AstroCartography.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
          Build precise queries — any planet in any house, or any aspect to any angle — and see every place on Earth where they hold for a given client's chart.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/dashboard" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
            Open dashboard
          </Link>
          <Link to="/onboarding" className="rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium hover:bg-muted">
            Add a client
          </Link>
        </div>

        <div className="mt-16 rounded-md border border-border bg-card p-6 text-sm">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Example query</div>
          <ul className="mt-3 space-y-2 font-mono text-sm">
            <li>1. Sun · is · in 1st house</li>
            <li>2. Venus · is · in 4th house</li>
            <li>3. Jupiter · Conjunct · MC · ±3°</li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Each condition draws as its own colored region. Overlaps render in a mixed color, with soft edges where a planet sits late in a house.
          </p>
        </div>
      </main>
    </div>
  );
}
