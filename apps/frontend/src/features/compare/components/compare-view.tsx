import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import {
  CompareCitiesSection,
  CompareLifestyleSection,
  CompareProsConsSection,
} from "./compare-lifestyle-and-cities";
import {
  CompareRatingsSection,
  CompareVisasTaxSection,
} from "./compare-ratings-and-visas";
import {
  CompareCostsSection,
  CompareVerdictSection,
} from "./compare-verdict-and-costs";
import {
  ActiveMatchupCard,
  EmptyCompareSlotCard,
} from "./country-slot-picker";
import { AppFrame } from "#/components/layouts/app-frame";
import { Button, buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { Eyebrow } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import {
  findCountryById,
  findCountryBySlug,
  getAllCountries,
} from "#/data/catalog";
import { useCompare } from "#/lib/contexts/compare-context";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { SavedMetadata } from "#/types/profile";
import { scoreCountryByCriteria } from "#/utils/matcher";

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

type CuratedPair = {
  readonly label: string;
  readonly first: CountryT;
  readonly second: CountryT;
};

function buildSuggestedCountries(
  savedEntries: Readonly<Record<string, SavedMetadata>> | undefined,
  criteria: MatchCriteria,
  hasCriteria: boolean,
): readonly CountryT[] {
  const picked: CountryT[] = [];
  const seenIds = new Set<string>();

  const appendUnique = (candidate: Option.Option<CountryT>): void => {
    Option.match(candidate, {
      onNone() {
        // Ignore unknown reference
      },
      onSome(country) {
        if (seenIds.has(country.id)) {
          return;
        }

        seenIds.add(country.id);
        picked.push(country);
      },
    });
  };

  if (savedEntries !== undefined) {
    for (const [id, entry] of Object.entries(savedEntries)) {
      if (entry.kind === "Country") {
        appendUnique(findCountryById(id));
      }
    }
  }

  if (hasCriteria) {
    const topRanked = getAllCountries()
      .map((country) => ({
        country,
        score: scoreCountryByCriteria(country, criteria).score,
      }))
      .toSorted((first, second) => second.score - first.score)
      .slice(0, 6);

    for (const item of topRanked) {
      appendUnique(Option.some(item.country));
    }
  }

  for (const slug of DEFAULT_SUGGESTION_SLUGS) {
    appendUnique(findCountryBySlug(slug));
  }

  return picked;
}

function buildCuratedPairs(
  suggestedCountries: readonly CountryT[],
  isPersonalized: boolean,
): readonly CuratedPair[] {
  const pairs: CuratedPair[] = [];
  const [firstSuggested, secondSuggested] = suggestedCountries;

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

  for (const [slugFirst, slugSecond] of CURATED_PAIR_SLUGS) {
    const first = Option.getOrUndefined(findCountryBySlug(slugFirst));
    const second = Option.getOrUndefined(findCountryBySlug(slugSecond));
    if (first === undefined || second === undefined) {
      continue;
    }

    const isDuplicate = pairs.some(
      (pair) =>
        (pair.first.id === first.id && pair.second.id === second.id) ||
        (pair.first.id === second.id && pair.second.id === first.id),
    );
    if (!isDuplicate) {
      pairs.push({ label: first.region, first, second });
    }
  }

  return pairs.slice(0, 4);
}

function PopularMatchupsSection({
  pairs,
  onPickPair,
}: {
  readonly pairs: readonly CuratedPair[];
  readonly onPickPair: (first: CountryT, second: CountryT) => void;
}) {
  return (
    <section className="mt-10 border-t border-brand-base/15 pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Quick Start</Eyebrow>
          <h2 className="mt-1 text-base font-medium tracking-tight text-brand-text">
            Popular Head-to-Head Matchups
          </h2>
        </div>

        <Wouter.Link
          href={paths.explore.destinations.getHref()}
          className={buttonVariants({
            variant: "inlinePrimary",
            size: "inline",
            className: "gap-1",
          })}
        >
          Browse all destinations
          <Lucide.ArrowRight className="size-3.5" />
        </Wouter.Link>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {pairs.map((pair) => (
          <li key={`${pair.first.id}-${pair.second.id}`}>
            <button
              type="button"
              onClick={() => {
                onPickPair(pair.first, pair.second);
              }}
              className="group flex w-full cursor-pointer flex-col border border-brand-base/20 bg-brand-surface-light p-4 text-left transition-colors hover:border-brand-primary/60 hover:bg-brand-surface/50"
            >
              <Eyebrow>{pair.label}</Eyebrow>
              <div className="mt-2.5 flex items-center gap-2 text-sm font-medium text-brand-text">
                <Flag code={pair.first.code} label={pair.first.name} size="xs" />
                <span className="truncate">{pair.first.name}</span>
                <span className="font-roboto-mono text-[10px] text-brand-text-lighter">
                  vs
                </span>
                <Flag
                  code={pair.second.code}
                  label={pair.second.name}
                  size="xs"
                />
                <span className="truncate">{pair.second.name}</span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EditorialComparisonBody({
  left,
  right,
  leftMatchScore,
  rightMatchScore,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
  readonly leftMatchScore?: number | undefined;
  readonly rightMatchScore?: number | undefined;
}) {
  return (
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
        <CompareVerdictSection
          left={left}
          right={right}
          leftMatchScore={leftMatchScore}
          rightMatchScore={rightMatchScore}
        />
        <CompareCostsSection left={left} right={right} />
        <CompareRatingsSection left={left} right={right} />
        <CompareVisasTaxSection left={left} right={right} />
        <CompareLifestyleSection left={left} right={right} />
        <CompareProsConsSection left={left} right={right} />
        <CompareCitiesSection left={left} right={right} />
      </div>
    </>
  );
}

function MatchupStageSlots({
  left,
  right,
  leftMatchScore,
  rightMatchScore,
  suggestedCountries,
  onSelectSlot,
  onRemoveCountry,
}: {
  readonly left: CountryT | undefined;
  readonly right: CountryT | undefined;
  readonly leftMatchScore?: number | undefined;
  readonly rightMatchScore?: number | undefined;
  readonly suggestedCountries: readonly CountryT[];
  readonly onSelectSlot: (slot: 0 | 1, country: CountryT) => void;
  readonly onRemoveCountry: (country: CountryT) => void;
}) {
  return (
    <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
      {left === undefined ? (
        <EmptyCompareSlotCard
          slotLabel="Destination A"
          excludedId={right?.id}
          suggestedCountries={suggestedCountries}
          onSelect={(country) => {
            onSelectSlot(0, country);
          }}
        />
      ) : (
        <ActiveMatchupCard
          slotLabel="Destination A"
          dotClass="bg-brand-primary"
          country={left}
          otherId={right?.id}
          matchScore={leftMatchScore}
          onChange={(country) => {
            onSelectSlot(0, country);
          }}
          onRemove={() => {
            onRemoveCountry(left);
          }}
        />
      )}

      {right === undefined ? (
        <EmptyCompareSlotCard
          slotLabel="Destination B"
          excludedId={left?.id}
          suggestedCountries={suggestedCountries}
          onSelect={(country) => {
            onSelectSlot(1, country);
          }}
        />
      ) : (
        <ActiveMatchupCard
          slotLabel="Destination B"
          dotClass="bg-brand-accent"
          country={right}
          otherId={left?.id}
          matchScore={rightMatchScore}
          onChange={(country) => {
            onSelectSlot(1, country);
          }}
          onRemove={() => {
            onRemoveCountry(right);
          }}
        />
      )}
    </section>
  );
}

function ComparePageHeader({
  left,
  right,
  onSwap,
  onClear,
}: {
  readonly left: CountryT | undefined;
  readonly right: CountryT | undefined;
  readonly onSwap: () => void;
  readonly onClear: () => void;
}) {
  const areBothSelected = left !== undefined && right !== undefined;

  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Eyebrow>
          Head-to-Head Editorial Comparison
        </PageHeader.Eyebrow>
        <PageHeader.Title>
          {areBothSelected
            ? `${left.name} vs ${right.name}`
            : "Compare Destinations"}
        </PageHeader.Title>
        <PageHeader.Description className="text-xs sm:text-sm">
          Compare two retirement destinations topic by topic across living
          costs, healthcare, visas, taxes, climate, and everyday trade-offs.
        </PageHeader.Description>
      </PageHeader.Heading>

      {(left !== undefined || right !== undefined) && (
        <PageHeader.Actions>
          {areBothSelected && (
            <Button
              variant="outlineSquare"
              size="md"
              onClick={onSwap}
              className="px-3"
            >
              <Lucide.ArrowLeftRight className="size-3.5" />
              Swap
            </Button>
          )}
          <Button
            variant="outlineDanger"
            size="md"
            onClick={onClear}
            className="px-3"
          >
            <Lucide.X className="size-3.5" />
            Clear
          </Button>
        </PageHeader.Actions>
      )}
    </PageHeader.Root>
  );
}

export function CompareView() {
  const compare = useCompare();
  const [criteria] = useMatcher();
  const session = useSession();

  const [left, right] = compare.selectedCountries;
  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((entry) => Option.isSome(entry));

  const savedEntries =
    session.tag === "Authenticated" ? session.profile?.saved : undefined;
  const suggestedCountries = React.useMemo(
    () => buildSuggestedCountries(savedEntries, criteria, hasCriteria),
    [savedEntries, criteria, hasCriteria],
  );
  const curatedPairs = React.useMemo(
    () =>
      buildCuratedPairs(
        suggestedCountries,
        hasCriteria || savedEntries !== undefined,
      ),
    [suggestedCountries, hasCriteria, savedEntries],
  );

  const leftMatchScore =
    hasCriteria && left !== undefined
      ? scoreCountryByCriteria(left, criteria).score
      : undefined;
  const rightMatchScore =
    hasCriteria && right !== undefined
      ? scoreCountryByCriteria(right, criteria).score
      : undefined;

  return (
    <AppFrame
      activeSection="Compare"
      crumbs={[{ label: "Compare" }]}
      isWide={true}
    >
      <ComparePageHeader
        left={left}
        right={right}
        onSwap={compare.swapCountries}
        onClear={compare.clearCountries}
      />

      <MatchupStageSlots
        left={left}
        right={right}
        leftMatchScore={leftMatchScore}
        rightMatchScore={rightMatchScore}
        suggestedCountries={suggestedCountries}
        onSelectSlot={compare.setCountryAtSlot}
        onRemoveCountry={compare.toggleCountry}
      />

      {left !== undefined && right !== undefined ? (
        <EditorialComparisonBody
          left={left}
          right={right}
          leftMatchScore={leftMatchScore}
          rightMatchScore={rightMatchScore}
        />
      ) : (
        <PopularMatchupsSection
          pairs={curatedPairs}
          onPickPair={(first, second) => {
            compare.setCountryAtSlot(0, first);
            compare.setCountryAtSlot(1, second);
          }}
        />
      )}
    </AppFrame>
  );
}
