import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { BentoGrid } from "#/components/ui/bento-grid";
import { buttonVariants } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Eyebrow } from "#/components/ui/typography";
import { WORKSPACE_MATCHES_PREVIEW_COUNT_MAX } from "#/config/constants";
import { paths } from "#/config/paths";
import { getAllCountries } from "#/data/catalog";
import {
  COUPLE_BUDGET_OPTIONS,
  findOptionTitle,
  OPTIONS_CLIMATE,
  OPTIONS_CONTINENTS,
  OPTIONS_ENGLISH,
  OPTIONS_PRIORITIES,
  OPTIONS_TAX,
  OPTIONS_TIMELINE,
  SINGLE_BUDGET_OPTIONS,
  type QuizOption,
} from "#/data/matchmaker-options";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CurrencyT } from "#/types/currency";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import { formatCurrency, formatFromUsd } from "#/utils/currency";

function TopMatchPreviewCard({
  entry,
  rankNumber,
  currency,
}: {
  readonly entry: MatchScore;
  readonly rankNumber: number;
  readonly currency: CurrencyT;
}) {
  const destinationHref = paths.explore.destination.getHref(entry.country.slug);

  return (
    <Card.Root className="h-full">
      <Card.Media aspect="wide">
        <Wouter.Link href={destinationHref} className="block size-full">
          <img
            loading="lazy"
            src={`/images/countries/${entry.country.slug}/${entry.country.slug}.webp`}
            alt={entry.country.name}
            className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
          />
        </Wouter.Link>
        <div className="pointer-events-none absolute top-2 left-2 flex items-center gap-1">
          <Badge variant="pillSurface" className="h-5 px-2 py-0">
            #{rankNumber}
          </Badge>
          <Badge variant="pillPrimary" className="h-5 px-2 py-0">
            {entry.score}%
          </Badge>
        </div>
      </Card.Media>

      <Card.Body className="p-3 sm:p-3">
        <div className="flex items-center gap-2">
          <Flag code={entry.country.code} label={entry.country.name} size="sm" />
          <Wouter.Link
            href={destinationHref}
            className="truncate text-xs font-semibold text-brand-text hover:text-brand-primary"
          >
            {entry.country.name}
          </Wouter.Link>
        </div>
        <p className="mt-1 font-roboto-mono text-[10px] text-brand-text-light">
          {formatFromUsd(entry.country.expenditure.couple, currency, "Exact")}
          /mo couple
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3 font-roboto-mono text-[10px]">
          <Wouter.Link
            href={destinationHref}
            className="text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
          >
            Guide
          </Wouter.Link>
          <Wouter.Link
            href={paths.plans.getHref({ createSlug: entry.country.slug })}
            className="text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            + Plan
          </Wouter.Link>
        </div>
      </Card.Body>
    </Card.Root>
  );
}

export function MatchesBentoTile({
  hasCriteria,
  topMatches,
}: {
  readonly hasCriteria: boolean;
  readonly topMatches: readonly MatchScore[];
}) {
  const [currency] = useCurrency();
  const totalCountriesCount = getAllCountries().length;

  return (
    <BentoGrid.Tile>
      <BentoGrid.TileHeader>
        <div>
          <Eyebrow>Matchmaker</Eyebrow>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Top Destination Matches
          </h2>
        </div>
        <Wouter.Link
          href={
            hasCriteria
              ? paths.matchmaker.rankings.getHref()
              : paths.matchmaker.quiz.getHref()
          }
          className="font-roboto-mono text-[11px] text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          {hasCriteria ? "Full rankings" : "Take quiz"}
        </Wouter.Link>
      </BentoGrid.TileHeader>

      {hasCriteria && topMatches.length > 0 ? (
        <ul className="mt-4 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
          {topMatches
            .slice(0, WORKSPACE_MATCHES_PREVIEW_COUNT_MAX)
            .map((entry, index) => (
              <li key={entry.country.id}>
                <TopMatchPreviewCard
                  entry={entry}
                  rankNumber={index + 1}
                  currency={currency}
                />
              </li>
            ))}
        </ul>
      ) : (
        <div className="mt-5 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Complete the matchmaker quiz to score all {totalCountriesCount}{" "}
            retirement destinations against your budget, climate, tax, and
            community preferences.
          </p>
          <Wouter.Link
            href={paths.matchmaker.quiz.getHref()}
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            <Lucide.Sparkles className="size-3.5" />
            Start matchmaker quiz
          </Wouter.Link>
        </div>
      )}
    </BentoGrid.Tile>
  );
}

