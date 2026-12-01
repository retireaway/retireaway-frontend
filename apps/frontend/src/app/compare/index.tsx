import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import { CountrySelect, EmptySlotCard } from "./country-picker";
import {
  CitiesAndNextStepsSection,
  CostComparisonSection,
  LifestyleSection,
  ProsConsSection,
  QualityRatingsSection,
  VerdictSection,
  VisasAndTaxSection,
} from "./sections";
import { AppFrame } from "#/components/app-frame";
import { useCompare } from "#/contexts/compare";
import { useCurrency } from "#/contexts/currency";
import { useMatcher } from "#/contexts/matcher";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";
import { scoreCountryByCriteria } from "#/utils/matcher";

const ALL_COUNTRIES = COUNTRIES as readonly CountryT[];

const COUNTRY_BY_SLUG = new Map<string, CountryT>(
  ALL_COUNTRIES.map((country) => [country.slug, country]),
);

const CURATED_PAIR_SLUGS: ReadonlyArray<readonly [string, string]> = [
  ["portugal", "spain"],
  ["thailand", "malaysia"],
  ["greece", "albania"],
  ["panama", "costa-rica"],
];

const DEFAULT_SUGGESTION_SLUGS = [
  "portugal",
  "spain",
  "thailand",
  "greece",
  "panama",
  "malaysia",
  "costa-rica",
  "italy",
] as const;

const JUMP_LINKS = [
  { href: "#verdict", label: "Overview" },
  { href: "#costs", label: "Costs" },
  { href: "#ratings", label: "Ratings" },
  { href: "#visas-tax", label: "Visas & Tax" },
  { href: "#lifestyle", label: "Lifestyle" },
  { href: "#pros-cons", label: "Trade-offs" },
  { href: "#cities", label: "Cities" },
] as const;

function buildCuratedPairs(
  suggestedCountries: readonly CountryT[],
  isPersonalized: boolean,
): ReadonlyArray<{
  readonly label: string;
  readonly first: CountryT;
  readonly second: CountryT;
}> {
  const pairs: Array<{
    readonly label: string;
    readonly first: CountryT;
    readonly second: CountryT;
  }> = [];

  const firstSuggested = suggestedCountries[0];
  const secondSuggested = suggestedCountries[1];
  if (
    isPersonalized &&
    firstSuggested !== undefined &&
    secondSuggested !== undefined
  ) {
    pairs.push({
      label: "Recommended matchup",
      first: firstSuggested,
      second: secondSuggested,
    });
  }

  for (const [slugA, slugB] of CURATED_PAIR_SLUGS) {
    const first = COUNTRY_BY_SLUG.get(slugA);
    const second = COUNTRY_BY_SLUG.get(slugB);
    if (first === undefined || second === undefined) {
      continue;
    }

    const isDuplicate = pairs.some(
      (pair) =>
        (pair.first.id === first.id && pair.second.id === second.id) ||
        (pair.first.id === second.id && pair.second.id === first.id),
    );
    if (!isDuplicate) {
      pairs.push({
        label: first.region,
        first,
        second,
      });
    }
  }

  return pairs.slice(0, 4);
}

function buildSuggestedCountries(
  savedEntries: Readonly<Record<string, { readonly kind: string }>> | undefined,
  criteria: Parameters<typeof scoreCountryByCriteria>[1],
  hasCriteria: boolean,
): readonly CountryT[] {
  const picked: CountryT[] = [];
  const seenIds = new Set<string>();

  const addCountry = (country: CountryT | undefined) => {
    if (country === undefined || seenIds.has(country.id)) {
      return;
    }

    seenIds.add(country.id);
    picked.push(country);
  };

  if (savedEntries !== undefined) {
    for (const [id, entry] of Object.entries(savedEntries)) {
      if (entry.kind === "Country") {
        addCountry(ALL_COUNTRIES.find((country) => country.id === id));
      }
    }
  }

  if (hasCriteria) {
    const topRanked = ALL_COUNTRIES.map((country) => ({
      country,
      score: scoreCountryByCriteria(country, criteria).score,
    }))
      .toSorted((itemA, itemB) => itemB.score - itemA.score)
      .slice(0, 6);

    for (const item of topRanked) {
      addCountry(item.country);
    }
  }

  for (const slug of DEFAULT_SUGGESTION_SLUGS) {
    addCountry(COUNTRY_BY_SLUG.get(slug));
  }

  return picked;
}

