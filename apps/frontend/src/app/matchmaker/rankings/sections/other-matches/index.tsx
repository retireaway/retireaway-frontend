import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import type { RankingT } from "#/utils/matchmaker";
import { CountryRankingCard } from "#/components/country-ranking-card";

export function OtherMatches({ rankings }: { rankings: readonly RankingT[] }) {
  return (
    <section className="relative mx-auto max-w-310 px-8 pt-2 pb-16">
      <div className="relative overflow-hidden rounded-xl">
        <ul className="grid grid-cols-3 gap-5 select-none">
          {rankings.map((ranking) => (
            <li key={ranking.country.id}>
              <CountryRankingCard
                country={ranking.country}
                score={ranking.score}
                cons={[
                  ...new Set(rankings.flatMap((item) => item.criteria.fail)),
                ]}
              />
            </li>
          ))}
        </ul>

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
              <Wouter.Link href="~/auth/login" className="block w-full">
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
      </div>
    </section>
  );
}
