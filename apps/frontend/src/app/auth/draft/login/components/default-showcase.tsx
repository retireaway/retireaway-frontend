import * as Lucide from "lucide-react";

export function DefaultShowcase() {
  return (
    <div className="flex flex-col items-start gap-8">
      {/* Hero Header */}
      <div className="flex flex-col items-start gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-semibold text-brand-primary">
          <span className="size-1.5 rounded-full bg-brand-primary" />
          Retirement made easy
        </span>

        <h1 className="text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl lg:text-5xl lg:leading-tight">
          The hardest part of retiring isn't choosing where.{" "}
          <span className="text-brand-primary">It's the planning.</span>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-brand-text-muted">
          Visas, tax treaties, the house, the move, and the first lonely year.
          We turn all of it into one plan with dates, and stay with you until it
          feels like home.
        </p>
      </div>

      {/* Interactive-Style Roadmap Preview Card */}
      <div className="w-full rounded-2xl border border-brand-base/15 bg-brand-surface-light p-6 shadow-sm sm:p-7">
        <div className="flex items-center justify-between border-b border-brand-base/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🇵🇹</span>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-brand-text">
                Your Portugal Relocation Plan
              </h3>
              <p className="text-xs text-brand-text-muted">
                Target move: Spring 2028 · 87% Match fit
              </p>
            </div>
          </div>
          <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
            Stage 2 of 5
          </span>
        </div>

        {/* 5 Stage Mini Progress Indicator */}
        <div className="my-4 grid grid-cols-5 gap-1.5">
          <div className="h-1.5 rounded-full bg-brand-primary" />
          <div className="h-1.5 rounded-full bg-brand-primary" />
          <div className="h-1.5 rounded-full bg-brand-base/15" />
          <div className="h-1.5 rounded-full bg-brand-base/15" />
          <div className="h-1.5 rounded-full bg-brand-base/15" />
        </div>

        {/* Task Items */}
        <div className="flex flex-col gap-3 pt-1">
          <div className="flex items-center justify-between rounded-lg p-1.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="flex size-5 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                <Lucide.Check className="size-3 stroke-3" />
              </span>
              <span className="text-brand-text-lighter line-through">
                Proof of income & D7 visa pre-check
              </span>
            </div>
            <span className="font-medium text-brand-text-lighter">Verified</span>
          </div>

          <div className="flex items-center justify-between rounded-lg p-1.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="flex size-5 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                <Lucide.Check className="size-3 stroke-3" />
              </span>
              <span className="text-brand-text-lighter line-through">
                NIF tax number — appointment booked
              </span>
            </div>
            <span className="font-medium text-brand-text-lighter">Booked</span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-2.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="size-5 rounded-full border-2 border-brand-accent" />
              <span className="font-semibold text-brand-text">
                Police background certificate & apostille
              </span>
            </div>
            <span className="rounded-full bg-brand-accent/15 px-2.5 py-1 font-semibold text-brand-accent">
              start by Sep 14
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg p-1.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="size-5 rounded-full border border-brand-base/30" />
              <span className="font-medium text-brand-text-muted">
                Private health insurance certificate
              </span>
            </div>
            <span className="text-brand-text-lighter">Upcoming</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-base/10 pt-3.5 text-xs text-brand-text-muted">
          <div className="flex items-center gap-2">
            <Lucide.ShieldCheck className="size-4 text-brand-primary" />
            <span>
              Next: Intro call with <strong>Marques Immigration Law</strong> (98% approval rate)
            </span>
          </div>
        </div>
      </div>

      {/* 3 Core Value Pillars */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5 rounded-xl border border-brand-base/10 bg-brand-surface-light p-4">
          <div className="flex items-center gap-2 text-brand-primary">
            <Lucide.Compass className="size-4" />
            <h4 className="text-xs font-semibold tracking-wide uppercase">
              Precision Match
            </h4>
          </div>
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Countries scored on your real budget, health, and family — only ones that will say yes.
          </p>
        </div>

        <div className="flex flex-col gap-1.5 rounded-xl border border-brand-base/10 bg-brand-surface-light p-4">
          <div className="flex items-center gap-2 text-brand-primary">
            <Lucide.CalendarCheck className="size-4" />
            <h4 className="text-xs font-semibold tracking-wide uppercase">
              Dated Roadmap
            </h4>
          </div>
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Visas, apostilles, and tax deadlines ordered sequentially so documents never expire.
          </p>
        </div>

        <div className="flex flex-col gap-1.5 rounded-xl border border-brand-base/10 bg-brand-surface-light p-4">
          <div className="flex items-center gap-2 text-brand-primary">
            <Lucide.Users className="size-4" />
            <h4 className="text-xs font-semibold tracking-wide uppercase">
              Stay After Landing
            </h4>
          </div>
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Local healthcare registration, tax residency alerts, and vetted expat networks.
          </p>
        </div>
      </div>

      {/* Authority Stats Ribbon */}
      <div className="flex flex-wrap items-center gap-6 border-t border-brand-base/10 pt-6 text-xs text-brand-text-muted">
        <div>
          <span className="font-semibold text-brand-primary">18+</span> destinations covered
        </div>
        <div className="size-1 rounded-full bg-brand-base/30" />
        <div>
          <span className="font-semibold text-brand-primary">50+</span> vetted specialists
        </div>
        <div className="size-1 rounded-full bg-brand-base/30" />
        <div>
          <span className="font-semibold text-brand-primary">2,400+</span> active plans
        </div>
      </div>
    </div>
  );
}