export function Compare() {
  const compare = useCompare();
  const [criteria] = useMatcher();
  const session = useSession();

  const left = compare.selectedCountries[0];
  const right = compare.selectedCountries[1];

  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((value) => Option.isSome(value));

  const savedEntries =
    session.tag === "Authenticated" ? session.profile?.saved : undefined;

  const suggestedCountries = React.useMemo(
    () => buildSuggestedCountries(savedEntries, criteria, hasCriteria),
    [savedEntries, criteria, hasCriteria],
  );

  const isPersonalized = hasCriteria || savedEntries !== undefined;

  const curatedPairs = React.useMemo(
    () => buildCuratedPairs(suggestedCountries, isPersonalized),
    [suggestedCountries, isPersonalized],
  );

  const leftMatchScore =
    hasCriteria && left !== undefined
      ? scoreCountryByCriteria(left, criteria).score
      : undefined;
  const rightMatchScore =
    hasCriteria && right !== undefined
      ? scoreCountryByCriteria(right, criteria).score
      : undefined;

  function handlePickPair(first: CountryT, second: CountryT) {
    compare.setCountryAtSlot(0, first);
    compare.setCountryAtSlot(1, second);
  }

  return (
    <AppFrame activeSection="Compare" crumbs={[{ label: "Compare" }]} wide>
      {/* Page Header */}
      <header className="flex flex-col gap-4 border-b border-dashed border-brand-base/30 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Head-to-Head Editorial Comparison
          </span>
          <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            {left !== undefined && right !== undefined
              ? `${left.name} vs ${right.name}`
              : "Compare Destinations"}
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Compare two retirement destinations topic by topic across living
            costs, healthcare, visas, taxes, climate, and everyday trade-offs.
          </p>
        </div>

        {(left !== undefined || right !== undefined) && (
          <div className="flex flex-wrap items-center gap-2">
            {left !== undefined && right !== undefined && (
              <button
                type="button"
                onClick={compare.swapCountries}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                <Lucide.ArrowLeftRight className="size-3.5" />
                Swap
              </button>
            )}

            <button
              type="button"
              onClick={compare.clearCountries}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:border-brand-accent hover:text-brand-accent"
            >
              <Lucide.X className="size-3.5" />
              Clear
            </button>
          </div>
        )}
      </header>

      {/* Two-slot Matchup Stage */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {left === undefined ? (
          <EmptySlotCard
            slotLabel="Destination A"
            excludedId={right?.id}
            suggestedCountries={suggestedCountries}
            onSelect={(country) => {
              compare.setCountryAtSlot(0, country);
            }}
          />
        ) : (
          <MatchupCard
            slotLabel="Destination A"
            dotClass="bg-brand-primary"
            country={left}
            otherId={right?.id}
            matchScore={leftMatchScore}
            onChange={(country) => {
              compare.setCountryAtSlot(0, country);
            }}
            onRemove={() => {
              compare.toggleCountry(left);
            }}
          />
        )}

        {right === undefined ? (
          <EmptySlotCard
            slotLabel="Destination B"
            excludedId={left?.id}
            suggestedCountries={suggestedCountries}
            onSelect={(country) => {
              compare.setCountryAtSlot(1, country);
            }}
          />
        ) : (
          <MatchupCard
            slotLabel="Destination B"
            dotClass="bg-brand-accent"
            country={right}
            otherId={left?.id}
            matchScore={rightMatchScore}
            onChange={(country) => {
              compare.setCountryAtSlot(1, country);
            }}
            onRemove={() => {
              compare.toggleCountry(right);
            }}
          />
        )}
      </section>

      {/* Quick matchups when fewer than 2 countries selected */}
      {(left === undefined || right === undefined) && (
        <section className="mt-10 border-t border-brand-base/15 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Quick Start
              </span>
              <h2 className="mt-1 text-base font-medium tracking-tight text-brand-text">
                Popular Head-to-Head Matchups
              </h2>
            </div>

            <Wouter.Link
              href="/explore/destinations"
              className="inline-flex items-center gap-1 font-roboto-mono text-xs text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
            >
              Browse all destinations
              <Lucide.ArrowRight className="size-3.5" />
            </Wouter.Link>
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {curatedPairs.map((pair) => (
              <li key={`${pair.first.id}-${pair.second.id}`}>
                <button
                  type="button"
                  onClick={() => {
                    handlePickPair(pair.first, pair.second);
                  }}
                  className="group flex w-full cursor-pointer flex-col border border-brand-base/20 bg-brand-surface-light p-4 text-left transition-colors hover:border-brand-primary/60 hover:bg-brand-surface/50"
                >
                  <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                    {pair.label}
                  </span>
                  <div className="mt-2.5 flex items-center gap-2 text-sm font-medium text-brand-text">
                    <img
                      src={`https://flagcdn.com/${pair.first.code}.svg`}
                      alt={pair.first.name}
                      className="size-4 rounded-full border border-brand-base/25 object-cover"
                    />
                    <span className="truncate">{pair.first.name}</span>
                    <span className="font-roboto-mono text-[10px] text-brand-text-lighter">
                      vs
                    </span>
                    <img
                      src={`https://flagcdn.com/${pair.second.code}.svg`}
                      alt={pair.second.name}
                      className="size-4 rounded-full border border-brand-base/25 object-cover"
                    />
                    <span className="truncate">{pair.second.name}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Full Editorial Topic Comparison when both slots filled */}
      {left !== undefined && right !== undefined && (
        <>
          <nav
            aria-label="Comparison topics"
            className="mt-8 flex items-center gap-5 overflow-x-auto border-y border-brand-base/15 py-3"
          >
            {JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 flex flex-col gap-12">
            <VerdictSection
              left={left}
              right={right}
              leftMatchScore={leftMatchScore}
              rightMatchScore={rightMatchScore}
            />
            <CostComparisonSection left={left} right={right} />
            <QualityRatingsSection left={left} right={right} />
            <VisasAndTaxSection left={left} right={right} />
            <LifestyleSection left={left} right={right} />
            <ProsConsSection left={left} right={right} />
            <CitiesAndNextStepsSection left={left} right={right} />
          </div>
        </>
      )}
    </AppFrame>
  );
}

type MatchupCardProps = {
  readonly slotLabel: string;
  readonly dotClass: string;
  readonly country: CountryT;
  readonly otherId?: string | undefined;
  readonly matchScore?: number | undefined;
  readonly onChange: (country: CountryT) => void;
  readonly onRemove: () => void;
};

function MatchupCard({
  slotLabel,
  dotClass,
  country,
  otherId,
  matchScore,
  onChange,
  onRemove,
}: MatchupCardProps) {
  const [currency] = useCurrency();

  return (
    <article className="flex flex-col border border-brand-base/20 bg-brand-surface-light">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
        <Wouter.Link
          href={`/explore/destinations/${country.slug}`}
          className="block size-full"
        >
          <img
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            alt={country.name}
            className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
          />
        </Wouter.Link>

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2.5 font-roboto-mono text-[10px] font-medium text-brand-text">
            <span className={`size-2 rounded-full ${dotClass}`} />
            {slotLabel}
          </span>
          {matchScore !== undefined && (
            <span className="inline-flex h-7 items-center gap-1 rounded-full bg-brand-primary px-2.5 font-roboto-mono text-[10px] font-medium text-white">
              <Lucide.Sparkles className="size-2.5" />
              {matchScore}% match
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${country.name}`}
          className="absolute top-2.5 right-2.5 flex size-8 cursor-pointer items-center justify-center rounded-full border border-brand-base/30 bg-brand-surface-light/95 text-brand-text-muted transition-colors hover:border-brand-accent hover:text-brand-accent"
        >
          <Lucide.X className="size-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`Flag of ${country.name}`}
              className="size-6 shrink-0 rounded-full border border-brand-base/25 object-cover"
            />
            <div className="min-w-0">
              <Wouter.Link
                href={`/explore/destinations/${country.slug}`}
                className="block truncate text-lg font-semibold tracking-tight text-brand-text hover:text-brand-primary"
              >
                {country.name}
              </Wouter.Link>
              <p className="font-roboto-mono text-[10px] text-brand-text-light">
                {country.subregion} · {country.climate}
              </p>
            </div>
          </div>

          <span className="shrink-0 font-roboto-mono text-xs font-medium text-brand-text">
            {formatFromUsd(country.expenditure.couple, currency, "Exact")}/mo
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-brand-text-muted">
          {country.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="border-t border-brand-base/15 pt-3.5">
            <CountrySelect
              label="Change destination"
              value={country}
              excludedId={otherId}
              onSelect={onChange}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
