import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { BentoGrid } from "#/components/ui/bento-grid";
import { Button, buttonVariants } from "#/components/ui/button";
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
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CurrencyT } from "#/types/currency";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import { formatCurrency, formatFromUsd } from "#/utils/currency";

function TopMatchNotesList({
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

function TopMatchCardFooter({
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
          href={matchAnalysisHref}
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

function TopMatchCardMedia({
  destinationHref,
  countrySlug,
  countryName,
  rankNumber,
  score,
}: {
  readonly destinationHref: string;
  readonly countrySlug: string;
  readonly countryName: string;
  readonly rankNumber: number;
  readonly score: number;
}) {
  return (
    <Card.Media className="aspect-[2/1]">
      <Wouter.Link href={destinationHref} className="block size-full">
        <img
          loading="lazy"
          src={`/images/countries/${countrySlug}/${countrySlug}.webp`}
          alt={countryName}
          className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
        />
      </Wouter.Link>
      <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5">
        <Badge variant="pillSurface" className="bg-brand-surface-light/95">
          #{rankNumber}
        </Badge>
        <Badge variant="pillPrimary">{score}%</Badge>
      </div>
    </Card.Media>
  );
}

function TopMatchCostGrid({
  singleUsd,
  coupleUsd,
  currency,
}: {
  readonly singleUsd: number;
  readonly coupleUsd: number;
  readonly currency: CurrencyT;
}) {
  return (
    <MetricGrid.Root className="mt-3.5 grid-cols-2">
      <MetricGrid.Cell className="border-r px-2.5 py-1.5">
        <MetricGrid.Label>Single / mo</MetricGrid.Label>
        <MetricGrid.Value className="text-xs">
          {formatFromUsd(singleUsd, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="px-2.5 py-1.5">
        <MetricGrid.Label>Couple / mo</MetricGrid.Label>
        <MetricGrid.Value className="text-xs">
          {formatFromUsd(coupleUsd, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

function TopMatchPreviewCard({
  entry,
  rankNumber,
  currency,
  isComparing,
  onToggleCompare,
}: {
  readonly entry: MatchScore;
  readonly rankNumber: number;
  readonly currency: CurrencyT;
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
        isComparing
          ? "h-full border-brand-primary ring-1 ring-brand-primary/30"
          : "h-full"
      }
    >
      <TopMatchCardMedia
        destinationHref={destinationHref}
        countrySlug={country.slug}
        countryName={country.name}
        rankNumber={rankNumber}
        score={score}
      />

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

        <TopMatchCostGrid
          singleUsd={country.expenditure.single}
          coupleUsd={country.expenditure.couple}
          currency={currency}
        />

        <TopMatchNotesList pass={pass} fail={fail} />

        <TopMatchCardFooter
          matchAnalysisHref={matchAnalysisHref}
          startPlanHref={paths.plans.getHref({ createSlug: country.slug })}
          isComparing={isComparing}
          onToggleCompare={onToggleCompare}
        />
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
  const compare = useCompare();
  const [currency] = useCurrency();
  const totalCountriesCount = getAllCountries().length;

  return (
    <BentoGrid.Tile className="p-5">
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
        <ul className="mt-5 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
          {topMatches
            .slice(0, WORKSPACE_MATCHES_PREVIEW_COUNT_MAX)
            .map((entry, index) => (
              <li key={entry.country.id}>
                <TopMatchPreviewCard
                  entry={entry}
                  rankNumber={index + 1}
                  currency={currency}
                  isComparing={compare.isCountrySelected(entry.country.id)}
                  onToggleCompare={() => {
                    compare.toggleCountry(entry.country);
                  }}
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
    <div className="mt-4 flex flex-1 flex-col gap-5">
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

      <dl className="divide-y divide-dashed divide-brand-base/25 border-y border-dashed border-brand-base/25">
        {cells.map((cell) => (
          <div key={cell.label} className="flex flex-col gap-0.5 py-3">
            <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              {cell.label}
            </dt>
            <dd className="text-xs font-medium text-brand-text">
              {cell.value}
            </dd>
          </div>
        ))}
      </dl>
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
