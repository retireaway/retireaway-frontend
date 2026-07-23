import { Slider } from "@base-ui/react/slider";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Chip } from "#/components/chip";
import { useCountryFilters } from "#/hooks";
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

export function FilterChips() {
  const [filters, reset] = useCountryFilters();

  return (
    <ul className="flex w-full snap-x snap-mandatory snap-always scrollbar-none flex-row gap-2 overflow-x-auto lg:flex-wrap">
      <button
        type="button"
        onClick={() => {
          reset();
        }}
      >
        <Chip size="xs" color="red" fill="light">
          Reset
          <Lucide.X className="size-3" />
        </Chip>
      </button>

      {filters.region !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          {filters.region}
        </Chip>
      )}

      {filters.climate !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          {filters.climate}
        </Chip>
      )}

      {filters.tags.map((tag) => (
        <Chip key={tag} size="xs" color="primarybg" fill="dark">
          {tag}
        </Chip>
      ))}

      {filters.single !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          {filters.single}
        </Chip>
      )}

      {filters.couple !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          {filters.couple}
        </Chip>
      )}

      {filters.english !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          English
          <div className="h-full w-px bg-primary" />
          {filters.english}
        </Chip>
      )}

      {filters.visa !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          {filters.visa} Visa
        </Chip>
      )}

      {filters.tax !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          {filters.tax}
        </Chip>
      )}

      {filters.affordability !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          Affordability
          <div className="h-full w-px bg-primary" />
          {filters.affordability}
        </Chip>
      )}

      {filters.healthcare !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          Healthcare
          <div className="h-full w-px bg-primary" />
          {filters.healthcare}
        </Chip>
      )}

      {filters.safety !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          Safety
          <div className="h-full w-px bg-primary" />
          {filters.safety}
        </Chip>
      )}

      {filters.infrastructure !== undefined && (
        <Chip size="xs" color="primarybg" fill="dark">
          Infrastructure
          <div className="h-full w-px bg-primary" />
          {filters.infrastructure}
        </Chip>
      )}
    </ul>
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
      budgetType: ["Single", "Couple"] as const,
    }),
    [],
  );

  return (
    <>
      <FilterGroup title="budget">
        <FilterItem
          name="type"
          param="budget-type"
          items={dataset.budgetType}
        />

        <BudgetSlider />
      </FilterGroup>

      <FilterGroup title="core factors">
        <FilterItem name="healthcare" items={dataset.healthcare} />
        <FilterItem name="safety" items={dataset.safety} />
        <FilterItem name="affordability" items={dataset.affordability} />
        <FilterItem name="infrastructure" items={dataset.infrastructure} />
      </FilterGroup>

      <FilterGroup title="lifestyle">
        <FilterItem name="region" items={dataset.regions} />
        <FilterItem name="climate" items={dataset.climates} />
        <FilterItem
          name="english usage"
          param="english"
          items={dataset.english}
        />
      </FilterGroup>

      <FilterGroup title="practical">
        <FilterItem name="visa ease" param="visa" items={dataset.visa} />
        <FilterItem name="tax environment" param="tax" items={dataset.tax} />
      </FilterGroup>

      <FilterGroup title="preferences">
        <FilterItem name="tags" param="tag" items={dataset.tags} multiple />
      </FilterGroup>
    </>
  );
}