function resolveOptionLabel<Slug extends string>(
  field: Option.Option<Slug>,
  options: ReadonlyArray<QuizOption<Slug>>,
): string {
  return Option.match(field, {
    onNone: () => "—",
    onSome: (slug) => findOptionTitle(options, slug),
  });
}

function buildPersonaSummaryCells(
  criteria: MatchCriteria,
  currency: CurrencyT,
): ReadonlyArray<{ readonly label: string; readonly value: string }> {
  const householdValue = Option.match(criteria.household, {
    onNone: () => "—",
    onSome: (slug) =>
      slug === "single" ? "Solo" : slug === "couple" ? "Couple" : "Family",
  });

  const budgetValue = Option.match(criteria.budget, {
    onNone: () => "—",
    onSome(slug) {
      const matched = [...SINGLE_BUDGET_OPTIONS, ...COUPLE_BUDGET_OPTIONS].find(
        (item) => item.slug === slug,
      );
      return matched === undefined
        ? slug
        : `Up to ${formatCurrency(matched.maxUsdMonthly, currency, "Exact")}`;
    },
  });

  return [
    { label: "Household", value: householdValue },
    { label: "Budget", value: budgetValue },
    {
      label: "Climate",
      value: resolveOptionLabel(criteria.climate, OPTIONS_CLIMATE),
    },
    {
      label: "English",
      value: resolveOptionLabel(criteria.english, OPTIONS_ENGLISH),
    },
    { label: "Tax", value: resolveOptionLabel(criteria.tax, OPTIONS_TAX) },
    {
      label: "Timeline",
      value: resolveOptionLabel(criteria.timeline, OPTIONS_TIMELINE),
    },
  ];
}

function PersonaCriteriaSummary({
  criteria,
  currency,
}: {
  readonly criteria: MatchCriteria;
  readonly currency: CurrencyT;
}) {
  const cells = buildPersonaSummaryCells(criteria, currency);
  const regions = Option.getOrElse(criteria.continents, () => [])
    .map((slug) => findOptionTitle(OPTIONS_CONTINENTS, slug))
    .slice(0, 3);
  const priorities = Option.getOrElse(criteria.priorities, () => [])
    .map((slug) => findOptionTitle(OPTIONS_PRIORITIES, slug))
    .slice(0, 3);

  return (
    <div className="mt-4 flex flex-1 flex-col gap-3.5">
      <MetricGrid.Root className="grid-cols-2">
        {cells.map((cell, index) => (
          <MetricGrid.Cell
            key={cell.label}
            className={`${index % 2 === 0 ? "border-r" : ""} ${index < 4 ? "border-b" : ""}`}
          >
            <MetricGrid.Label>{cell.label}</MetricGrid.Label>
            <MetricGrid.Value className="truncate font-sans text-xs">
              {cell.value}
            </MetricGrid.Value>
          </MetricGrid.Cell>
        ))}
      </MetricGrid.Root>

      {(regions.length > 0 || priorities.length > 0) && (
        <div className="flex flex-wrap gap-1.5">
          {regions.map((region) => (
            <Badge key={region} variant="tag">
              {region}
            </Badge>
          ))}
          {priorities.map((priority) => (
            <Badge key={priority} variant="tagPrimary">
              {priority}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}

export function PersonaBentoTile({
  criteria,
  hasCriteria,
}: {
  readonly criteria: MatchCriteria;
  readonly hasCriteria: boolean;
}) {
  const [currency] = useCurrency();

  return (
    <BentoGrid.Tile>
      <BentoGrid.TileHeader>
        <div>
          <Eyebrow>Persona</Eyebrow>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Matchmaker Profile
          </h2>
        </div>
        <Wouter.Link
          href={paths.matchmaker.quiz.getHref()}
          className="inline-flex items-center gap-1 font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          <Lucide.RotateCcw className="size-3" />
          {hasCriteria ? "Edit" : "Start"}
        </Wouter.Link>
      </BentoGrid.TileHeader>

      {hasCriteria ? (
        <PersonaCriteriaSummary criteria={criteria} currency={currency} />
      ) : (
        <div className="mt-5 flex flex-1 flex-col justify-between gap-3 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Your retirement persona captures household size, target monthly
            budget, climate, tax sensitivity, and timeline to personalize
            Explore and Matchmaker.
          </p>
          <Wouter.Link
            href={paths.matchmaker.quiz.getHref()}
            className="font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4"
          >
            Build your persona →
          </Wouter.Link>
        </div>
      )}
    </BentoGrid.Tile>
  );
}
