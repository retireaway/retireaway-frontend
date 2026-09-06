import * as Lucide from "lucide-react";

export function RankingsShowcase() {
  return (
    <div className="flex flex-col items-start gap-8">
      {/* Header */}
      <div className="flex flex-col items-start gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-semibold text-brand-primary">
          <Lucide.Sparkles className="size-3.5" />
          15+ Matches Found · Personalized for You
        </span>

        <h1 className="text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl lg:text-5xl lg:leading-tight">
          Unlock your{" "}
          <span className="text-brand-primary">complete destination shortlist.</span>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-brand-text-muted">
          We calculated your compatibility against 18 destinations based on your
          budget, healthcare priorities, and desired lifestyle. Sign in to
          permanently save your shortlist and compare side-by-side.
        </p>
      </div>

      {/* Stacked Rankings Teaser Card */}
      <div className="w-full rounded-2xl border border-brand-base/15 bg-brand-surface-light p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-base/10 pb-3">
          <span className="text-xs font-semibold tracking-wider text-brand-text-muted uppercase">
            Your Top Destination Matches
          </span>
          <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5 text-xs font-bold text-brand-primary">
            Saved in Session
          </span>
        </div>

        <div className="divide-y divide-brand-base/10">
          {/* Top Match (Unlocked) */}
          <div className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-3">
              <span className="font-bold text-brand-primary">#1</span>
              <span className="text-2xl">🇵🇹</span>
              <div>
                <h4 className="text-sm font-semibold text-brand-text">Portugal</h4>
                <p className="text-xs text-brand-primary">
                  ✓ Qualifies for D7 Passive Income Route
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brand-primary px-2.5 py-1 text-xs font-bold text-brand-surface">
                87% Match
              </span>
            </div>
          </div>

          {/* Match #2 (Teaser) */}
          <div className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-3">
              <span className="font-bold text-brand-text-muted">#2</span>
              <span className="text-2xl">🇹🇭</span>
              <div>
                <h4 className="text-sm font-semibold text-brand-text">Thailand</h4>
                <p className="text-xs text-brand-text-muted">
                  Lowest cost of living · World-class healthcare
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brand-primary/10 px-2.5 py-1 text-xs font-bold text-brand-primary">
                84% Match
              </span>
            </div>
          </div>

          {/* Match #3 (Locked blur) */}
          <div className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-3">
              <span className="font-bold text-brand-text-lighter">#3</span>
              <span className="text-2xl">🇪🇸</span>
              <div>
                <h4 className="text-sm font-semibold text-brand-text">Spain</h4>
                <p className="text-xs text-brand-text-muted">
                  Sign in to unlock tax & budget projections
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-brand-text-muted">
              <Lucide.Lock className="size-3.5 text-brand-primary" />
              <span>79% Match</span>
            </div>
          </div>

          {/* Match #4 (Locked blur) */}
          <div className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-3">
              <span className="font-bold text-brand-text-lighter">#4</span>
              <span className="text-2xl">🇲🇽</span>
              <div>
                <h4 className="text-sm font-semibold text-brand-text">Mexico</h4>
                <p className="text-xs text-brand-text-muted">
                  Sign in to unlock regional safety ratings
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-brand-text-muted">
              <Lucide.Lock className="size-3.5 text-brand-primary" />
              <span>76% Match</span>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-brand-primary/5 p-3 text-center text-xs text-brand-text-muted">
          + 11 more destinations analyzed and ranked for your profile
        </div>
      </div>

      {/* Unlock Value Points */}
      <div className="space-y-2.5">
        <div className="flex items-start gap-2.5 text-xs text-brand-text-muted">
          <Lucide.Check className="mt-0.5 size-4 shrink-0 text-brand-primary" />
          <span>
            <strong>Side-by-side cost projections:</strong> Detailed monthly headroom vs your actual income.
          </span>
        </div>
        <div className="flex items-start gap-2.5 text-xs text-brand-text-muted">
          <Lucide.Check className="mt-0.5 size-4 shrink-0 text-brand-primary" />
          <span>
            <strong>Cross-border tax & visa rules:</strong> Pre-checks for your exact pension and passport.
          </span>
        </div>
        <div className="flex items-start gap-2.5 text-xs text-brand-text-muted">
          <Lucide.Check className="mt-0.5 size-4 shrink-0 text-brand-primary" />
          <span>
            <strong>Real-time policy alerts:</strong> Instant notification when visa fees or residency laws change.
          </span>
        </div>
      </div>
    </div>
  );
}
