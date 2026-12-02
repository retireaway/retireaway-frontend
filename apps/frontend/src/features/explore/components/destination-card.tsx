import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { SaveIconButton } from "#/components/layouts/save-button";
import { Badge } from "#/components/ui/badge";
import { Button, buttonVariants } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { EmptyState } from "#/components/ui/empty-state";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { paths } from "#/config/paths";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT, RatingKey } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";

const RATING_STRIP_CELLS: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "healthcareQuality", label: "Health" },
  { key: "personalSafety", label: "Safety" },
  { key: "visaEase", label: "Visa" },
  { key: "infrastructure", label: "Infra" },
  { key: "politicalStability", label: "Stability" },
  { key: "taxEnvironment", label: "Tax" },
];

function DestinationCardBadges({
  matchScore,
  hasSavedBadge,
}: {
  readonly matchScore: number | undefined;
  readonly hasSavedBadge: boolean;
}) {
  if (matchScore === undefined && !hasSavedBadge) {
    return undefined;
  }

  return (
    <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
      {matchScore !== undefined && (
        <Badge variant="pillPrimary">
          <Lucide.Sparkles className="size-2.5" />
          {matchScore}% match
        </Badge>
      )}
      {hasSavedBadge && (
        <Badge variant="pillAccent">
          <Lucide.Bookmark className="size-2.5 fill-current" />
          Saved
        </Badge>
      )}
    </div>
  );
}

