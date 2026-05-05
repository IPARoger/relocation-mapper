import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import { ChartWheel } from "@/components/ChartWheel";
import { MOCK_PLANETS, MOCK_ASC, MOCK_CLIENTS } from "@/lib/mock-chart";
import { useState } from "react";
import { Plus, Trash2, MapPin, ChevronDown, X, User, Search } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Clients — Relocation Mapper" }] }),
});

const PLANETS = ["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","Chiron"] as const;
const HOUSES = ["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th"] as const;
const ASPECTS = ["Conjunct","Opposite","Trine","Square","Sextile"] as const;
const ANGLES = ["ASC","MC","DSC","IC"] as const;

type CondType = "house" | "aspect" | "none";
type Condition = {
  id: string;
  type: CondType;
  match: "is" | "is not";
  planet: string;
  house?: string;
  aspect?: string;
  angle?: string;
  orb: number;
  forwardGradient: number; // degrees of fade into next house only
};

const SERIES = [
  { name: "Series A", color: "var(--color-series-1)" },
  { name: "Series B", color: "var(--color-series-2)" },
  { name: "Series C", color: "var(--color-series-3)" },
];

const newHouse = (): Condition => ({
  id: crypto.randomUUID(), type: "house", match: "is",
  planet: "Sun", house: "1st", orb: 3, forwardGradient: 2,
});
const empty = (): Condition => ({
  id: crypto.randomUUID(), type: "none", match: "is",
  planet: "Sun", orb: 3, forwardGradient: 2,
});

