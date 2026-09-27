import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { CountryRankingCard } from "#/components/country-ranking-card";
import type { MatchScore } from "#/types/match-score";

export type OtherMatchesProps = {
  rankings: readonly MatchScore[];
  isLocked?: boolean;
};

export function OtherMatches({ rankings, isLocked }: OtherMatchesProps) {
  return (
    <section className="relative mx-auto max-w-310 px-4 sm:px-6 lg:px-8 pt-2 pb-16">
      {!isLocked && (
        <header className="mb-6 flex flex-col gap-1">
          <div className="h-8" />

          <p className="text-xs font-semibold tracking-widest text-brand-primary-light uppercase">
            Your runner ups
          </p>

          <div className="h-2" />

          <div className="flex flex-wrap items-start justify-between gap-6 lg:gap-8">
            <h2 className="max-w-120 text-2xl leading-snug font-semibold tracking-tight text-brand-primary lg:text-4xl">
              Explore more destinations that fit your criteria
            </h2>

            <p className="max-w-120 text-sm leading-relaxed text-brand-text-light lg:mt-2 lg:text-base">
              Compare other countries that matched your unique lifestyle and
              climate preferences.
            </p>
          </div>

          <div className="h-8" />
        </header>
      )}

      <div className="relative overflow-hidden rounded-xl">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rankings.slice(0, isLocked ? 3 : undefined).map((score) => (
            <li key={score.country.id}>
              <CountryRankingCard
                country={score.country}
                score={score.score}
                cons={[
                  ...new Set(
                    rankings.flatMap((item) =>
                      item.fail.map((_) => _.description),
                    ),
                  ),
                ]}
              />
            </li>
          ))}
        </ul>

        {isLocked && (
          <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center bg-linear-to-b from-white/10 via-white/85 via-40% to-white p-6 backdrop-blur-[3px]">
            <div className="relative z-10 mx-auto flex max-w-md flex-col items-center gap-2.5 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary shadow-xs">
                <Lucide.LockKeyhole className="size-6" />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-bold tracking-tight text-brand-text">
                  Sign in to see all your matches
                </h3>
                <p className="text-sm leading-relaxed text-brand-text-muted">
                  Create a free account to view in-depth destination guides,
                  compare side-by-side cost projections, and save customized
                  roadmaps.
                </p>
              </div>

              <div className="w-full pt-1">
                <Wouter.Link
                  href="~/auth/login?resume=/matcher/rankings"
                  className="block w-full"
                >
                  <span className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand-primary px-8 py-3.5 text-base font-bold text-white shadow-md">
                    Sign in to view all matches
                    <Lucide.MoveRight className="size-4.5" />
                  </span>
                </Wouter.Link>
              </div>

              <span className="text-[11px] font-medium text-brand-text-lighter">
                Free forever • No credit card required
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