function BudgetSlider() {
  const [parameters, setParameters] = Wouter.useSearchParams();

  const budgetType = parameters.get("budget-type") ?? undefined;
  const budgetAmount = parameters.get("budget-amount") ?? undefined;

  const [min, max] = React.useMemo(
    () =>
      budgetType === "Single" || budgetType === undefined
        ? ([1500, 6000] as const)
        : ([2500, 10_000] as const),
    [budgetType],
  );

  const [value, setValue] = React.useState<number>(() =>
    budgetAmount === undefined ? max : Number(budgetAmount),
  );

  React.useEffect(() => {
    if (budgetType === undefined) {
      parameters.set("budget-type", "Single");
    }

    if (budgetAmount === undefined) {
      parameters.set("budget-amount", max.toString());
    }

    setParameters(parameters, { replace: true });
  }, [budgetAmount, budgetType, max, parameters, setParameters]);

  return (
    <Slider.Root
      min={min}
      max={max}
      step={500}
      value={value}
      locale="en-US"
      thumbAlignment="edge"
      format={{
        notation: "compact",
        compactDisplay: "short",
        maximumFractionDigits: 1,
        style: "currency",
        currency: "USD",
        currencyDisplay: "symbol",
      }}
      onValueChange={(nextValue) => {
        if (nextValue === undefined) {
          return;
        }

        setValue(nextValue);

        parameters.set("budget-amount", nextValue.toString());

        setParameters(parameters, { replace: true });
      }}
    >
      <div className="mb-4 flex flex-row items-center justify-between">
        <Slider.Label className="text-sm text-neutral-500 capitalize">
          Amount
        </Slider.Label>

        <Slider.Value className="text-sm font-bold tracking-wide text-neutral-500 capitalize" />
      </div>

      <Slider.Control className="px-0">
        <Slider.Track className="h-1 w-full rounded-s-full rounded-e-full bg-neutral-100">
          <Slider.Indicator className="bg-accent h-1 rounded-s-full" />
          <Slider.Thumb className="size-4 rounded-full bg-primary" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

type FilterGroupProps = React.PropsWithChildren<{ title: string }>;
export function FilterGroup({ title, children }: FilterGroupProps) {
  const [collapse, setCollapse] = React.useState(false);

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => {
          setCollapse(!collapse);
        }}
        className="flex items-center justify-between gap-2"
      >
        <p className="text-accent text-xs font-medium uppercase">{title}</p>
        {collapse ? (
          <Lucide.ChevronDown className="size-4 text-neutral-500" />
        ) : (
          <Lucide.ChevronUp className="size-4 text-neutral-500" />
        )}
      </button>
      {!collapse && children}
    </div>
  );
}

type FilterItemProps = {
  name: string;
  items: readonly string[];
  param?: string;
  preview?: number;
  multiple?: boolean;
};

export function FilterItem({
  name,
  param,
  items,
  preview,
  multiple,
}: FilterItemProps) {
  const identifier = param ?? name;
  const [count, setCount] = React.useState(preview ?? items.length);
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [collapse] = React.useState(false);

  return (
    <div className="flex flex-col gap-2">
      <button type="button" className="flex flex-row justify-between gap-2">
        <p className="text-sm text-neutral-500 capitalize">{name}</p>
        {collapse ? (
          <Lucide.ChevronDown className="hidden size-4 text-neutral-500" />
        ) : (
          <Lucide.ChevronUp className="hidden size-4 text-neutral-500" />
        )}
      </button>

      {!collapse && (
        <ul className="flex flex-row flex-wrap gap-2">
          {items.slice(0, count).map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => {
                  if (parameters.has(identifier, item)) {
                    parameters.delete(identifier, item);
                    setParameters(parameters, { replace: true });
                    return;
                  }

                  if (multiple) {
                    parameters.append(identifier, item);
                    setParameters(parameters, { replace: true });
                    return;
                  }

                  parameters.delete(identifier);
                  parameters.append(identifier, item);
                  setParameters(parameters, { replace: true });
                }}
              >
                <Chip
                  color="primary"
                  size="xs"
                  fill={parameters.has(identifier, item) ? "dark" : "light"}
                >
                  {item}
                </Chip>
              </button>
            </li>
          ))}

          {preview !== undefined && count < items.length && (
            <button
              type="button"
              onClick={() => {
                setCount(items.length);
              }}
            >
              <Chip color="primarybg" size="xs" fill="light">
                <Lucide.Plus className="size-3" />
                More
              </Chip>
            </button>
          )}

          {preview !== undefined && count === items.length && (
            <button
              type="button"
              onClick={() => {
                setCount(preview);
              }}
            >
              <Chip color="primarybg" size="xs" fill="light">
                <Lucide.X className="size-3" />
                Less
              </Chip>
            </button>
          )}
        </ul>
      )}
    </div>
  );
}

export function FilterModal({ handleClose }: { handleClose: () => void }) {
  const [, reset] = useCountryFilters();

  return (
    <div className="fixed z-100 h-svh w-screen overflow-hidden bg-black/10 backdrop-blur-xs">
      <div className="absolute inset-4 flex flex-col rounded-xl border border-neutral-200 bg-white p-4">
        <div className="flex grow flex-col gap-8 overflow-y-scroll pb-4">
          <Filters />
        </div>

        <div className="flex flex-row justify-end gap-1 border-t border-neutral-200 pt-4">
          <button
            type="button"
            onClick={() => {
              reset();
            }}
          >
            <Chip color="red" fill="light" size="sm">
              Reset
            </Chip>
          </button>
          <button
            type="button"
            onClick={() => {
              handleClose();
            }}
          >
            <Chip color="primary" fill="dark" size="sm">
              Apply
            </Chip>
          </button>
        </div>
      </div>
    </div>
  );
}
