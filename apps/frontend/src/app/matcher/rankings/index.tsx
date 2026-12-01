import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { MatchmakerIntro } from "./matchmaker-intro";
import { TopMatchSpotlight } from "./top-match";
import { MatchGrid, RankingsTable } from "./rankings-table";
import { AppFrame } from "#/components/app-frame";
import { MatchCriteriaOverview } from "#/app/user/match-criteria-overview";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { useMatcher } from "#/contexts/matcher";
import { useSession } from "#/contexts/session";
import type { CountryT } from "#/types/country";
import { scoreCountryByCriteria } from "#/utils/matcher";

export function Rankings() {
  const session = useSession();
  const [criteria] = useMatcher();

  const rankings = (COUNTRIES as readonly CountryT[])
    .map((country) => scoreCountryByCriteria(country, criteria))
    .filter((score) => score.score > 0)
    .toSorted((a, b) => b.score - a.score);

  const top = rankings[0];

  if (top === undefined) {
    return (
      <AppFrame activeSection="Matchmaker" crumbs={[{ label: "Matchmaker" }]}>
        <MatchmakerIntro />
      </AppFrame>
    );
  }

  const isLocked = session.tag === "NotAuthenticated";

  return (
    <AppFrame
      activeSection="Matchmaker"
      crumbs={[{ label: "Matchmaker" }]}
      wide
    >
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-brand-base/30 pb-6">
        <div>
          <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Your Destination Matches
          </h1>
          <p className="mt-2.5 font-roboto-mono text-xs text-brand-text-muted">
            {rankings.length} destinations ranked against your retirement
            persona
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-roboto-mono text-xs">
          <Wouter.Link
            href="/matchmaker/quiz"
            className="inline-flex items-center gap-1.5 text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
          >
            <Lucide.RotateCcw className="size-3.5" />
            Retake quiz
          </Wouter.Link>

          <span aria-hidden="true" className="text-brand-text-lighter">
            ·
          </span>

          <Wouter.Link
            href="/explore"
            className="text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
          >
            Explore all
          </Wouter.Link>
        </div>
      </header>

      <div className="mt-8 flex flex-col gap-12">
        <TopMatchSpotlight top={top} isLocked={isLocked} />

        <RankingsTable rankings={rankings} isLocked={isLocked} />

        <MatchGrid rankings={rankings} isLocked={isLocked} />

        <MatchCriteriaOverview criteria={criteria} />
      </div>
    </AppFrame>
  );
}
