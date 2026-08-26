import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto max-w-310 px-6 py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Match Verdict & Action */}
        <div className="flex flex-col gap-6 lg:col-span-6 xl:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-primary uppercase">
              <span className="size-2 rounded-full bg-brand-primary animate-pulse" />
              #1 Top Match · 87% Fit
            </span>
            <span className="text-xs font-medium text-brand-text-lighter">
              Based on your budget & lifestyle quiz
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-semibold tracking-tighter text-balance text-brand-text md:text-5xl lg:text-6xl">
              Portugal
            </h1>
            <p className="max-w-150 text-lg leading-relaxed text-brand-text-muted">
              On your $2,800/month budget, Portugal gives you comfortable headroom in the Silver Coast and inland Algarve. Your profile cleanly qualifies for the D7 visa with clear access to top-tier healthcare.
            </p>
          </div>

          {/* Key Pillar Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-2 rounded-lg border border-brand-base/10 bg-brand-surface-light px-3.5 py-2 text-xs font-medium text-brand-text">
              <Lucide.Wallet className="size-4 text-brand-primary" />
              <span>~$1,900/mo estimated living cost</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-brand-base/10 bg-brand-surface-light px-3.5 py-2 text-xs font-medium text-brand-text">
              <Lucide.ShieldCheck className="size-4 text-brand-primary" />
              <span>Grade A Healthcare (SNS & Private)</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-brand-base/10 bg-brand-surface-light px-3.5 py-2 text-xs font-medium text-brand-text">
              <Lucide.FileCheck className="size-4 text-brand-primary" />
              <span>D7 Passive Income Visa Eligible</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-brand-base/10 bg-brand-surface-light px-3.5 py-2 text-xs font-medium text-brand-text">
              <Lucide.Sun className="size-4 text-brand-primary" />
              <span>Warm temperate climate · 300+ days sun</span>
            </span>
          </div>

          {/* CTA & Microcopy */}
          <div className="flex flex-col gap-3 pt-4">
            <div className="flex flex-wrap items-center gap-3.5">
              <Wouter.Link href="/auth/login">
                <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-7 py-4 text-base font-semibold text-brand-surface shadow-[0_12px_26px_-14px_rgba(28,59,48,0.75)] transition-all hover:bg-brand-primary-dark">
                  Start Planning for Portugal
                  <Lucide.MoveRight className="size-5" />
                </span>
              </Wouter.Link>

              <Wouter.Link href="/country/portugal">
                <span className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-base/20 bg-brand-surface-light px-6 py-4 text-base font-semibold text-brand-text transition-colors hover:border-brand-primary">
                  Explore Country Guide
                </span>
              </Wouter.Link>
            </div>
            <p className="text-xs text-brand-text-lighter">
              Includes 7 personalized milestones, visa checklists & verified timelines · Free to start
            </p>
          </div>
        </div>

        {/* Right Column: Live Roadmap Preview Card */}
        <div className="flex flex-col rounded-2xl border border-brand-base/10 bg-brand-surface-light p-6 shadow-xl lg:col-span-6 lg:p-8 xl:col-span-5">
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-brand-base/10 pb-5">
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand-text-lighter uppercase">
                Stage 1 of 5 · Plan
              </span>
              <h2 className="text-xl font-semibold tracking-tight text-brand-text">
                Your Portugal Roadmap
              </h2>
            </div>
            <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
              7 Milestones
            </span>
          </div>

          {/* Tasks List from plan_tasks.json */}
          <div className="flex flex-col divide-y divide-brand-base/5 py-3">
            {/* Task 1 */}
            <div className="flex items-start gap-3.5 py-3.5">
              <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                <Lucide.Check className="size-3" />
              </div>
              <div className="flex grow flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-brand-text">
                    Set your budget & income picture
                  </span>
                  <span className="text-[11px] font-medium text-brand-primary">
                    Done
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-brand-text-muted">
                  Your $2,800/mo income clears Portugal's ~€920/mo minimum threshold.
                </p>
              </div>
            </div>

            {/* Task 2 */}
            <div className="flex items-start gap-3.5 py-3.5">
              <div className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-brand-primary" />
              <div className="flex grow flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-brand-text">
                    Confirm D7 visa eligibility
                  </span>
                  <span className="rounded bg-brand-accent/10 px-1.5 py-0.5 text-[11px] font-semibold text-brand-accent">
                    Critical
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-brand-text-muted">
                  Verify qualifying passive income streams (pensions, dividends, annuities).
                </p>
              </div>
            </div>

            {/* Task 3 */}
            <div className="flex items-start gap-3.5 py-3.5">
              <div className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-brand-base/30" />
              <div className="flex grow flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-brand-text">
                    Plan and book a scouting trip
                  </span>
                  <span className="rounded bg-brand-base/5 px-1.5 py-0.5 text-[11px] font-medium text-brand-text-muted">
                    Best: Sep–Oct
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-brand-text-muted">
                  Shortlist regions across Silver Coast and Algarve for 1–3 week visit.
                </p>
              </div>
            </div>

            {/* Task 4 */}
            <div className="flex items-start gap-3.5 py-3.5">
              <div className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-brand-base/30" />
              <div className="flex grow flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-brand-text">
                    Consult cross-border tax specialist
                  </span>
                  <span className="rounded bg-brand-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-brand-primary">
                    Vetted partner
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-brand-text-muted">
                  Review tax residency rules and double taxation relief before filing.
                </p>
              </div>
            </div>
          </div>

          {/* Card Footer Note */}
          <div className="mt-2 flex items-center gap-2.5 rounded-xl border border-brand-base/10 bg-brand-surface p-3.5 text-xs text-brand-text-muted">
            <Lucide.Sparkles className="size-4 shrink-0 text-brand-primary" />
            <span>
              Starting your plan unlocks deadlines, document trackers & Move/Settle stages.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
