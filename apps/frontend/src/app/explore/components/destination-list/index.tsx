import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useCompare } from "#/contexts/compare";
import { useCurrency } from "#/contexts/currency";
import { useSession } from "#/contexts/session";
import { useToggleSave } from "#/hooks";
import type { CountryT } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";

const RATING_CELLS: ReadonlyArray<{
  readonly key: keyof CountryT["ratings"];
  readonly label: string;
}> = [
  { key: "healthcareQuality", label: "Health" },
  { key: "personalSafety", label: "Safety" },
  { key: "visaEase", label: "Visa" },
  { key: "infrastructure", label: "Infra" },
  { key: "politicalStability", label: "Stability" },
  { key: "taxEnvironment", label: "Tax" },
];

type DestinationListProps = {
  readonly countries: readonly CountryT[];
  readonly matchScores?: ReadonlyMap<string, number> | undefined;
  readonly savedIds?: ReadonlySet<string> | undefined;
  readonly onResetAll: () => void;
};

export function DestinationList({
  countries,
  matchScores,
  savedIds,
  onResetAll,
}: DestinationListProps) {
  if (countries.length === 0) {
    return (
      <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center">
        <p className="text-sm font-medium text-brand-text">
          No matching destinations
        </p>
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
          Adjust your search query or clear one or more filters to see more
          countries.
        </p>
        <button
          type="button"
          onClick={onResetAll}
          className="mt-5 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          <Lucide.RotateCcw className="size-3.5" />
          Clear filters & search
        </button>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {countries.map((country) => (
        <li key={country.id}>
          <DestinationCard
            country={country}
            matchScore={matchScores?.get(country.id)}
            isSavedBadge={savedIds?.has(country.id) ?? false}
          />
        </li>
      ))}
    </ul>
  );
}

type DestinationCardProps = {
  readonly country: CountryT;
  readonly matchScore?: number | undefined;
  readonly isSavedBadge?: boolean;
};

export function DestinationCard({
  country,
  matchScore,
  isSavedBadge = false,
}: DestinationCardProps) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const session = useSession();

  const isSelected = compare.isCountrySelected(country.id);
  const destinationHref = `/explore/destinations/${country.slug}`;
  const startPlanHref =
    session.tag === "Authenticated"
      ? `/plans?create=${country.slug}`
      : `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`;

  return (
    <article
      className={`flex h-full flex-col border bg-brand-surface-light transition-colors ${
        isSelected
          ? "border-brand-primary ring-1 ring-brand-primary/30"
          : "border-brand-base/20"
      }`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
        <Wouter.Link href={destinationHref} className="block size-full">
          <img
            loading="lazy"
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            alt={country.name}
            className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
          />
        </Wouter.Link>

        {/* Top-left rank / saved indicators */}
        {(matchScore !== undefined || isSavedBadge) && (
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
            {matchScore !== undefined && (
              <span className="inline-flex h-7 items-center gap-1 rounded-full border border-brand-primary bg-brand-primary/95 px-2.5 font-roboto-mono text-[10px] font-medium text-white">
                <Lucide.Sparkles className="size-2.5" />
                {matchScore}% match
              </span>
            )}
            {isSavedBadge && (
              <span className="inline-flex h-7 items-center gap-1 rounded-full border border-brand-accent bg-brand-accent/95 px-2.5 font-roboto-mono text-[10px] font-medium text-white">
                <Lucide.Bookmark className="size-2.5 fill-current" />
                Saved
              </span>
            )}
          </div>
        )}

        {/* Top-right actions */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <CompareToggleButton country={country} isSelected={isSelected} />
          <SaveCountryButton id={country.id} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`Flag of ${country.name}`}
              loading="lazy"
              className="size-6 shrink-0 rounded-full border border-brand-base/25 bg-brand-surface object-cover"
            />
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
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-brand-text-muted">
          {country.description}
        </p>

        {/* Monthly cost block (dashed data grid) */}
        <Wouter.Link
          href={`/calculator/${country.slug}`}
          className="group mt-4 block border border-dashed border-brand-base/30 bg-brand-surface/40 transition-colors hover:border-brand-primary/50 hover:bg-brand-surface"
        >
          <div className="grid grid-cols-2 divide-x divide-dashed divide-brand-base/25">
            <div className="px-3 py-2">
              <span className="block font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Single / mo
              </span>
              <span className="mt-0.5 block font-roboto-mono text-sm font-medium text-brand-text">
                {formatFromUsd(country.expenditure.single, currency, "Exact")}
              </span>
            </div>

            <div className="px-3 py-2">
              <span className="block font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Couple / mo
              </span>
              <span className="mt-0.5 block font-roboto-mono text-sm font-medium text-brand-text">
                {formatFromUsd(country.expenditure.couple, currency, "Exact")}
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

        {/* Ratings strip (dashed data grid) */}
        <dl className="mt-3 grid grid-cols-3 border border-dashed border-brand-base/30">
          {RATING_CELLS.map((cell, index) => {
            const rating = country.ratings[cell.key];
            const borderRight = index % 3 === 2 ? "" : "border-r";
            const borderBottom = index < 3 ? "border-b" : "";
            return (
              <div
                key={cell.key}
                className={`flex items-center justify-between border-dashed border-brand-base/25 px-2.5 py-1.5 ${borderRight} ${borderBottom}`}
              >
                <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                  {cell.label}
                </dt>
                <dd className="font-roboto-mono text-[11px] font-medium text-brand-text">
                  {rating?.grade ?? "—"}
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Footer actions */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3.5">
            <Wouter.Link
              href={destinationHref}
              className="inline-flex items-center gap-1 font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
            >
              View guide
            </Wouter.Link>

            <Wouter.Link
              href={startPlanHref}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-3.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <Lucide.Plus className="size-3.5" />
              Start plan
            </Wouter.Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function CompareToggleButton({
  country,
  isSelected,
}: {
  readonly country: CountryT;
  readonly isSelected: boolean;
}) {
  const compare = useCompare();

  return (
    <button
      type="button"
      onClick={() => {
        compare.toggleCountry(country);
      }}
      className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 font-roboto-mono text-[10px] font-medium transition-colors ${
        isSelected
          ? "border-brand-primary bg-brand-primary text-white"
          : "border-brand-base/30 bg-brand-surface-light/95 text-brand-text hover:border-brand-primary hover:text-brand-primary"
      }`}
    >
      <Lucide.GitCompareArrows className="size-3" />
      <span>{isSelected ? "Comparing" : "Compare"}</span>
    </button>
  );
}

function SaveCountryButton({ id }: { readonly id: string }) {
  const [isSaved, isLoading, toggle] = useToggleSave(id, "Country");

  if (isLoading) {
    return (
      <button
        disabled
        type="button"
        aria-label="Updating bookmark"
        className="flex size-8 items-center justify-center rounded-full border border-brand-base/30 bg-brand-surface-light/95"
      >
        <Lucide.LoaderCircle className="size-3.5 animate-spin stroke-brand-text-muted" />
      </button>
    );
  }

  if (isSaved === undefined) {
    return undefined;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isSaved ? "Remove saved destination" : "Save destination"}
      className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors ${
        isSaved
          ? "border-brand-accent bg-brand-accent text-white"
          : "border-brand-base/30 bg-brand-surface-light/95 text-brand-text hover:border-brand-accent hover:text-brand-accent"
      }`}
    >
      <Lucide.Bookmark
        className={`size-3.5 ${isSaved ? "fill-current" : ""}`}
      />
    </button>
  );
}