function DestinationCardMedia({
  country,
  destinationHref,
  matchScore,
  hasSavedBadge,
  isSelectedForCompare,
  onToggleCompare,
}: {
  readonly country: CountryT;
  readonly destinationHref: string;
  readonly matchScore: number | undefined;
  readonly hasSavedBadge: boolean;
  readonly isSelectedForCompare: boolean;
  readonly onToggleCompare: () => void;
}) {
  return (
    <Card.Media aspect="wide">
      <Wouter.Link href={destinationHref} className="block size-full">
        <img
          loading="lazy"
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          alt={country.name}
          className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
        />
      </Wouter.Link>

      <DestinationCardBadges
        matchScore={matchScore}
        hasSavedBadge={hasSavedBadge}
      />

      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleCompare}
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 font-roboto-mono text-[10px] font-medium transition-colors ${
            isSelectedForCompare
              ? "border-brand-primary bg-brand-primary text-white"
              : "border-brand-base/30 bg-brand-surface-light/95 text-brand-text hover:border-brand-primary hover:text-brand-primary"
          }`}
        >
          <Lucide.GitCompareArrows className="size-3" />
          <span>{isSelectedForCompare ? "Comparing" : "Compare"}</span>
        </button>

        <SaveIconButton
          itemId={country.id}
          kind="Country"
          className="rounded-full"
        />
      </div>
    </Card.Media>
  );
}

function DestinationCardCostLink({
  slug,
  singleCost,
  coupleCost,
}: {
  readonly slug: string;
  readonly singleCost: string;
  readonly coupleCost: string;
}) {
  return (
    <Wouter.Link
      href={paths.calculator.form.getHref(slug)}
      className="group mt-4 block border border-dashed border-brand-base/30 bg-brand-surface/40 transition-colors hover:border-brand-primary/50 hover:bg-brand-surface"
    >
      <div className="grid grid-cols-2 divide-x divide-dashed divide-brand-base/25">
        <div className="px-3 py-2">
          <span className="block font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Single / mo
          </span>
          <span className="mt-0.5 block font-roboto-mono text-sm font-medium text-brand-text">
            {singleCost}
          </span>
        </div>
        <div className="px-3 py-2">
          <span className="block font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Couple / mo
          </span>
          <span className="mt-0.5 block font-roboto-mono text-sm font-medium text-brand-text">
            {coupleCost}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-dashed border-brand-base/25 px-3 py-1.5 font-roboto-mono text-[10px] text-brand-text-muted group-hover:text-brand-primary">
        <span className="inline-flex items-center gap-1.5">
          <Lucide.Calculator className="size-3" />
          Estimate retirement costs
        </span>
        <Lucide.ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Wouter.Link>
  );
}

function DestinationCardRatingsGrid({
  ratings,
}: {
  readonly ratings: CountryT["ratings"];
}) {
  return (
    <MetricGrid.Root className="mt-3 grid-cols-3">
      {RATING_STRIP_CELLS.map((cell, index) => (
        <MetricGrid.Cell
          key={cell.key}
          className={`flex items-center justify-between px-2.5 py-1.5 ${index % 3 === 2 ? "" : "border-r"} ${index < 3 ? "border-b" : ""}`}
        >
          <MetricGrid.Label>{cell.label}</MetricGrid.Label>
          <MetricGrid.Value className="mt-0 text-[11px]">
            {ratings[cell.key]?.grade ?? "—"}
          </MetricGrid.Value>
        </MetricGrid.Cell>
      ))}
    </MetricGrid.Root>
  );
}

function DestinationCardBody({
  country,
  destinationHref,
  startPlanHref,
  singleCost,
  coupleCost,
}: {
  readonly country: CountryT;
  readonly destinationHref: string;
  readonly startPlanHref: string;
  readonly singleCost: string;
  readonly coupleCost: string;
}) {
  return (
    <Card.Body>
      <div className="flex min-w-0 items-center gap-2.5">
        <Flag code={country.code} label={country.name} size="md" />
        <div className="min-w-0">
          <Wouter.Link
            href={destinationHref}
            className="block truncate text-base font-semibold tracking-tight text-brand-text transition-colors hover:text-brand-primary"
          >
            {country.name}
          </Wouter.Link>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-roboto-mono text-[10px] text-brand-text-light">
            <span>{country.region}</span>
            <span aria-hidden="true">·</span>
            <span>{country.climate}</span>
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-brand-text-muted">
        {country.description}
      </p>

      <DestinationCardCostLink
        slug={country.slug}
        singleCost={singleCost}
        coupleCost={coupleCost}
      />

      <DestinationCardRatingsGrid ratings={country.ratings} />

      <Card.Footer>
        <Wouter.Link
          href={destinationHref}
          className="inline-flex items-center gap-1 font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
        >
          View guide
        </Wouter.Link>

        <Wouter.Link
          href={startPlanHref}
          className={buttonVariants({ variant: "primary", size: "sm" })}
        >
          <Lucide.Plus className="size-3.5" />
          Start plan
        </Wouter.Link>
      </Card.Footer>
    </Card.Body>
  );
}

export function DestinationCard({
  country,
  matchScore,
  hasSavedBadge = false,
}: {
  readonly country: CountryT;
  readonly matchScore?: number | undefined;
  readonly hasSavedBadge?: boolean | undefined;
}) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const session = useSession();

  const isSelectedForCompare = compare.isCountrySelected(country.id);
  const destinationHref = paths.explore.destination.getHref(country.slug);
  const planTarget = paths.plans.getHref({ createSlug: country.slug });
  const startPlanHref =
    session.tag === "Authenticated"
      ? planTarget
      : paths.auth.login.getHref(planTarget);

  return (
    <Card.Root
      variant={isSelectedForCompare ? "selected" : "default"}
      className="h-full"
    >
      <DestinationCardMedia
        country={country}
        destinationHref={destinationHref}
        matchScore={matchScore}
        hasSavedBadge={hasSavedBadge}
        isSelectedForCompare={isSelectedForCompare}
        onToggleCompare={() => {
          compare.toggleCountry(country);
        }}
      />

      <DestinationCardBody
        country={country}
        destinationHref={destinationHref}
        startPlanHref={startPlanHref}
        singleCost={formatFromUsd(country.expenditure.single, currency, "Exact")}
        coupleCost={formatFromUsd(country.expenditure.couple, currency, "Exact")}
      />
    </Card.Root>
  );
}

export function DestinationList({
  countries,
  matchScores,
  savedIds,
  onResetAll,
}: {
  readonly countries: readonly CountryT[];
  readonly matchScores?: ReadonlyMap<string, number> | undefined;
  readonly savedIds?: ReadonlySet<string> | undefined;
  readonly onResetAll: () => void;
}) {
  if (countries.length === 0) {
    return (
      <EmptyState.Root>
        <EmptyState.Title>No matching destinations</EmptyState.Title>
        <EmptyState.Description>
          Adjust your search query or clear one or more filters to see more
          countries.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Button variant="primary" onClick={onResetAll}>
            <Lucide.RotateCcw className="size-3.5" />
            Clear filters & search
          </Button>
        </EmptyState.Actions>
      </EmptyState.Root>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {countries.map((country) => (
        <li key={country.id}>
          <DestinationCard
            country={country}
            matchScore={matchScores?.get(country.id)}
            hasSavedBadge={savedIds?.has(country.id) ?? false}
          />
        </li>
      ))}
    </ul>
  );
}
