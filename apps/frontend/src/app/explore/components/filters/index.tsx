import { Slider } from "@base-ui/react/slider";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { useCountryFilters } from "#/hooks";
import { useCurrency } from "#/contexts/currency";
import { formatFromUsd } from "#/utils/currency";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import {
  getTags,
  getRegions,
  getClimates,
  getVisaRatings,
  getTaxRatings,
  getEnglishUsageRatings,
  getHealthcareRatings,
  getSafetyRatings,
  getAffordabilityRatings,
  getInfrastructureRatings,
} from "#/utils/country";

type ActiveChip = {
  readonly id: string;
  readonly label: string;
  readonly onRemove: () => void;
};

function buildActiveChips(
  parameters: URLSearchParams,
  setParameters: (next: URLSearchParams, options?: { replace?: boolean }) => void,
  currencyCode: string,
  formatUsd: (amount: number) => string,
): readonly ActiveChip[] {
  const removeKey = (key: string, value?: string) => {
    const clone = new URLSearchParams(parameters);
    if (value === undefined) {
      clone.delete(key);
    } else {
      clone.delete(key, value);
    }

    setParameters(clone, { replace: true });
  };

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

  const singleKeys: ReadonlyArray<{
    readonly key: string;
    readonly prefix?: string;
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

  for (const entry of singleKeys) {
    const value = parameters.get(entry.key);
    if (value !== null) {
      chips.push({
        id: entry.key,
        label: entry.prefix === undefined ? value : `${entry.prefix}: ${value}`,
        onRemove() {
          removeKey(entry.key);
        },
      });
    }
  }

  for (const tag of parameters.getAll("tag")) {
    chips.push({
      id: `tag-${tag}`,
      label: tag,
      onRemove() {
        removeKey("tag", tag);
      },
    });
  }

  return chips;
}

export function FilterChips() {
  const [, reset] = useCountryFilters();
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [currency] = useCurrency();

  const chips = buildActiveChips(
    parameters,
    setParameters,
    currency.code.toUpperCase(),
    (amount) => formatFromUsd(amount, currency, "Compact"),
  );

  if (chips.length === 0) return undefined;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => {
          reset();
        }}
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

export function Filters() {
  const dataset = React.useMemo(
    () => ({
      tags: getTags(COUNTRIES),
      regions: getRegions(COUNTRIES),
      climates: getClimates(COUNTRIES),
      visa: getVisaRatings(COUNTRIES),
      tax: getTaxRatings(COUNTRIES),
      english: getEnglishUsageRatings(COUNTRIES),
      healthcare: getHealthcareRatings(COUNTRIES),
      safety: getSafetyRatings(COUNTRIES),
      affordability: getAffordabilityRatings(COUNTRIES),
      infrastructure: getInfrastructureRatings(COUNTRIES),
    }),
    [],
  );

  return (
    <div className="flex flex-col divide-y divide-brand-base/15">
      <FilterGroup title="Budget" defaultOpen>
        <BudgetFilter />
      </FilterGroup>

      <FilterGroup title="Core Factors" defaultOpen>
        <FilterItem name="Healthcare" param="healthcare" items={dataset.healthcare} />
        <FilterItem name="Safety" param="safety" items={dataset.safety} />
        <FilterItem
          name="Affordability"
          param="affordability"
          items={dataset.affordability}
        />
        <FilterItem
          name="Infrastructure"
          param="infrastructure"
          items={dataset.infrastructure}
        />
      </FilterGroup>

      <FilterGroup title="Lifestyle" defaultOpen>
        <FilterItem name="Region" param="region" items={dataset.regions} />
        <FilterItem name="Climate" param="climate" items={dataset.climates} />
        <FilterItem
          name="English Usage"
          param="english"
          items={dataset.english}
        />
      </FilterGroup>

      <FilterGroup title="Practical">
        <FilterItem name="Visa Ease" param="visa" items={dataset.visa} />
        <FilterItem name="Tax Environment" param="tax" items={dataset.tax} />
      </FilterGroup>

      <FilterGroup title="Tags">
        <FilterItem name="Highlights" param="tag" items={dataset.tags} multiple />
      </FilterGroup>
    </div>
  );
}

function BudgetFilter() {
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [currency] = useCurrency();

  const activeType = parameters.get("budget-type");
  const activeAmount = parameters.get("budget-amount");
  const isActive = activeType !== null && activeAmount !== null;

  const displayType = activeType === "Couple" ? "Couple" : "Single";
  const min = displayType === "Single" ? 1000 : 1500;
  const max = displayType === "Single" ? 6000 : 10_000;
  const currentAmount =
    activeAmount === null ? max : Math.min(max, Math.max(min, Number(activeAmount)));

  function applyBudget(nextType: "Single" | "Couple", nextAmount: number) {
    const clone = new URLSearchParams(parameters);
    clone.set("budget-type", nextType);
    clone.set("budget-amount", String(nextAmount));
    setParameters(clone, { replace: true });
  }

  function clearBudget() {
    const clone = new URLSearchParams(parameters);
    clone.delete("budget-type");
    clone.delete("budget-amount");
    setParameters(clone, { replace: true });
  }

  return (
    <div className="flex flex-col gap-4">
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
                    ? Math.min(nextMax, Math.max(nextMin, currentAmount))
                    : nextMax;
                  applyBudget(option, nextAmount);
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
          <button
            type="button"
            onClick={clearBudget}
            className="cursor-pointer font-roboto-mono text-[10px] text-brand-text-light underline underline-offset-2 hover:text-brand-accent"
          >
            Clear
          </button>
        )}
      </div>

      <Slider.Root
        min={min}
        max={max}
        step={250}
        value={currentAmount}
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
              ? `${formatFromUsd(currentAmount, currency, "Compact")}/mo`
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

type FilterGroupProps = React.PropsWithChildren<{
  readonly title: string;
  readonly defaultOpen?: boolean;
}>;

function FilterGroup({
  title,
  defaultOpen = false,
  children,
}: FilterGroupProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <button
        type="button"
        onClick={() => {
          setOpen((previous) => !previous);
        }}
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
      >
        <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text uppercase">
          {title}
        </span>
        {open ? (
          <Lucide.ChevronUp className="size-3.5 text-brand-text-light" />
        ) : (
          <Lucide.ChevronDown className="size-3.5 text-brand-text-light" />
        )}
      </button>

      {open && <div className="mt-4 flex flex-col gap-4">{children}</div>}
    </div>
  );
}

