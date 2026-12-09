import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { Button, buttonVariants } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { SectionHeader } from "#/components/ui/section-header";
import { paths } from "#/config/paths";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { MatchScore } from "#/types/match-score";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

const LOCKED_TABLE_LIMIT = 3;
const UNLOCKED_TABLE_LIMIT = 10;
const LOCKED_RUNNER_UP_SLICE_END = 4;
const UNLOCKED_RUNNER_UP_SLICE_END = 7;

function buildStartPlanHref(countrySlug: string, isLocked: boolean): string {
  const planHref = paths.plans.getHref({ createSlug: countrySlug });
  return isLocked ? paths.auth.login.getHref(planHref) : planHref;
}

function RankingsRowActions({
  matchAnalysisHref,
  startPlanHref,
  isComparing,
  onToggleCompare,
}: {
  readonly matchAnalysisHref: string;
  readonly startPlanHref: string;
  readonly isComparing: boolean;
  readonly onToggleCompare: () => void;
}) {
  return (
    <div className="inline-flex items-center gap-3 font-roboto-mono text-[11px]">
      <Wouter.Link
        href={matchAnalysisHref}
        className={buttonVariants({
          variant: "inlineMuted",
          size: "inline",
          className: "text-[11px]",
        })}
      >
        Analysis
      </Wouter.Link>
      <span aria-hidden="true" className="text-brand-text-lighter">
        ·
      </span>
      <Button
        variant={isComparing ? "inlinePrimary" : "inlineMuted"}
        size="inline"
        onClick={onToggleCompare}
        className="text-[11px]"
      >
        {isComparing ? "Comparing" : "Compare"}
      </Button>
      <span aria-hidden="true" className="text-brand-text-lighter">
        ·
      </span>
      <Wouter.Link
        href={startPlanHref}
        className={buttonVariants({
          variant: "inlinePrimary",
          size: "inline",
          className: "gap-1 text-[11px]",
        })}
      >
        <Lucide.Plus className="size-3" />
        Plan
      </Wouter.Link>
    </div>
  );
}

function RankingsTableRow({
  entry,
  rank,
  currency,
  isLocked,
  isComparing,
  onToggleCompare,
}: {
  readonly entry: MatchScore;
  readonly rank: number;
  readonly currency: CurrencyT;
  readonly isLocked: boolean;
  readonly isComparing: boolean;
  readonly onToggleCompare: () => void;
}) {
  const { country, score } = entry;
  const est30yrUsd = calculate30yr(country).couple.inflated;

  return (
    <tr className="transition-colors hover:bg-brand-surface/40">
      <td className="px-3.5 py-3 font-roboto-mono text-brand-text-light">
        #{rank}
      </td>
      <td className="px-3.5 py-3">
        <Wouter.Link
          href={paths.explore.destination.getHref(country.slug)}
          className="inline-flex items-center gap-2.5 font-medium text-brand-text hover:text-brand-primary"
        >
          <Flag code={country.code} label={country.name} size="sm" />
          <span className="whitespace-nowrap">{country.name}</span>
        </Wouter.Link>
      </td>
      <td className="px-3.5 py-3 whitespace-nowrap text-brand-text-muted">
        {country.region}
      </td>
      <td className="px-3.5 py-3 whitespace-nowrap text-brand-text-muted">
        {country.climate}
      </td>
      <td className="px-3.5 py-3 font-roboto-mono whitespace-nowrap text-brand-text">
        {formatFromUsd(country.expenditure.couple, currency, "Exact")}
      </td>
      <td className="px-3.5 py-3 font-roboto-mono whitespace-nowrap text-brand-text-muted">
        {formatFromUsd(est30yrUsd, currency, "Compact")}
      </td>
      <td className="px-3.5 py-3 font-roboto-mono font-medium whitespace-nowrap text-brand-primary">
        {score}%
      </td>
      <td className="px-3.5 py-3 text-right whitespace-nowrap">
        <RankingsRowActions
          matchAnalysisHref={paths.explore.destination.getHref(
            country.slug,
            paths.explore.destination.sections.matchAnalysis,
          )}
          startPlanHref={buildStartPlanHref(country.slug, isLocked)}
          isComparing={isComparing}
          onToggleCompare={onToggleCompare}
        />
      </td>
    </tr>
  );
}

function RankingsTableHead() {
  return (
    <thead>
      <tr className="border-b border-dashed border-brand-base/25 bg-brand-surface/50 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        <th className="px-3.5 py-2.5 font-medium">Rank</th>
        <th className="px-3.5 py-2.5 font-medium">Destination</th>
        <th className="px-3.5 py-2.5 font-medium">Region</th>
        <th className="px-3.5 py-2.5 font-medium">Climate</th>
        <th className="px-3.5 py-2.5 font-medium">Couple / mo</th>
        <th className="px-3.5 py-2.5 font-medium">30-yr Est.</th>
        <th className="px-3.5 py-2.5 font-medium">Match</th>
        <th className="px-3.5 py-2.5 text-right font-medium">Actions</th>
      </tr>
    </thead>
  );
}

