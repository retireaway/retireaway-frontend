import * as Wouter from "wouter";
import type { MatchScore } from "#/types/match-score";

export type MatchUpsellProps = {
  rankings: readonly MatchScore[];
  isLocked?: boolean;
};

export function MatchUpsell({ rankings, isLocked = true }: MatchUpsellProps) {
  if (!isLocked) {
    return undefined;
  }

  return (
    <section className="mx-auto max-w-310 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-center gap-8 lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-medium text-brand-primary">
            <span className="size-1.5 rounded-full bg-brand-primary"></span>
            15+ Matches Found
          </p>

          <h2 className="max-w-7xl text-3xl leading-tight font-semibold tracking-tighter text-balance sm:text-4xl sm:leading-tight lg:text-6xl lg:leading-16">
            Unlock your{" "}
            <span className="text-brand-primary">complete shortlist.</span>
          </h2>

          <p className="max-w-120 text-base leading-relaxed text-brand-text-muted sm:text-lg">
            Sign in to unlock your full destination shortlist, compare
            side-by-side cost projections, and receive instant alerts when visa
            regulations, tax treaties, or living costs shift.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-1">
            <Wouter.Link href="~/auth/login?resume=/matcher/rankings">
              <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-7 py-4 text-base font-semibold text-brand-surface no-underline shadow-[0_12px_26px_-14px_rgba(28,59,48,0.75)]">
                Unlock your matches
              </span>
            </Wouter.Link>
          </div>
        </div>

        <div className="flex w-full flex-col divide-y divide-neutral-200">
          {rankings.map(({ country, score }, index) => {
            const rank = index + 2; // #2 to #8
            return (
              <div
                key={country.id}
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                  <span className="w-5 shrink-0 text-left text-sm font-semibold text-brand-text-muted">
                    #{rank}
                  </span>

                  <div className="relative size-7 shrink-0 overflow-hidden rounded-full border border-neutral-300 shadow-2xs">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                      alt={country.name}
                      className="size-full object-cover object-center"
                    />
                  </div>

                  <span className="truncate text-sm font-semibold text-brand-text sm:text-base">
                    {country.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-4 sm:gap-8">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-brand-primary">
                      {score}%
                    </span>
                    <span className="text-xs text-brand-text-muted">Match</span>
                  </div>

                  <Wouter.Link href={`~/planning/${country.slug}`}>
                    <span className="inline-flex cursor-pointer items-center justify-center rounded-full bg-brand-primary/10 px-4.5 py-1.5 text-xs font-semibold text-brand-primary">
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
