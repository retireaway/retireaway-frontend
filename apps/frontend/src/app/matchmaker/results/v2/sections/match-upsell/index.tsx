import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { useMatchmaker } from "#/contexts/matchmaker";
import { rankCountries } from "#/utils/matchmaker";

export function MatchUpsell() {
  const { responses } = useMatchmaker();

  const runnerUps = React.useMemo(() => {
    const ranked = rankCountries(COUNTRIES, responses).filter(
      (_) => _.score > 0,
    );
    if (ranked.length > 1) {
      return ranked.slice(1, 8);
    }
    const defaultSlugs = [
      "spain",
      "italy",
      "france",
      "greece",
      "cyprus",
      "malta",
      "croatia",
    ];
    const fallbackCountries = COUNTRIES.filter((c) =>
      defaultSlugs.includes(c.slug),
    );
    const fallbackScores = [84, 81, 79, 76, 73, 70, 68];
    return fallbackCountries.map((country, idx) => ({
      country,
      score: fallbackScores[idx] ?? 70,
    }));
  }, [responses]);

  return (
    <section className="mx-auto max-w-310 px-6 py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: HOME HERO TYPOGRAPHY & MESSAGING                             */}
        {/* ========================================================================= */}
        <div className="flex flex-col items-start gap-6">
          {/* Eyebrow Tag */}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-medium text-brand-primary">
            <span className="size-1.5 rounded-full bg-brand-primary"></span>
            15+ Matches Found
          </span>

          {/* Section Title */}
          <h2 className="max-w-7xl text-4xl leading-10 font-semibold tracking-tighter text-balance md:text-5xl md:leading-14 lg:text-6xl lg:leading-16">
            Unlock your{" "}
            <span className="text-brand-primary">complete shortlist.</span>
          </h2>

          {/* Value Proposition Description */}
          <p className="max-w-120 text-base leading-relaxed text-brand-text-muted sm:text-lg">
            Sign in to unlock your full destination shortlist, compare
            side-by-side cost projections, and receive instant alerts when visa
            regulations, tax treaties, or living costs shift.
          </p>

          {/* Action Button (Retake quiz removed and moved to dedicated banner) */}
          <div className="flex flex-wrap gap-3 pt-1">
            <Wouter.Link href="/auth/login">
              <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-7 py-4 text-base font-semibold text-brand-surface no-underline shadow-[0_12px_26px_-14px_rgba(28,59,48,0.75)] transition-colors hover:bg-brand-primary-dark">
                Sign in to unlock matches <Lucide.MoveRight className="size-5" />
              </span>
            </Wouter.Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: 7 MATCHES TABLE WITH 'PLAN' ACTION COLUMN                   */}
        {/* ========================================================================= */}
        <div className="flex w-full flex-col divide-y divide-neutral-200">
          {runnerUps.map(({ country, score }, index) => {
            const rank = index + 2; // #2 to #8
            return (
              <div
                key={country.id}
                className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0 sm:py-3"
              >
                {/* Left: Match Rank + Circular Flag + Country Name */}
                <div className="flex items-center gap-3 sm:gap-3.5">
                  <span className="w-5 text-left text-xs font-semibold text-brand-text-muted sm:text-sm">
                    #{rank}
                  </span>

                  <div className="relative size-6 overflow-hidden rounded-full border border-neutral-300 shadow-2xs sm:size-7">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                      alt={country.name}
                      className="size-full object-cover object-center"
                    />
                  </div>

                  <span className="text-sm font-semibold text-brand-text sm:text-base">
                    {country.name}
                  </span>
                </div>

                {/* Right: Match Score + "Plan" Button */}
                <div className="flex items-center gap-6 sm:gap-8">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-brand-primary sm:text-sm">
                      {score}%
                    </span>
                    <span className="hidden text-xs text-brand-text-muted sm:inline">
                      Match
                    </span>
                  </div>

                  <Wouter.Link
                    href={`/auth/login?intent=plan&country=${country.slug}`}
                  >
                    <span className="inline-flex cursor-pointer items-center justify-center rounded-full bg-brand-primary/10 px-4 py-1 text-xs font-semibold text-brand-primary transition-all hover:bg-brand-primary hover:text-white sm:px-4.5 sm:py-1.5">
                      Plan
                    </span>
                  </Wouter.Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
