import * as Lucide from "lucide-react";

export function Ecosystem() {
  return (
    <section id="ecosystem" className="mx-auto max-w-310 px-6 lg:px-8">
      {/* Section Header styled like Pitfalls */}
      <h2 className="flex flex-wrap items-start justify-between gap-4 lg:gap-8">
        <div className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-text lg:text-4xl">
          From customer checklist...
        </div>

        <div className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-text lg:text-4xl">
          ...to your inbox
        </div>
      </h2>

      <div className="h-16 lg:h-10" />

      {/* Two-Sided Showcase Grid */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
        {/* ========================================================
            SIDE 1: RETIREE'S VIEW (Customer Workflow)
           ======================================================== */}
        <div className="flex flex-col justify-between rounded-xl border border-brand-base/15 bg-brand-surface-light p-6 shadow-sm lg:p-8">
          <div className="flex flex-col gap-5">
            {/* Perspective Header */}
            <div className="flex items-center justify-between border-b border-brand-base/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary">
                  1
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-text">
                    The Retiree's Viewpoint
                  </h3>
                  <p className="text-[11px] text-brand-text-lighter">
                    Working through their Portugal Move Roadmap
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
                In-App Workflow
              </span>
            </div>

            {/* Retiree Roadmap Header */}
            <div className="rounded-xl border border-brand-base/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🇵🇹</span>
                  <div>
                    <div className="text-xs font-bold text-brand-text">
                      Portugal Relocation Plan
                    </div>
                    <div className="text-[11px] text-brand-text-muted">
                      Target: Spring 2028 · Thomas & Margaret M.
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-brand-primary">
                  Stage 3: Move (4 of 7 done)
                </span>
              </div>

              {/* Progress track */}
              <div className="mt-3 flex gap-1.5">
                <div className="h-1.5 flex-1 rounded-full bg-brand-primary" />
                <div className="h-1.5 flex-1 rounded-full bg-brand-primary" />
                <div className="h-1.5 flex-1 rounded-full bg-brand-primary" />
                <div className="h-1.5 flex-1 rounded-full bg-brand-primary" />
                <div className="h-1.5 flex-1 rounded-full bg-brand-base/15" />
                <div className="h-1.5 flex-1 rounded-full bg-brand-base/15" />
                <div className="h-1.5 flex-1 rounded-full bg-brand-base/15" />
              </div>
            </div>

            {/* Checklist Tasks with Dividers */}
            <div className="mt-1 divide-y divide-brand-base/10">
              {/* Completed Task 1 */}
              <div className="flex items-center justify-between gap-2 py-3 text-sm text-brand-text-muted">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                    <Lucide.Check className="size-3" />
                  </span>
                  <span className="line-through">
                    Gather 12 months proof of passive income
                  </span>
                </div>
                <span className="shrink-0 rounded bg-emerald-700/15 px-2 py-1 text-[10px] font-semibold text-emerald-800 uppercase">
                  Done
                </span>
              </div>

              {/* Completed Task 2 */}
              <div className="flex items-center justify-between gap-2 py-3 text-sm text-brand-text-muted">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                    <Lucide.Check className="size-3" />
                  </span>
                  <span className="line-through">
                    Obtain Portuguese tax number (NIF)
                  </span>
                </div>
                <span className="shrink-0 rounded bg-emerald-700/15 px-2 py-1 text-[10px] font-semibold text-emerald-800 uppercase">
                  Done
                </span>
              </div>

              {/* ACTIVE CRITICAL TASK (Where Partner is Embedded) */}
              <div className="py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="size-4.5 shrink-0 rounded-full border-2 border-brand-primary" />
                    <h4 className="text-sm font-medium text-brand-text">
                      Submit D7 visa application
                    </h4>
                  </div>
                  <span className="shrink-0 rounded bg-brand-accent/15 px-2 py-1 text-[10px] font-bold text-brand-accent uppercase">
                    Critical
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-brand-text-muted">
                  Processing time: ~60–90 days. Consulate filing requires
                  certified income letters and clean criminal background check.
                </p>

                {/* SIDE-BY-SIDE PANORAMA PARTNER CARD */}
                <div className="mt-3.5 flex flex-col gap-3.5 rounded-xl border border-brand-primary-light/40 bg-brand-primary-light/15 p-3 shadow-sm sm:flex-row sm:items-stretch">
                  {/* Left Portrait Image */}
                  <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-lg bg-brand-base/10 sm:h-auto sm:w-44">
                    <img
                      src="/images/lamares-capela-cover.jpg"
                      alt="Lamares, Capela e Associados offices"
                      className="size-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                    <span className="absolute top-2 left-2 rounded-full bg-brand-primary px-2 py-0.5 text-[9px] font-bold tracking-wide text-brand-surface uppercase shadow-xs">
                      ★ Recommended
                    </span>

                    <div className="absolute bottom-2 left-2 size-8 overflow-hidden rounded-md border border-white bg-white shadow-xs">
                      <img
                        src="/images/lamares-capela-logo.jpg"
                        alt="Logo"
                        className="size-full object-contain p-0.5"
                      />
                    </div>
                  </div>

                  {/* Right Details Column */}
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <span className="text-[10px] font-bold tracking-wider text-brand-primary uppercase">
                            Recommended Partner
                          </span>
                          <h5 className="text-sm font-bold text-brand-text">
                            Lamares, Capela e Associados
                          </h5>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-brand-text">
                          <Lucide.Star className="size-3 fill-amber-500 text-amber-500" />
                          <span>4.9</span>
                        </div>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-brand-text-muted">
                        Specialized in Portuguese D7 residency filings.
                        Pre-screened financial dossier attached.
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded bg-brand-primary/10 px-2 py-0.5 text-[10px] font-semibold text-brand-primary">
                          98% Approval
                        </span>
                        <span className="rounded bg-brand-primary/10 px-2 py-0.5 text-[10px] font-semibold text-brand-primary">
                          Lisbon Bar Registered
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary py-2 text-xs font-semibold text-brand-surface shadow-xs transition hover:bg-brand-primary-dark"
                    >
                      Connect with Specialist
                      <Lucide.ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Upcoming Task */}
              <div className="flex items-center justify-between gap-2 py-3 text-sm text-brand-text-muted/60 opacity-60">
                <div className="flex items-center gap-2.5">
                  <span className="size-4.5 shrink-0 rounded-full border-2 border-brand-base/30" />
                  <span>Secure 12-month lease compliant with visa</span>
                </div>
                <span className="shrink-0 rounded bg-brand-base/10 px-2 py-1 text-[10px] font-semibold text-brand-text-muted uppercase">
                  Upcoming
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-brand-base/10 pt-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-primary">
              <Lucide.CheckCircle2 className="size-4 shrink-0" />
              <span>The In-Workflow Trigger</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
              The retiree clicks <strong>Connect</strong> when their need is
              critical, instantly authorizing Retireaway to transfer their
              pre-qualified profile.
            </p>
          </div>
        </div>

        {/* ========================================================
            SIDE 2: PARTNER'S VIEW (The Client Intake Brief)
           ======================================================== */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-brand-primary/40 bg-brand-surface-light p-6 shadow-md lg:p-8">
          <div className="flex flex-col gap-5">
            {/* Perspective Header */}
            <div className="flex items-center justify-between border-b border-brand-base/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-surface">
                  2
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-text">
                    The Partner's Viewpoint
                  </h3>
                  <p className="text-[11px] text-brand-text-lighter">
                    What lands on your desk or dashboard
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-700/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                Pre-Qualified Lead
              </span>
            </div>

            {/* Dossier Card */}
            <div className="rounded-xl border border-brand-base/15 p-5 shadow-xs">
              <div className="flex items-start justify-between border-b border-brand-base/10 pb-3.5">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-brand-primary uppercase">
                    Incoming Client Intake Brief
                  </span>
                  <h4 className="mt-0.5 text-lg font-bold text-brand-text">
                    Thomas & Margaret M.
                  </h4>
                  <p className="text-xs text-brand-text-muted">
                    Origin: London, UK · British Passport Holders
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block rounded bg-brand-primary px-2 py-0.5 text-[10px] font-bold tracking-wider text-brand-surface uppercase">
                    D7 Visa Candidate
                  </span>
                  <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                    Income Verified: 2.6x Threshold
                  </p>
                </div>
              </div>

              {/* Dossier Structured Data Points */}
              <div className="mt-4 flex flex-col gap-3">
                {/* Timeline & Move Horizon */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-brand-base/10 p-2.5">
                    <span className="text-[10px] text-brand-text-lighter uppercase">
                      Target Move Date
                    </span>
                    <p className="font-bold text-brand-text">
                      Spring 2028 (18 months)
                    </p>
                  </div>
                  <div className="rounded-lg border border-brand-base/10 p-2.5">
                    <span className="text-[10px] text-brand-text-lighter uppercase">
                      Household Composition
                    </span>
                    <p className="font-bold text-brand-text">
                      Married couple (no dependents)
                    </p>
                  </div>
                </div>

                {/* Financial Breakdown */}
                <div className="rounded-lg border border-brand-primary-light/40 bg-brand-primary-light/15 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-semibold text-brand-text-lighter uppercase">
                      Passive Monthly Income
                    </span>
                    <span className="font-bold text-brand-primary">
                      €3,400 / mo
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-brand-text-muted">
                    Breakdown: UK State Pension (€1,850/mo) + SIPP drawdown
                    (€1,550/mo). Minimum legal requirement for couple:
                    €1,305/mo.
                  </p>
                </div>

                {/* Completed Prerequisites (Warm Hand-off) */}
                <div className="rounded-lg border border-brand-base/10 p-3">
                  <span className="text-[10px] font-semibold text-brand-text-lighter uppercase">
                    Completed in Retireaway Workflow
                  </span>
                  <div className="mt-1.5 flex flex-col gap-1 text-[11px] text-brand-text">
                    <div className="flex items-center gap-1.5">
                      <Lucide.Check className="size-3 text-emerald-700" />
                      <span>
                        12 months pension & investment statements compiled
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Lucide.Check className="size-3 text-emerald-700" />
                      <span>Portuguese tax number (NIF) issued</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Lucide.Check className="size-3 text-emerald-700" />
                      <span>
                        Shortlisted region: Silver Coast (rental budget
                        €1,200/mo)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Specific Client Question */}
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-3 text-[11px] text-amber-950">
                  <strong>Client's opening note:</strong> "We have our documents
                  ready and need legal counsel to handle our D7 consulate
                  appointment and coordinate our UK tax exit timing."
                </div>
              </div>
            </div>

            {/* Quick Action */}
            <div className="pt-1">
              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary py-2.5 text-xs font-semibold text-brand-surface shadow-xs transition hover:bg-brand-primary-dark"
              >
                <Lucide.CheckCircle2 className="size-4 text-brand-primary-light" />
                <span>One-Click: Accept Inquiry & Schedule Consultation</span>
              </button>
            </div>
          </div>

          <div className="mt-6 border-t border-brand-base/10 pt-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-primary">
              <Lucide.Zap className="size-4 shrink-0" />
              <span>Zero Wasted Discovery Time</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
              You skip the first 30 minutes of repetitive intake questions. You
              already know their budget, visa route, and timeline before saying
              hello.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Footer */}
      <div className="mt-10 rounded-xl border border-brand-base/10 bg-brand-surface-light p-5 text-center text-xs text-brand-text-muted lg:p-6">
        <span className="font-semibold text-brand-text">
          The Retireaway Pipeline:
        </span>{" "}
        High-intent members working through a roadmap → Embedded partner match
        at the point of need → Complete client dossier delivered straight to
        your team.
      </div>
    </section>
  );
}
