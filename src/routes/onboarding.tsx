import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import { useState } from "react";
import { Upload } from "lucide-react";

export const Route = createFileRoute("/onboarding")({
  component: Onboarding,
  head: () => ({ meta: [{ title: "Add client — Relocation Mapper" }] }),
});

type TimeConfidence = "exact" | "approximate" | "unknown";

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [confidence, setConfidence] = useState<TimeConfidence>("exact");
  const [hasChart, setHasChart] = useState(false);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="mb-6 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-0.5 flex-1 ${s <= step ? "bg-primary" : "bg-border"}`} />
          ))}
        </div>

        <div className="rounded-md border border-border bg-card p-7 shadow-[var(--shadow-card)]">
          {step === 1 && (
            <>
              <h1 className="font-display text-2xl text-ink">Master account</h1>
              <p className="mt-1 text-sm text-muted-foreground">Sign in to access your client roster.</p>
              <div className="mt-5 space-y-4">
                <Field label="Name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="you@example.com" />
                <Field label="Password" type="password" placeholder="At least 8 characters" />
              </div>
              <button onClick={() => setStep(2)}
                className="mt-7 w-full rounded-md bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                Continue
              </button>
              <p className="mt-3 text-xs text-center text-muted-foreground">
                Already have an account? <Link to="/dashboard" className="text-primary underline underline-offset-4">Sign in</Link>
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="font-display text-2xl text-ink">Add a client</h1>
              <p className="mt-1 text-sm text-muted-foreground">Birth date, time, and place determine the natal houses.</p>

              <div className="mt-5 space-y-4">
                <Field label="Client name or label" placeholder="e.g. Anna R. or Self" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Birth date" type="date" />
                  <Field label="Birthplace" placeholder="City, Country" />
                </div>

                {/* Time confidence */}
                <div className="rounded-md border border-border bg-background p-4">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Birth time</div>

                  <div className="mt-3 inline-flex rounded border border-border overflow-hidden text-xs">
                    {([
                      { v: "exact", label: "Exact" },
                      { v: "approximate", label: "Approximate" },
                      { v: "unknown", label: "Unknown" },
                    ] as const).map((o) => (
                      <button key={o.v} onClick={() => setConfidence(o.v)}
                        className={`px-3 py-1.5 ${confidence === o.v ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"}`}>
                        {o.label}
                      </button>
                    ))}
                  </div>

                  {confidence === "exact" && (
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Field label="Time (local)" type="time" />
                      <Field label="Source" placeholder="e.g. Birth certificate" />
                    </div>
                  )}

                  {confidence === "approximate" && (
                    <div className="mt-3 space-y-3">
                      <Field label="Best estimate or window" placeholder='e.g. "Between 7 and 9 AM" or "just after midnight"' />
                      <Field label="Source" placeholder="e.g. Mother's recollection" />
                      <p className="text-[11px] text-muted-foreground">
                        We'll generate a range of candidate charts and use map gradients to hedge against the uncertainty.
                      </p>
                    </div>
                  )}

                  {confidence === "unknown" && (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Houses can't be calculated without a time, so map results will rely on planetary placements only (no house- or angle-based conditions).
                    </p>
                  )}
                </div>

                {/* Existing chart upload */}
                <div className="rounded-md border border-border bg-background p-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={hasChart} onChange={(e) => setHasChart(e.target.checked)} className="h-3.5 w-3.5" />
                    I already have a chart for this client
                  </label>
                  {hasChart && (
                    <label className="mt-3 flex items-center justify-center gap-2 rounded-md border border-dashed border-border bg-muted/40 px-4 py-6 text-xs text-muted-foreground cursor-pointer hover:bg-muted">
                      <Upload className="h-4 w-4" />
                      Upload chart (PDF, JPG, or PNG)
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              <div className="mt-7 flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 rounded-md border border-border py-2.5 text-sm">Back</button>
                <button onClick={() => setStep(3)}
                  className="flex-1 rounded-md bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                  Calculate chart
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="text-center py-6">
              <h1 className="font-display text-2xl text-ink">Chart ready</h1>
              <p className="mt-2 text-sm text-muted-foreground">Natal placements have been calculated. Continue to your client roster.</p>
              <button onClick={() => navigate({ to: "/dashboard" })}
                className="mt-7 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                Open dashboard
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Field({ label, className = "", ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-[11px] uppercase tracking-wider text-muted-foreground mb-1">{label}</span>
      <input
        {...rest}
        className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
      />
    </label>
  );
}
