import * as React from "react";
import * as Lucide from "lucide-react";

export function MatchVerdict() {
  return (
    <section className="mx-auto max-w-310 px-6 py-12 lg:px-8 lg:py-16">
      {/* Section Header */}
      <div className="flex flex-col gap-4 border-b border-brand-base/10 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-brand-primary uppercase">
            <Lucide.Sparkles className="size-3.5" />
            Match Verdict · Concept A Matrix
          </span>
          <span className="rounded-full border border-brand-base/15 bg-brand-surface-light px-3 py-1 text-xs font-medium text-brand-text-muted">
            6 of 6 Preferences Matched
          </span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium tracking-wide text-brand-text-lighter">
              Based on your answers, you matched with...
            </span>
            <h2 className="text-4xl font-semibold tracking-tighter text-brand-text md:text-5xl lg:text-6xl">
              Portugal 🇵🇹
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-4 shadow-sm">
            <div className="flex size-12 items-center justify-center rounded-xl bg-brand-primary text-xl font-bold text-brand-surface">
              87
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
                Match Score
              </span>
              <span className="text-sm font-semibold text-brand-text">
                Excellent Compatibility
              </span>
            </div>
          </div>
        </div>

        <p className="max-w-180 text-base leading-relaxed text-brand-text-muted lg:text-lg">
          We analyzed your lifestyle preferences against 30+ destinations. Portugal ranked as your top match because it delivers on your exact requirements across budget, healthcare, visa simplicity, and climate.
        </p>
      </div>

      {/* Criteria Match Matrix (Driven by criteria.json matching pros) */}
      <div className="pt-8">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight text-brand-text">
            Why Portugal fits your criteria:
          </h3>
          <span className="text-xs text-brand-text-lighter">
            Verified with RetireAway country data
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Criterion 1: Budget (affordability-high) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-text-lighter uppercase">
                <Lucide.Wallet className="size-3.5 text-brand-primary" />
                Budget Fit
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                <Lucide.Check className="size-3" />
                Matched
              </span>
            </div>

            <div>
              <h4 className="text-base font-semibold text-brand-text">
                Fits your budget perfectly
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                Your $2,800/mo budget gives you ~$900/mo in comfortable headroom against Portugal's ~$1,900/mo average living cost.
              </p>
            </div>

            <div className="mt-auto border-t border-brand-base/5 pt-2 text-[11px] font-medium text-brand-text-lighter">
              Your answer: <span className="text-brand-text">$2,500 – $3,000 / month</span>
            </div>
          </div>

          {/* Criterion 2: Healthcare (healthcare-quality-high) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-text-lighter uppercase">
                <Lucide.ShieldCheck className="size-3.5 text-brand-primary" />
                Healthcare
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                <Lucide.Check className="size-3" />
                Matched
              </span>
            </div>

            <div>
              <h4 className="text-base font-semibold text-brand-text">
                World-class medical facilities
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                Universal access to the public SNS system upon residency, backed by an affordable private hospital network (~$120/mo).
              </p>
            </div>

            <div className="mt-auto border-t border-brand-base/5 pt-2 text-[11px] font-medium text-brand-text-lighter">
              Your answer: <span className="text-brand-text">High healthcare priority</span>
            </div>
          </div>

          {/* Criterion 3: Climate (climate-mediterranean & tag-warm-weather) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-text-lighter uppercase">
                <Lucide.Sun className="size-3.5 text-brand-primary" />
                Climate & Sun
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                <Lucide.Check className="size-3" />
                Matched
              </span>
            </div>

            <div>
              <h4 className="text-base font-semibold text-brand-text">
                Pleasant Mediterranean climate
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                Enjoy over 300 days of sunshine annually with mild winters in the Algarve and pleasant Atlantic breezes in the Silver Coast.
              </p>
            </div>

            <div className="mt-auto border-t border-brand-base/5 pt-2 text-[11px] font-medium text-brand-text-lighter">
              Your answer: <span className="text-brand-text">Warm & sunny year-round</span>
            </div>
          </div>

          {/* Criterion 4: Visa Ease (visa-ease-high) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-text-lighter uppercase">
                <Lucide.FileCheck className="size-3.5 text-brand-primary" />
                Residency & Visas
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                <Lucide.Check className="size-3" />
                Matched
              </span>
            </div>

            <div>
              <h4 className="text-base font-semibold text-brand-text">
                Straightforward residency
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                The D7 Passive Income Visa offers one of Europe's clearest paths for retirees with recurring pension or investment income.
              </p>
            </div>

            <div className="mt-auto border-t border-brand-base/5 pt-2 text-[11px] font-medium text-brand-text-lighter">
              Your answer: <span className="text-brand-text">Clear retirement visa route</span>
            </div>
          </div>

          {/* Criterion 5: Safety (safety-quality-high) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-text-lighter uppercase">
                <Lucide.Shield className="size-3.5 text-brand-primary" />
                Personal Safety
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                <Lucide.Check className="size-3" />
                Matched
              </span>
            </div>

            <div>
              <h4 className="text-base font-semibold text-brand-text">
                Exceptional personal safety
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                Consistently ranked among the top 10 safest countries worldwide (Global Peace Index) with welcoming local communities.
              </p>
            </div>

            <div className="mt-auto border-t border-brand-base/5 pt-2 text-[11px] font-medium text-brand-text-lighter">
              Your answer: <span className="text-brand-text">Safe & peaceful environment</span>
            </div>
          </div>

          {/* Criterion 6: Expat Community (community-established & english-commonly-used) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-text-lighter uppercase">
                <Lucide.Users className="size-3.5 text-brand-primary" />
                Community & English
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                <Lucide.Check className="size-3" />
                Matched
              </span>
            </div>

            <div>
              <h4 className="text-base font-semibold text-brand-text">
                Common English in expat areas
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                Established international hubs across Cascais, Lisbon, and the Algarve make transitioning social life and daily errands easy.
              </p>
            </div>

            <div className="mt-auto border-t border-brand-base/5 pt-2 text-[11px] font-medium text-brand-text-lighter">
              Your answer: <span className="text-brand-text">Established international community</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