type FilterItemProps = {
  readonly name: string;
  readonly param: string;
  readonly items: readonly string[];
  readonly multiple?: boolean;
};

function FilterItem({ name, param, items, multiple = false }: FilterItemProps) {
  const [parameters, setParameters] = Wouter.useSearchParams();

  return (
    <div className="flex flex-col gap-2">
      <span className="font-roboto-mono text-[10px] text-brand-text-light">
        {name}
      </span>

      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const isActive = parameters.has(param, item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                const clone = new URLSearchParams(parameters);
                if (isActive) {
                  clone.delete(param, item);
                } else if (multiple) {
                  clone.append(param, item);
                } else {
                  clone.delete(param);
                  clone.append(param, item);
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

export function FilterModal({
  resultsCount,
  handleClose,
}: {
  readonly resultsCount: number;
  readonly handleClose: () => void;
}) {
  const [, reset] = useCountryFilters();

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
            onClick={handleClose}
            aria-label="Close filters"
            className="cursor-pointer p-1 text-brand-text-muted hover:text-brand-text"
          >
            <Lucide.X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <Filters />
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-brand-base/15 px-4 py-3.5">
          <button
            type="button"
            onClick={() => {
              reset();
            }}
            className="cursor-pointer font-roboto-mono text-xs text-brand-accent underline underline-offset-4"
          >
            Reset all
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Show {resultsCount}{" "}
            {resultsCount === 1 ? "destination" : "destinations"}
          </button>
        </div>
      </div>
    </div>
  );
}