export function RankingsTable({
  rankings,
  isLocked,
}: {
  readonly rankings: readonly MatchScore[];
  readonly isLocked: boolean;
}) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const rows = rankings.slice(
    0,
    isLocked ? LOCKED_TABLE_LIMIT : UNLOCKED_TABLE_LIMIT,
  );

  return (
    <section>
      <SectionHeader.Root className="border-b-0 pb-0">
        <SectionHeader.Heading>
          <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Top {rows.length} Comparison
          </h2>
          <SectionHeader.Description className="mt-1 text-xs">
            Side-by-side costs, climate, and match scores across your highest
            ranked destinations.
          </SectionHeader.Description>
        </SectionHeader.Heading>
        <SectionHeader.Actions>
          <Wouter.Link
            href={paths.compare.getHref()}
            className={buttonVariants({
              variant: "inlineMuted",
              size: "inline",
            })}
          >
            Open Compare ({compare.selectedCountries.length})
          </Wouter.Link>
        </SectionHeader.Actions>
      </SectionHeader.Root>

      <div className="mt-4 overflow-x-auto border border-dashed border-brand-base/30">
        <table className="w-full min-w-170 border-collapse text-left">
          <RankingsTableHead />
          <tbody className="divide-y divide-brand-base/15 text-xs">
            {rows.map((entry, index) => (
              <RankingsTableRow
                key={entry.country.id}
                entry={entry}
                rank={index + 1}
                currency={currency}
                isLocked={isLocked}
                isComparing={compare.isCountrySelected(entry.country.id)}
                onToggleCompare={() => {
                  compare.toggleCountry(entry.country);
                }}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RunnerUpCardMedia({
  country,
  rank,
  score,
}: {
  readonly country: CountryT;
  readonly rank: number;
  readonly score: number;
}) {
  return (
    <Card.Media className="aspect-[16/10]">
      <Wouter.Link
        href={paths.explore.destination.getHref(country.slug)}
        className="block size-full"
      >
        <img
          loading="lazy"
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          alt={country.name}
          className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
        />
      </Wouter.Link>
      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
        <Badge variant="pillSurface" className="bg-brand-surface-light/95">
          #{rank}
        </Badge>
        <Badge variant="pillPrimary">{score}%</Badge>
      </div>
    </Card.Media>
  );
}

function RunnerUpCardFooter({
  destinationHref,
  startPlanHref,
  isComparing,
  onToggleCompare,
}: {
  readonly destinationHref: string;
  readonly startPlanHref: string;
  readonly isComparing: boolean;
  readonly onToggleCompare: () => void;
}) {
  return (
    <Card.Footer className="mt-4 pt-3">
      <Button
        variant={isComparing ? "inlinePrimary" : "inlineMuted"}
        size="inline"
        onClick={onToggleCompare}
        className="text-[11px]"
      >
        {isComparing ? "Comparing" : "Compare"}
      </Button>
      <div className="flex items-center gap-3">
        <Wouter.Link
          href={destinationHref}
          className={buttonVariants({
            variant: "inlineMuted",
            size: "inline",
            className: "text-[11px]",
          })}
        >
          Guide
        </Wouter.Link>
        <Wouter.Link
          href={startPlanHref}
          className={buttonVariants({
            variant: "primary",
            size: "xs",
            className: "gap-1 px-3 text-[11px]",
          })}
        >
          <Lucide.Plus className="size-3" />
          Plan
        </Wouter.Link>
      </div>
    </Card.Footer>
  );
}

function RunnerUpNotesList({
  pass,
  fail,
}: {
  readonly pass: MatchScore["pass"];
  readonly fail: MatchScore["fail"];
}) {
  return (
    <ul className="mt-3.5 flex flex-1 flex-col gap-1 text-[11px] text-brand-text-muted">
      {pass.slice(0, 2).map((item) => (
        <li key={item.title} className="flex items-start gap-1.5">
          <Lucide.Check className="mt-0.5 size-3 shrink-0 stroke-brand-primary" />
          <span className="line-clamp-1">{item.description}</span>
        </li>
      ))}
      {fail.slice(0, 1).map((item) => (
        <li key={item.title} className="flex items-start gap-1.5">
          <Lucide.Minus className="mt-0.5 size-3 shrink-0 stroke-brand-accent" />
          <span className="line-clamp-1">{item.description}</span>
        </li>
      ))}
    </ul>
  );
}

function RunnerUpMatchCard({
  entry,
  rank,
  currency,
  isLocked,
  isComparing,
  onToggleCompare,
}: {
  readonly entry: MatchScore;
  readonly rank: number;
  readonly currency: CurrencyT;
  readonly isLocked: boolean;
  readonly isComparing: boolean;
  readonly onToggleCompare: () => void;
}) {
  const { country, score, pass, fail } = entry;
  const destinationHref = paths.explore.destination.getHref(country.slug);
  const matchAnalysisHref = paths.explore.destination.getHref(
    country.slug,
    paths.explore.destination.sections.matchAnalysis,
  );

  return (
    <Card.Root
      className={
        isComparing ? "border-brand-primary ring-1 ring-brand-primary/30" : ""
      }
    >
      <RunnerUpCardMedia country={country} rank={rank} score={score} />

      <Card.Body className="p-4">
        <div className="flex items-center gap-2.5">
          <Flag code={country.code} label={country.name} size="md" />
          <div className="min-w-0">
            <Wouter.Link
              href={destinationHref}
              className="block truncate text-sm font-semibold tracking-tight text-brand-text hover:text-brand-primary"
            >
              {country.name}
            </Wouter.Link>
            <div className="font-roboto-mono text-[10px] text-brand-text-light">
              {country.region} · {country.climate}
            </div>
          </div>
        </div>

        <MetricGrid.Root className="mt-3.5 grid-cols-2">
          <MetricGrid.Cell className="border-r px-2.5 py-1.5">
            <MetricGrid.Label>Single / mo</MetricGrid.Label>
            <MetricGrid.Value className="text-xs">
              {formatFromUsd(country.expenditure.single, currency, "Exact")}
            </MetricGrid.Value>
          </MetricGrid.Cell>
          <MetricGrid.Cell className="px-2.5 py-1.5">
            <MetricGrid.Label>Couple / mo</MetricGrid.Label>
            <MetricGrid.Value className="text-xs">
              {formatFromUsd(country.expenditure.couple, currency, "Exact")}
            </MetricGrid.Value>
          </MetricGrid.Cell>
        </MetricGrid.Root>

        <RunnerUpNotesList pass={pass} fail={fail} />

        <RunnerUpCardFooter
          destinationHref={matchAnalysisHref}
          startPlanHref={buildStartPlanHref(country.slug, isLocked)}
          isComparing={isComparing}
          onToggleCompare={onToggleCompare}
        />
      </Card.Body>
    </Card.Root>
  );
}

function RunnerUpUnlockBanner({
  hiddenCount,
}: {
  readonly hiddenCount: number;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-dashed border-brand-base/35 bg-brand-surface/50 px-5 py-5">
      <div>
        <p className="text-sm font-medium text-brand-text">
          Sign in to unlock {hiddenCount} more matched destinations
        </p>
        <p className="mt-1 text-xs text-brand-text-muted">
          Save your retirement persona, view your full top-10 table, and build
          personalized relocation checklists.
        </p>
      </div>

      <Wouter.Link
        href={paths.auth.login.getHref(paths.matchmaker.rankings.getHref())}
        className={buttonVariants({
          variant: "primary",
          size: "md",
          className: "px-5",
        })}
      >
        <Lucide.LockOpen className="size-3.5" />
        Sign in — free
      </Wouter.Link>
    </div>
  );
}

export function RunnerUpMatchGrid({
  rankings,
  isLocked,
}: {
  readonly rankings: readonly MatchScore[];
  readonly isLocked: boolean;
}) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const runnerUps = rankings.slice(
    1,
    isLocked ? LOCKED_RUNNER_UP_SLICE_END : UNLOCKED_RUNNER_UP_SLICE_END,
  );

  if (runnerUps.length === 0) {
    return undefined;
  }

  const hiddenCount = Math.max(0, rankings.length - LOCKED_RUNNER_UP_SLICE_END);
  const totalRunnerUps = rankings.length - 1;

  return (
    <section>
      <div>
        <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
          Runner-up Destinations ({runnerUps.length})
        </h2>
        <p className="mt-1 text-xs text-brand-text-muted">
          Top {runnerUps.length} of {totalRunnerUps} runner-up matches against
          your retirement persona.
        </p>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {runnerUps.map((entry, index) => (
          <li key={entry.country.id}>
            <RunnerUpMatchCard
              entry={entry}
              rank={index + 2}
              currency={currency}
              isLocked={isLocked}
              isComparing={compare.isCountrySelected(entry.country.id)}
              onToggleCompare={() => {
                compare.toggleCountry(entry.country);
              }}
            />
          </li>
        ))}
      </ul>

      {isLocked && hiddenCount > 0 && (
        <RunnerUpUnlockBanner hiddenCount={hiddenCount} />
      )}
    </section>
  );
}
