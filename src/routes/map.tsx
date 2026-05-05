import { createFileRoute, Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import { ClientOnly } from "@/components/ClientOnly";
import { ArrowLeft, Share2, Layers, Heart } from "lucide-react";
import { lazy, Suspense, useState } from "react";

const ResultsMap = lazy(() => import("@/components/ResultsMap"));

export const Route = createFileRoute("/map")({
  component: MapPage,
  head: () => ({ meta: [{ title: "Map — Relocation Mapper" }] }),
});

const LAYERS = [
  { name: "Sun in 1st",          color: "var(--color-series-1)" },
  { name: "Venus in 4th",        color: "var(--color-series-2)" },
  { name: "Jupiter conj MC ±3°", color: "var(--color-series-3)" },
];

function MapPage() {
  const [active, setActive] = useState<boolean[]>([true, true, true]);

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
      <div className="border-b border-border/40 bg-background/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to dashboard
          </Link>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-xs hover:bg-card">
              <Share2 className="h-3.5 w-3.5" /> Share map
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl grid lg:grid-cols-[300px,1fr] gap-0 lg:gap-6 p-0 lg:p-6">
        {/* Layers panel */}
        <aside className="border-b lg:border-b-0 lg:border lg:border-border/60 lg:rounded-2xl bg-card/40 backdrop-blur p-5 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <Layers className="h-3.5 w-3.5" /> Layers
            </div>
            <div className="mt-3 space-y-2">
              {LAYERS.map((l, i) => (
                <label key={l.name} className="flex items-center gap-3 rounded-lg border border-border/40 bg-card/40 p-3 cursor-pointer hover:bg-card transition">
                  <input
                    type="checkbox"
                    checked={active[i]}
                    onChange={(e) => setActive((a) => a.map((v, j) => (j === i ? e.target.checked : v)))}
                    className="h-4 w-4 accent-[var(--color-primary)]"
                  />
                  <span className="h-3 w-3 rounded-sm" style={{ background: l.color }} />
                  <span className="text-sm">{l.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border/40 bg-card/40 p-4 text-xs text-muted-foreground leading-relaxed">
            Solid regions = exact match. Lighter halos = within gradient threshold.
            Click any point on the map to see the relocation chart.
          </div>

          <button className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
            <Heart className="h-4 w-4" /> Save current view
          </button>
        </aside>

        {/* Map */}
        <div className="relative h-[60vh] lg:h-[calc(100vh-180px)] lg:rounded-2xl overflow-hidden border-y lg:border border-border/60">
          <ClientOnly fallback={<MapSkeleton />}>
            <Suspense fallback={<MapSkeleton />}>
              <ResultsMap activeLayers={active} layers={LAYERS} />
            </Suspense>
          </ClientOnly>
        </div>
      </main>
    </div>
  );
}

function MapSkeleton() {
  return (
    <div className="h-full w-full grid place-items-center bg-card/40 text-muted-foreground text-sm">
      Loading map…
    </div>
  );
}
