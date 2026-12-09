import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { buttonVariants } from "#/components/ui/button";
import { ProgressBar } from "#/components/ui/progress-bar";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import type { CountryT } from "#/types/country";
import type { MatchScore, MatchScoreDetail } from "#/types/match-score";

function MatchCriteriaColumn({
  heading,
  emptyMessage,
  isPositive,
  items,
}: {
  readonly heading: string;
  readonly emptyMessage: string;
  readonly isPositive: boolean;
  readonly items: readonly MatchScoreDetail[];
}) {
  return (
    <div className="border border-brand-base/20 bg-brand-surface-light p-5">
      <h3
        className={`flex items-center gap-2 font-roboto-mono text-[11px] font-medium tracking-wider uppercase ${
          isPositive ? "text-brand-primary" : "text-brand-accent"
        }`}
      >
        {isPositive ? (
          <Lucide.CircleCheck className="size-4" />
        ) : (
          <Lucide.AlertCircle className="size-4" />
        )}
        <span>
          {heading} ({items.length})
        </span>
      </h3>

      {items.length === 0 ? (
        <p className="mt-4 text-xs leading-relaxed text-brand-text-muted">
          {emptyMessage}
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {items.map((item) => (
            <li key={item.title}>
              <p className="text-sm font-medium text-brand-text">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MatchAnalysisHeader({
  countryName,
  score,
  rank,
  totalRanked,
}: {
  readonly countryName: string;
  readonly score: number;
  readonly rank: number | undefined;
  readonly totalRanked: number;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow className="inline-flex items-center gap-1.5">
          <Lucide.Sparkles className="size-3 stroke-brand-accent" />
          <span>Matchmaker Analysis</span>
          {rank !== undefined && totalRanked > 0 && (
            <span className="text-brand-text-light">
              · #{rank} of {totalRanked}
            </span>
          )}
        </Eyebrow>
        <div className="mt-1.5 flex flex-wrap items-center gap-3">
          <SectionTitle>Your Match with {countryName}</SectionTitle>
          <Badge variant="pillPrimary">{score}% Match</Badge>
        </div>
      </div>

      <div className="flex items-center gap-3 font-roboto-mono text-xs">
        <Wouter.Link
          href={paths.matchmaker.rankings.getHref()}
          className={buttonVariants({
            variant: "inlinePrimary",
            size: "inline",
          })}
        >
          All rankings
        </Wouter.Link>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Wouter.Link
          href={paths.matchmaker.quiz.getHref()}
          className={buttonVariants({
            variant: "inlineMuted",
            size: "inline",
          })}
        >
          Retake quiz
        </Wouter.Link>
      </div>
    </div>
  );
}

export function DestinationMatchAnalysisSection({
  country,
  matchResult,
  rank,
  totalRanked,
}: {
  readonly country: CountryT;
  readonly matchResult: MatchScore;
  readonly rank: number | undefined;
  readonly totalRanked: number;
}) {
  return (
    <section
      id={paths.explore.destination.sections.matchAnalysis}
      className="scroll-mt-8 border-t border-brand-base/15 pt-10"
    >
      <MatchAnalysisHeader
        countryName={country.name}
        score={matchResult.score}
        rank={rank}
        totalRanked={totalRanked}
      />

      <ProgressBar percent={matchResult.score} size="md" className="mt-4" />

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <MatchCriteriaColumn
          heading="Why It Fits"
          emptyMessage={`No quiz criteria matched ${country.name} directly.`}
          isPositive={true}
          items={matchResult.pass}
        />
        <MatchCriteriaColumn
          heading="Trade-offs"
          emptyMessage={`No quiz trade-offs flagged for ${country.name}.`}
          isPositive={false}
          items={matchResult.fail}
        />
      </div>
    </section>
  );
}
