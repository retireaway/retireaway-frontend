import { Slider } from "@base-ui/react/slider";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Button } from "#/components/ui/button";
import { getAllCountries } from "#/data/catalog";
import { useCountryFilters } from "#/features/explore/hooks/use-country-filters";
import { useCurrency } from "#/lib/contexts/currency-context";
import {
  getUniqueClimates,
  getUniqueRatingLabels,
  getUniqueRegions,
  getUniqueTags,
} from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

type ActiveChip = {
  readonly id: string;
  readonly label: string;
  readonly onRemove: () => void;
};

export function DestinationSearchBar() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [parameters, setParameters] = Wouter.useSearchParams();
  const value = parameters.get("search") ?? "";

  function updateSearch(nextValue: string): void {
    const clone = new URLSearchParams(parameters);
    if (nextValue.trim().length === 0) {
      clone.delete("search");
    } else {
      clone.set("search", nextValue);
    }

    setParameters(clone, { replace: true });
  }

  return (
    <form
      onSubmit={(event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        inputRef.current?.blur();
      }}
      onReset={(event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        updateSearch("");
        inputRef.current?.focus();
      }}
      className="flex h-10 w-full items-center gap-2 rounded-md border border-brand-base/25 bg-brand-surface-light px-3 transition-colors focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent"
    >
      <Lucide.Search
        aria-hidden="true"
        className="size-3.5 shrink-0 text-brand-text-light"
      />
      <input
        ref={inputRef}
        type="search"
        name="search"
        aria-label="Search destinations"
        placeholder="Search destinations..."
        autoComplete="off"
        value={value}
        onChange={(event) => {
          updateSearch(event.target.value);
        }}
        className="w-0 grow bg-transparent font-roboto-mono text-xs text-brand-text outline-none placeholder:text-brand-text-lighter"
      />
      {value.length > 0 && (
        <button
          type="reset"
          aria-label="Clear search"
          className="inline-flex cursor-pointer items-center gap-1 font-roboto-mono text-[10px] text-brand-accent underline underline-offset-2 hover:opacity-80"
        >
          Clear
        </button>
      )}
    </form>
  );
}

const SINGLE_FACET_DEFINITIONS: ReadonlyArray<{
  readonly key: string;
  readonly prefix?: string | undefined;
}> = [
  { key: "region" },
  { key: "climate" },
  { key: "english", prefix: "English" },
  { key: "visa", prefix: "Visa" },
  { key: "tax", prefix: "Tax" },
  { key: "affordability", prefix: "Affordability" },
  { key: "healthcare", prefix: "Health" },
  { key: "safety", prefix: "Safety" },
  { key: "infrastructure", prefix: "Infra" },
];

function removeSearchParameter(
  parameters: URLSearchParams,
  setParameters: (
    next: URLSearchParams,
    options?: { readonly replace?: boolean },
  ) => void,
  key: string,
  value?: string,
): void {
  const clone = new URLSearchParams(parameters);
  if (value === undefined) {
    clone.delete(key);
  } else {
    clone.delete(key, value);
  }

  setParameters(clone, { replace: true });
}

function buildActiveChips(
  parameters: URLSearchParams,
  setParameters: (
    next: URLSearchParams,
    options?: { readonly replace?: boolean },
  ) => void,
  currencyCode: string,
  formatUsd: (amount: number) => string,
): readonly ActiveChip[] {
  const chips: ActiveChip[] = [];
  const budgetType = parameters.get("budget-type");
  const budgetAmount = parameters.get("budget-amount");
  if (budgetType !== null && budgetAmount !== null) {
    chips.push({
      id: "budget",
      label: `${budgetType} ≤ ${formatUsd(Number(budgetAmount))}/mo (${currencyCode})`,
      onRemove() {
        const clone = new URLSearchParams(parameters);
        clone.delete("budget-type");
        clone.delete("budget-amount");
        setParameters(clone, { replace: true });
      },
    });
  }

  for (const definition of SINGLE_FACET_DEFINITIONS) {
    const current = parameters.get(definition.key);
    if (current !== null) {
      chips.push({
        id: definition.key,
        label:
          definition.prefix === undefined
            ? current
            : `${definition.prefix}: ${current}`,
        onRemove() {
          removeSearchParameter(parameters, setParameters, definition.key);
        },
      });
    }
  }

  for (const tag of parameters.getAll("tag")) {
    chips.push({
      id: `tag-${tag}`,
      label: tag,
      onRemove() {
        removeSearchParameter(parameters, setParameters, "tag", tag);
      },
    });
  }

  return chips;
}

