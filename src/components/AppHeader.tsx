import { Link } from "@tanstack/react-router";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-lg text-ink">Relocation Mapper</span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">internal</span>
        </Link>
        <nav className="hidden md:flex items-center gap-5 text-sm">
          <Link to="/dashboard" className="text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>Clients</Link>
          <Link to="/map" className="text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>Map</Link>
          <Link to="/onboarding" className="rounded-md border border-border bg-card px-3 py-1.5 text-foreground hover:bg-muted">
            Add client
          </Link>
        </nav>
      </div>
    </header>
  );
}