function Dashboard() {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(MOCK_CLIENTS[0].id);
  const client = MOCK_CLIENTS.find((c) => c.id === selectedId)!;
  const [conditions, setConditions] = useState<Condition[]>([newHouse(), empty(), empty()]);

  const update = (id: string, patch: Partial<Condition>) =>
    setConditions((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  return (
    <div className="min-h-screen">
      <AppHeader />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 grid gap-6 lg:grid-cols-[260px,1fr]">
        {/* CLIENTS SIDEBAR */}
        <aside className="lg:sticky lg:top-20 self-start">
          <div className="rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h2 className="text-sm font-medium">Clients</h2>
              <button className="inline-flex items-center gap-1 rounded border border-border bg-background px-2 py-1 text-xs hover:bg-muted">
                <Plus className="h-3 w-3" /> New
              </button>
            </div>
            <div className="px-3 py-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input placeholder="Search clients" className="w-full rounded border border-border bg-background pl-7 pr-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring" />
              </div>
            </div>
            <ul className="py-1 max-h-[60vh] overflow-y-auto">
              {MOCK_CLIENTS.map((c) => {
                const active = c.id === selectedId;
                return (
                  <li key={c.id}>
                    <button onClick={() => setSelectedId(c.id)}
                      className={`w-full text-left px-4 py-2 flex items-start gap-2 border-l-2 ${active ? "border-primary bg-muted/60" : "border-transparent hover:bg-muted/40"}`}>
                      <User className="h-3.5 w-3.5 mt-0.5 text-muted-foreground" />
                      <div className="min-w-0">
                        <div className="text-sm truncate">{c.name}</div>
                        <div className="text-[11px] text-muted-foreground truncate">
                          {c.birthDate} · {c.birthplace}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* CLIENT DETAIL */}
        <section className="space-y-6 min-w-0">
          {/* Identity */}
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <div>
              <h1 className="font-display text-2xl text-ink">{client.name}</h1>
              <div className="mt-1 text-xs text-muted-foreground">
                {client.birthDate}
                {client.birthTime && ` · ${client.birthTime}`}
                {" · "}{client.birthplace}
                {client.birthTimeConfidence !== "exact" && (
                  <span className="ml-2 inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
                    {client.birthTimeConfidence === "unknown" ? "Time unknown" : "Approx. time"}
                  </span>
                )}
              </div>
              {client.birthTimeNote && (
                <div className="mt-1 text-xs text-muted-foreground italic">{client.birthTimeNote}</div>
              )}
            </div>
            <button className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4">
              Edit details
            </button>
          </div>

          {/* Chart + placements */}
          <div className="grid gap-6 md:grid-cols-[380px,1fr]">
            <Card title="Natal chart" subtitle="Tropical · Placidus">
              <div className="p-5">
                <ChartWheel planets={MOCK_PLANETS} ascendantLongitude={MOCK_ASC} />
              </div>
            </Card>

            <Card title="Placements">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
                      <th className="px-4 py-2 font-normal">Planet</th>
                      <th className="px-4 py-2 font-normal">Sign</th>
                      <th className="px-4 py-2 font-normal">Degree</th>
                      <th className="px-4 py-2 font-normal">House</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_PLANETS.map((p) => (
                      <tr key={p.name} className="border-b border-border/60 last:border-0">
                        <td className="px-4 py-2"><span className="mr-2 text-muted-foreground">{p.glyph}</span>{p.name}</td>
                        <td className="px-4 py-2">{p.sign}</td>
                        <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{p.degree}</td>
                        <td className="px-4 py-2 font-mono text-xs">{p.house}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Favorites */}
          <Card title="Preferred cities" action={
            <button className="inline-flex items-center gap-1 rounded border border-border bg-background px-2 py-1 text-xs hover:bg-muted">
              <Plus className="h-3 w-3" /> Add city
            </button>
          }>
            {client.favorites.length === 0 ? (
              <div className="px-5 py-8 text-sm text-muted-foreground">No cities saved yet.</div>
            ) : (
              <ul className="divide-y divide-border">
                {client.favorites.map((f) => (
                  <li key={f.id} className="px-5 py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-sm">{f.city}, <span className="text-muted-foreground">{f.country}</span></div>
                      <div className="text-[11px] font-mono text-muted-foreground">{f.lat.toFixed(2)}, {f.lon.toFixed(2)}</div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:block text-xs text-muted-foreground">{f.highlights.join(" · ")}</span>
                      <button className="text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Search criteria */}
          <Card title="Search criteria" subtitle="Up to 3 conditions · each renders as its own colored layer on the map">
            <div className="p-5 space-y-3">
              {conditions.map((c, i) => (
                <ConditionRow
                  key={c.id}
                  index={i}
                  cond={c}
                  series={SERIES[i]}
                  onChange={(p) => update(c.id, p)}
                  onClear={() => update(c.id, { type: "none" })}
                />
              ))}

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="text-xs text-muted-foreground">
                  {conditions.filter((c) => c.type !== "none").length} active condition(s) · overlap shown in mixed color
                </div>
                <button onClick={() => navigate({ to: "/map" })}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
                  <MapPin className="h-4 w-4" /> Show on map
                </button>
              </div>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}

/* ---------- subcomponents ---------- */

function Card({ title, subtitle, action, children }: { title: string; subtitle?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-baseline justify-between gap-3 border-b border-border px-5 py-3">
        <div>
          <h3 className="text-sm font-medium text-ink">{title}</h3>
          {subtitle && <p className="text-[11px] text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function Select({ value, onChange, options, className = "" }: { value: string; onChange: (v: string) => void; options: readonly string[]; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded border border-border bg-background pl-2.5 pr-7 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
    </div>
  );
}

function ConditionRow({
  index, cond, series, onChange, onClear,
}: {
  index: number;
  cond: Condition;
  series: { name: string; color: string };
  onChange: (p: Partial<Condition>) => void;
  onClear: () => void;
}) {
  const isEmpty = cond.type === "none";

  return (
    <div className="rounded-md border border-border bg-background">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border bg-muted/40">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-border" style={{ background: series.color }} />
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground">Condition {index + 1}</span>
          {index > 0 && (
            <span className="text-[11px] text-muted-foreground">— optional</span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <TypeToggle
            value={cond.type}
            onChange={(t) => {
              if (t === "house") onChange({ type: "house", house: cond.house ?? "1st", aspect: undefined, angle: undefined });
              else if (t === "aspect") onChange({ type: "aspect", aspect: cond.aspect ?? "Conjunct", angle: cond.angle ?? "MC", house: undefined });
              else onChange({ type: "none" });
            }}
          />
          {!isEmpty && (
            <button onClick={onClear} className="text-muted-foreground hover:text-destructive p-1" title="Clear">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {isEmpty ? (
        <div className="px-3 py-3 text-xs text-muted-foreground">No condition. Choose a type above.</div>
      ) : (
        <div className="px-3 py-3 flex flex-wrap items-center gap-2">
          <Select value={cond.planet} onChange={(v) => onChange({ planet: v })} options={PLANETS} />

          {/* is / is not */}
          <div className="inline-flex rounded border border-border bg-background overflow-hidden text-xs">
            {(["is","is not"] as const).map((m) => (
              <button key={m} onClick={() => onChange({ match: m })}
                className={`px-2.5 py-1.5 ${cond.match === m ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"}`}>
                {m}
              </button>
            ))}
          </div>

          {cond.type === "house" ? (
            <>
              <span className="text-sm text-muted-foreground">in</span>
              <Select value={cond.house!} onChange={(v) => onChange({ house: v })} options={HOUSES} />
              <span className="text-sm text-muted-foreground">house</span>

              <div className="basis-full" />
              <label className="text-xs text-muted-foreground inline-flex items-center gap-2">
                Forward fade into next house:
                <input type="range" min={0} max={5} step={0.5}
                  value={cond.forwardGradient}
                  onChange={(e) => onChange({ forwardGradient: parseFloat(e.target.value) })}
                  className="w-40" />
                <span className="font-mono text-foreground w-10 text-right">{cond.forwardGradient}°</span>
              </label>
            </>
          ) : (
            <>
              <Select value={cond.aspect!} onChange={(v) => onChange({ aspect: v })} options={ASPECTS} />
              <Select value={cond.angle!} onChange={(v) => onChange({ angle: v })} options={ANGLES} />

              <div className="basis-full" />
              <label className="text-xs text-muted-foreground inline-flex items-center gap-2">
                Orb:
                <input type="range" min={0} max={12} step={0.5}
                  value={cond.orb}
                  onChange={(e) => onChange({ orb: parseFloat(e.target.value) })}
                  className="w-40" />
                <span className="font-mono text-foreground w-10 text-right">±{cond.orb}°</span>
              </label>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function TypeToggle({ value, onChange }: { value: CondType; onChange: (t: CondType) => void }) {
  const opts: { v: CondType; label: string }[] = [
    { v: "none", label: "None" },
    { v: "house", label: "Planet in house" },
    { v: "aspect", label: "Aspect to angle" },
  ];
  return (
    <div className="inline-flex rounded border border-border bg-background overflow-hidden text-xs">
      {opts.map((o) => (
        <button key={o.v} onClick={() => onChange(o.v)}
          className={`px-2.5 py-1.5 ${value === o.v ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