export function FilterChipsBar() {
  const [, resetFilters] = useCountryFilters();
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [currency] = useCurrency();

  const chips = buildActiveChips(
    parameters,
    setParameters,
    currency.code.toUpperCase(),
    (amount) => formatFromUsd(amount, currency, "Compact"),
  );

  if (chips.length === 0) {
    return undefined;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={resetFilters}
        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-brand-accent/40 bg-brand-accent/10 px-2.5 py-1 font-roboto-mono text-[10px] font-medium text-brand-accent transition-opacity hover:opacity-80"
      >
        Reset all
        <Lucide.X className="size-3" />
      </button>

      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-primary/35 bg-brand-primary/[0.07] px-2.5 py-1 font-roboto-mono text-[10px] font-medium text-brand-primary transition-colors hover:border-brand-primary hover:bg-brand-primary/15"
        >
          <span>{chip.label}</span>
          <Lucide.X className="size-2.5" />
        </button>
      ))}
    </div>
  );
}

function BudgetTypeToggleRow({
  displayType,
  isActive,
  currentUsd,
  onApplyBudget,
  onClearBudget,
}: {
  readonly displayType: "Single" | "Couple";
  readonly isActive: boolean;
  readonly currentUsd: number;
  readonly onApplyBudget: (
    nextType: "Single" | "Couple",
    nextAmount: number,
  ) => void;
  readonly onClearBudget: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="inline-flex border border-brand-base/25">
        {(["Single", "Couple"] as const).map((option) => {
          const isSelected = displayType === option && isActive;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                const nextMax = option === "Single" ? 6000 : 10_000;
                const nextMin = option === "Single" ? 1000 : 1500;
                const nextAmount = isActive
                  ? Math.min(nextMax, Math.max(nextMin, currentUsd))
                  : nextMax;
                onApplyBudget(option, nextAmount);
              }}
              className={`cursor-pointer px-3 py-1 font-roboto-mono text-[11px] font-medium transition-colors ${
                isSelected
                  ? "bg-brand-primary text-white"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {isActive && (
        <Button
          variant="inlineDanger"
          onClick={onClearBudget}
          className="text-[10px]"
        >
          Clear
        </Button>
      )}
    </div>
  );
}

function BudgetRangeFilter() {
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [currency] = useCurrency();

  const activeType = parameters.get("budget-type");
  const activeAmount = parameters.get("budget-amount");
  const isActive = activeType !== null && activeAmount !== null;

  const displayType = activeType === "Couple" ? "Couple" : "Single";
  const minUsd = displayType === "Single" ? 1000 : 1500;
  const maxUsd = displayType === "Single" ? 6000 : 10_000;
  const currentUsd =
    activeAmount === null
      ? maxUsd
      : Math.min(maxUsd, Math.max(minUsd, Number(activeAmount)));

  function applyBudget(nextType: "Single" | "Couple", nextAmount: number): void {
    const clone = new URLSearchParams(parameters);
    clone.set("budget-type", nextType);
    clone.set("budget-amount", String(nextAmount));
    setParameters(clone, { replace: true });
  }

  function clearBudget(): void {
    const clone = new URLSearchParams(parameters);
    clone.delete("budget-type");
    clone.delete("budget-amount");
    setParameters(clone, { replace: true });
  }

  return (
    <div className="flex flex-col gap-4">
      <BudgetTypeToggleRow
        displayType={displayType}
        isActive={isActive}
        currentUsd={currentUsd}
        onApplyBudget={applyBudget}
        onClearBudget={clearBudget}
      />

      <Slider.Root
        min={minUsd}
        max={maxUsd}
        step={250}
        value={currentUsd}
        thumbAlignment="edge"
        onValueChange={(nextValue) => {
          applyBudget(displayType, nextValue);
        }}
      >
        <div className="mb-2.5 flex items-center justify-between font-roboto-mono text-[11px]">
          <Slider.Label className="text-brand-text-light">
            Max monthly
          </Slider.Label>
          <span className="font-medium text-brand-text">
            {isActive
              ? `${formatFromUsd(currentUsd, currency, "Compact")}/mo`
              : "Any"}
          </span>
        </div>

        <Slider.Control className="flex cursor-pointer items-center py-2">
          <Slider.Track className="relative h-1 w-full bg-brand-base/15">
            <Slider.Indicator className="h-1 bg-brand-accent" />
            <Slider.Thumb className="size-3.5 rounded-full border border-brand-primary-dark bg-brand-primary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  );
}

function CollapsibleFilterSection({
  title,
  isInitiallyOpen = false,
  children,
}: React.PropsWithChildren<{
  readonly title: string;
  readonly isInitiallyOpen?: boolean | undefined;
}>) {
  const [isOpen, setIsOpen] = React.useState(isInitiallyOpen);

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <button
        type="button"
        onClick={() => {
          setIsOpen((previous) => !previous);
        }}
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
      >
        <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text uppercase">
          {title}
        </span>
        {isOpen ? (
          <Lucide.ChevronUp className="size-3.5 text-brand-text-light" />
        ) : (
          <Lucide.ChevronDown className="size-3.5 text-brand-text-light" />
        )}
      </button>

      {isOpen && <div className="mt-4 flex flex-col gap-4">{children}</div>}
    </div>
  );
}

function FacetPillGroup({
  name,
  parameterKey,
  items,
  isMultiSelect = false,
}: {
  readonly name: string;
  readonly parameterKey: string;
  readonly items: readonly string[];
  readonly isMultiSelect?: boolean | undefined;
}) {
  const [parameters, setParameters] = Wouter.useSearchParams();

  return (
    <div className="flex flex-col gap-2">
      <span className="font-roboto-mono text-[10px] text-brand-text-light">
        {name}
      </span>

      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const isActive = parameters.has(parameterKey, item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                const clone = new URLSearchParams(parameters);
                if (isActive) {
                  clone.delete(parameterKey, item);
                } else if (isMultiSelect) {
                  clone.append(parameterKey, item);
                } else {
                  clone.delete(parameterKey);
                  clone.append(parameterKey, item);
                }

                setParameters(clone, { replace: true });
              }}
              className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-roboto-mono text-[11px] transition-colors ${
                isActive
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-brand-base/20 bg-transparent text-brand-text-muted hover:border-brand-base/45 hover:text-brand-text"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function computeDestinationFacets() {
  const countries = getAllCountries();
  return {
    tags: getUniqueTags(countries),
    regions: getUniqueRegions(countries),
    climates: getUniqueClimates(countries),
    visa: getUniqueRatingLabels(countries, (item) => item.ratings.visaEase.label),
    tax: getUniqueRatingLabels(
      countries,
      (item) => item.ratings.taxEnvironment.label,
    ),
    english: getUniqueRatingLabels(countries, (item) => item.englishUsage),
    healthcare: getUniqueRatingLabels(
      countries,
      (item) => item.ratings.healthcareQuality.label,
    ),
    safety: getUniqueRatingLabels(
      countries,
      (item) => item.ratings.personalSafety.label,
    ),
    affordability: getUniqueRatingLabels(
      countries,
      (item) => item.ratings.affordability.label,
    ),
    infrastructure: getUniqueRatingLabels(
      countries,
      (item) => item.ratings.infrastructure.label,
    ),
  };
}

type DestinationFacets = ReturnType<typeof computeDestinationFacets>;

function CoreFactorsFilterSection({
  facets,
}: {
  readonly facets: DestinationFacets;
}) {
  return (
    <CollapsibleFilterSection title="Core Factors" isInitiallyOpen>
      <FacetPillGroup
        name="Healthcare"
        parameterKey="healthcare"
        items={facets.healthcare}
      />
      <FacetPillGroup
        name="Safety"
        parameterKey="safety"
        items={facets.safety}
      />
      <FacetPillGroup
        name="Affordability"
        parameterKey="affordability"
        items={facets.affordability}
      />
      <FacetPillGroup
        name="Infrastructure"
        parameterKey="infrastructure"
        items={facets.infrastructure}
      />
    </CollapsibleFilterSection>
  );
}

export function DestinationFiltersPanel() {
  const facets = React.useMemo(() => computeDestinationFacets(), []);

  return (
    <div className="flex flex-col divide-y divide-brand-base/15">
      <CollapsibleFilterSection title="Budget" isInitiallyOpen>
        <BudgetRangeFilter />
      </CollapsibleFilterSection>

      <CoreFactorsFilterSection facets={facets} />

      <CollapsibleFilterSection title="Lifestyle" isInitiallyOpen>
        <FacetPillGroup
          name="Region"
          parameterKey="region"
          items={facets.regions}
        />
        <FacetPillGroup
          name="Climate"
          parameterKey="climate"
          items={facets.climates}
        />
        <FacetPillGroup
          name="English Usage"
          parameterKey="english"
          items={facets.english}
        />
      </CollapsibleFilterSection>

      <CollapsibleFilterSection title="Practical">
        <FacetPillGroup
          name="Visa Ease"
          parameterKey="visa"
          items={facets.visa}
        />
        <FacetPillGroup
          name="Tax Environment"
          parameterKey="tax"
          items={facets.tax}
        />
      </CollapsibleFilterSection>

      <CollapsibleFilterSection title="Tags">
        <FacetPillGroup
          name="Highlights"
          parameterKey="tag"
          items={facets.tags}
          isMultiSelect
        />
      </CollapsibleFilterSection>
    </div>
  );
}

export function DestinationFilterModal({
  resultsCount,
  onClose,
}: {
  readonly resultsCount: number;
  readonly onClose: () => void;
}) {
  const [, resetFilters] = useCountryFilters();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Filter destinations"
      className="fixed inset-0 z-50 flex flex-col bg-brand-base/30 p-3 backdrop-blur-[2px] lg:hidden"
    >
      <div className="flex h-full flex-col border border-brand-base/25 bg-brand-surface-light">
        <div className="flex items-center justify-between border-b border-brand-base/15 px-4 py-3.5">
          <span className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Filters
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="cursor-pointer p-1 text-brand-text-muted hover:text-brand-text"
          >
            <Lucide.X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <DestinationFiltersPanel />
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-brand-base/15 px-4 py-3.5">
          <Button variant="inlineDanger" onClick={resetFilters}>
            Reset all
          </Button>
          <Button variant="primary" onClick={onClose}>
            Show {resultsCount}{" "}
            {resultsCount === 1 ? "destination" : "destinations"}
          </Button>
        </div>
      </div>
    </div>
  );
}
