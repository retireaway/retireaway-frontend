import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { MatchmakerIntro } from "./matchmaker-intro";
import { RankingsTable, RunnerUpMatchGrid } from "./rankings-sections";
import { TopMatchSpotlight } from "./top-match-spotlight";
import { AppFrame } from "#/components/layouts/app-frame";
import { PersonaOverviewSection } from "#/components/layouts/persona-overview";
import { buttonVariants } from "#/components/ui/button";
import { PageHeader } from "#/components/ui/page-header";
import { paths } from "#/config/paths";
import { getAllCountries } from "#/data/catalog";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import { scoreCountryByCriteria } from "#/utils/matcher";

export function MatchmakerRankingsView() {
  const session = useSession();
  const [criteria] = useMatcher();

  const rankings = getAllCountries()
    .map((country) => scoreCountryByCriteria(country, criteria))
    .filter((entry) => entry.score > 0)
    .toSorted((first, second) => second.score - first.score);

  const topMatch = rankings[0];
  if (topMatch === undefined) {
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
      isWide={true}
    >
      <PageHeader.Root>
        <PageHeader.Heading>
          <PageHeader.Title>Your Destination Matches</PageHeader.Title>
          <p className="mt-2.5 font-roboto-mono text-xs text-brand-text-muted">
            {rankings.length} destinations ranked against your retirement
            persona
          </p>
        </PageHeader.Heading>

        <PageHeader.Actions className="gap-4 font-roboto-mono text-xs">
          <Wouter.Link
            href={paths.matchmaker.quiz.getHref()}
            className={buttonVariants({
              variant: "inlineMuted",
              size: "inline",
            })}
          >
            <Lucide.RotateCcw className="size-3.5" />
            Retake quiz
          </Wouter.Link>
          <span aria-hidden="true" className="text-brand-text-lighter">
            ·
          </span>
          <Wouter.Link
            href={paths.explore.hub.getHref()}
            className={buttonVariants({
              variant: "inlineMuted",
              size: "inline",
            })}
          >
            Explore all
          </Wouter.Link>
        </PageHeader.Actions>
      </PageHeader.Root>

      <div className="mt-8 flex flex-col gap-12">
        <TopMatchSpotlight top={topMatch} isLocked={isLocked} />
        <RankingsTable rankings={rankings} isLocked={isLocked} />
        <RunnerUpMatchGrid rankings={rankings} isLocked={isLocked} />
        <PersonaOverviewSection criteria={criteria} />
      </div>
    </AppFrame>
  );
}
