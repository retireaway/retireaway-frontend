import * as Lucide from "lucide-react";
import * as Wouter from "wouter";

export function MatchmakerIntro() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Retirement Matchmaker
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-brand-text-muted">
        Build your retirement persona in 17 quick questions. RetireAway scores
        destinations against your budget, climate, language, tax, and visa
        preferences.
      </p>

      <div className="mt-8 grid grid-cols-1 border border-dashed border-brand-base/30 sm:grid-cols-3">
        <div className="border-b border-dashed border-brand-base/25 px-4 py-3.5 sm:border-r sm:border-b-0">
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            01 · Persona
          </span>
          <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
            Capture household size, monthly budget, climate, and dealbreakers.
          </p>
        </div>

        <div className="border-b border-dashed border-brand-base/25 px-4 py-3.5 sm:border-r sm:border-b-0">
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            02 · Rankings
          </span>
          <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
            See transparent pass/trade-off breakdowns and 30-year cost estimates.
          </p>
        </div>

        <div className="px-4 py-3.5">
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            03 · Plans
          </span>
          <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
            Turn any top match into a 34-step relocation checklist in one click.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Wouter.Link
          href="/matchmaker/quiz"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-primary px-6 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          <Lucide.Sparkles className="size-3.5" />
          Start Matchmaker Quiz
        </Wouter.Link>

        <Wouter.Link
          href="/explore"
          className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
        >
          Or browse all destinations
        </Wouter.Link>
      </div>
    </div>
  );
}
