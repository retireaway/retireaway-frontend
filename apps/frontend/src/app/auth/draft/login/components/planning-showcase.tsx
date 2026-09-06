import * as Lucide from "lucide-react";

export function PlanningShowcase({ country = "Portugal" }: { country?: string }) {
  return (
    <div className="flex flex-col items-start gap-8">
      {/* Header */}
      <div className="flex flex-col items-start gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-semibold text-brand-primary">
          <span className="size-1.5 rounded-full bg-brand-primary" />
          🇵🇹 {country} Relocation Roadmap · Stage 1 of 5
        </span>

        <h1 className="text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl lg:text-5xl lg:leading-tight">
          Everything you need to relocate to{" "}
          <span className="text-brand-primary">{country}.</span>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-brand-text-muted">
          From checking your D7 visa eligibility to scouting trips, NIF, and
          taxes — we map out every milestone with dates so you never miss a
          critical deadline.
        </p>
      </div>

      {/* Interactive Milestone Showcase */}
      <div className="w-full rounded-2xl border border-brand-base/15 bg-brand-surface-light p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-base/10 pb-3">
          <h4 className="text-sm font-semibold text-brand-text">
            Your {country} Action Plan
          </h4>
          <span className="text-xs text-brand-text-muted">7 Milestones</span>
        </div>

        {/* Timeline progress */}
        <div className="my-4 flex gap-1.5">
          <div className="h-1.5 grow rounded-full bg-brand-primary" />
          <div className="h-1.5 grow rounded-full bg-brand-base/15" />
          <div className="h-1.5 grow rounded-full bg-brand-base/15" />
          <div className="h-1.5 grow rounded-full bg-brand-base/15" />
        </div>

        {/* Task list */}
        <div className="space-y-3 pt-1">
          <div className="flex items-start gap-3 rounded-lg p-2 text-xs">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
              <Lucide.Check className="size-3 stroke-3" />
            </span>
            <div>
              <h5 className="font-semibold text-brand-text">
                1. Confirm D7 Passive Income Eligibility
              </h5>
              <p className="mt-0.5 text-brand-text-muted">
                Passive income requirement: €870/mo min. Your profile qualifies.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-brand-primary/20 bg-brand-primary/5 p-2.5 text-xs">
            <span className="size-5 shrink-0 rounded-full border-2 border-brand-primary" />
            <div>
              <h5 className="font-semibold text-brand-text">
                2. Remote NIF (Portuguese Tax Number) Filing
              </h5>
              <p className="mt-0.5 text-brand-text-muted">
                Required before renting, opening bank accounts, or signing contracts.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg p-2 text-xs">
            <span className="size-5 shrink-0 rounded-full border border-brand-base/30" />
            <div>
              <h5 className="font-semibold text-brand-text-muted">
                3. Book Scouting Trip Window (Sep–Oct Recommended)
              </h5>
              <p className="mt-0.5 text-brand-text-lighter">
                Sign in to view recommended 7-day itineraries and expat tour hosts.
              </p>
            </div>
          </div>
        </div>

        {/* Partner Connection Banner */}
        <div className="mt-4 flex items-center justify-between rounded-xl bg-brand-surface p-3 text-xs text-brand-text">
          <div className="flex items-center gap-2">
            <Lucide.ShieldCheck className="size-4 text-brand-primary" />
            <span>Includes connection to vetted local immigration attorneys</span>
          </div>
          <span className="font-semibold text-brand-primary">Free Pre-check</span>
        </div>
      </div>

      {/* Trust Quote */}
      <div className="rounded-xl border border-brand-base/10 bg-brand-surface-light p-4 text-xs text-brand-text-muted">
        <p className="italic">
          "RetireAway took the chaos out of the Portugal visa process. Having
          everything mapped out step-by-step with real dates gave us the confidence
          to actually book our flights."
        </p>
        <span className="mt-2 block font-semibold text-brand-text">
          — David & Sarah M., relocated to Silver Coast in 2025
        </span>
      </div>
    </div>
  );
}
