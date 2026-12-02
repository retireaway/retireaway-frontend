import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { Button, buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { MutedText } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { MatchScore, MatchScoreDetail } from "#/types/match-score";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

function MatchNotesColumn({
  heading,
  isPositive,
  notes,
}: {
  readonly heading: string;
  readonly isPositive: boolean;
  readonly notes: readonly MatchScoreDetail[];
}) {
  if (notes.length === 0) {
    return undefined;
  }

  return (
    <div>
      <span
        className={`font-roboto-mono text-[10px] font-medium tracking-wider uppercase ${
          isPositive ? "text-brand-primary" : "text-brand-accent"
        }`}
      >
        {heading} ({notes.length})
      </span>
      <ul className="mt-2 flex flex-col gap-1.5">
        {notes.map((item) => (
          <li
            key={item.title}
            className="flex items-start gap-2 text-xs text-brand-text-muted"
          >
            {isPositive ? (
              <Lucide.Check className="mt-0.5 size-3.5 shrink-0 stroke-brand-primary" />
            ) : (
              <Lucide.Minus className="mt-0.5 size-3.5 shrink-0 stroke-brand-accent" />
            )}
            <span>{item.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SpotlightCostsGrid({
  country,
  currency,
}: {
  readonly country: CountryT;
  readonly currency: CurrencyT;
}) {
  const est30yrUsd = calculate30yr(country).couple.inflated;

  return (
    <MetricGrid.Root className="mt-5 grid-cols-3">
      <MetricGrid.Cell className="border-r">
        <MetricGrid.Label>Single / mo</MetricGrid.Label>
        <MetricGrid.Value>
          {formatFromUsd(country.expenditure.single, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-r">
        <MetricGrid.Label>Couple / mo</MetricGrid.Label>
        <MetricGrid.Value>
          {formatFromUsd(country.expenditure.couple, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell>
        <MetricGrid.Label>30-yr Couple</MetricGrid.Label>
        <MetricGrid.Value>
          {formatFromUsd(est30yrUsd, currency, "Compact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

function SpotlightFooterActions({
  country,
  isLocked,
}: {
  readonly country: CountryT;
  readonly isLocked: boolean;
}) {
  const planTargetHref = paths.plans.getHref({ createSlug: country.slug });
  const startPlanHref = isLocked
    ? paths.auth.login.getHref(planTargetHref)
    : planTargetHref;

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-base/15 pt-4">
      <div className="flex items-center gap-4 font-roboto-mono text-xs">
        <Wouter.Link
          href={paths.explore.destination.getHref(country.slug)}
          className={buttonVariants({ variant: "inlineMuted", size: "inline" })}
        >
          View country guide
        </Wouter.Link>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Wouter.Link
          href={paths.calculator.form.getHref(country.slug)}
          className={buttonVariants({ variant: "inlineMuted", size: "inline" })}
        >
          Cost calculator
        </Wouter.Link>
      </div>

      <Wouter.Link
        href={startPlanHref}
        className={buttonVariants({
          variant: "primary",
          size: "md",
          className: "px-5",
        })}
      >
        {isLocked ? (
          <Lucide.Lock className="size-3.5" />
        ) : (
          <Lucide.Plus className="size-3.5" />
        )}
        Start {country.name} Plan
      </Wouter.Link>
    </div>
  );
}

function SpotlightHeroMedia({
  country,
  score,
}: {
  readonly country: CountryT;
  readonly score: number;
}) {
  return (
    <div className="relative min-h-60 overflow-hidden border-b border-brand-base/15 bg-brand-surface lg:border-r lg:border-b-0">
      <img
        src={`/images/countries/${country.slug}/${country.slug}.webp`}
        alt={country.name}
        className="size-full object-cover object-center"
      />
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <Badge variant="pillPrimary" className="px-3 py-1">
          #1 Top Match
        </Badge>
        <Badge
          variant="pillSurface"
          className="bg-brand-surface-light/95 px-2.5 py-1 text-brand-primary"
        >
          {score}% Match
        </Badge>
      </div>
    </div>
  );
}

function SpotlightHeaderBar({
  country,
  isComparing,
  onToggleCompare,
}: {
  readonly country: CountryT;
  readonly isComparing: boolean;
  readonly onToggleCompare: () => void;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        <Flag code={country.code} label={country.name} size="lg" />
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-brand-text sm:text-2xl">
            {country.name}
          </h2>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-roboto-mono text-[11px] text-brand-text-light">
            <span>{country.region}</span>
            <span aria-hidden="true">·</span>
            <span>{country.climate}</span>
            <span aria-hidden="true">·</span>
            <span>{country.englishUsage} English</span>
          </div>
        </div>
      </div>

      <Button
        variant={isComparing ? "primary" : "secondary"}
        size="sm"
        onClick={onToggleCompare}
        className="px-3 font-roboto-mono text-[10px]"
      >
        <Lucide.GitCompareArrows className="size-3" />
        {isComparing ? "Comparing" : "Compare"}
      </Button>
    </div>
  );
}

export function TopMatchSpotlight({
  top,
  isLocked,
}: {
  readonly top: MatchScore;
  readonly isLocked: boolean;
}) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const { country, score, pass, fail } = top;

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr]">
        <SpotlightHeroMedia country={country} score={score} />

        <div className="flex flex-col p-5 sm:p-6">
          <SpotlightHeaderBar
            country={country}
            isComparing={compare.isCountrySelected(country.id)}
            onToggleCompare={() => {
              compare.toggleCountry(country);
            }}
          />

          <MutedText className="mt-3.5 text-xs sm:text-sm">
            {country.description}
          </MutedText>

          <SpotlightCostsGrid country={country} currency={currency} />

          {(pass.length > 0 || fail.length > 0) && (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <MatchNotesColumn
                heading="Why it fits"
                isPositive={true}
                notes={pass}
              />
              <MatchNotesColumn
                heading="Trade-offs"
                isPositive={false}
                notes={fail}
              />
            </div>
          )}

          <SpotlightFooterActions country={country} isLocked={isLocked} />
        </div>
      </div>
    </section>
  );
}
