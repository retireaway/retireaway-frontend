import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import { Button } from "#/components/ui/button";
import { cn } from "#/components/ui/cn";
import { Field, NumberInput } from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { SegmentedControl } from "#/components/ui/segmented-control";
import { Eyebrow, MutedText } from "#/components/ui/typography";
import {
  AGE_YEARS_MIN,
  ASSET_GROWTH_RATE_PERCENT_MAX,
  ASSET_GROWTH_RATE_PERCENT_MIN,
  CALCULATOR_ASSETS_COUNT_MAX,
  RETIREMENT_AGE_YEARS_MAX,
  RETIREMENT_DURATION_YEARS_MAX,
  RETIREMENT_DURATION_YEARS_MIN,
} from "#/config/constants";
import {
  findCountryById,
  getAllCountriesAlphabetical,
} from "#/data/catalog";
import type {
  CalculatorHeadCount,
  CalculatorLifestyle,
} from "#/features/calculator/utils/calculator-math";
import type {
  CalculatorAssetDraft,
  CalculatorFormDraft,
} from "#/features/calculator/utils/calculator-query";
import { useCurrencies, useCurrency } from "#/lib/contexts/currency-context";
import type { CurrencyT } from "#/types/currency";
import { formatCurrency } from "#/utils/currency";

const LIFESTYLE_OPTIONS: ReadonlyArray<{
  readonly value: CalculatorLifestyle;
  readonly label: string;
  readonly description: string;
}> = [
  {
    value: "low",
    label: "Modest",
    description: "Simpler, budget-conscious day-to-day living.",
  },
  {
    value: "medium",
    label: "Comfortable",
    description: "Balanced everyday living with room for dining and leisure.",
  },
  {
    value: "high",
    label: "Premium",
    description: "Elevated comfort, travel, and amenities throughout retirement.",
  },
];

function SectionBanner({
  eyebrow,
  title,
  description,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}) {
  return (
    <div className="border-b border-dashed border-brand-base/30 pb-4">
      <Eyebrow className="text-brand-primary">{eyebrow}</Eyebrow>
      <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text">
        {title}
      </h2>
      <MutedText className="mt-1 text-xs">{description}</MutedText>
    </div>
  );
}

function CurrencySubsection() {
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        01 · Currency
      </legend>

      <Field.Root className="max-w-sm">
        <Field.Label>Preferred currency</Field.Label>
        <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3 focus-within:border-brand-primary">
          <Flag
            code={selectedCurrency.country}
            label={selectedCurrency.code}
            size="xs"
          />
          <select
            aria-label="Preferred currency"
            value={selectedCurrency.code}
            onChange={(event) => {
              const matched = currencies.find(
                (item) => item.code === event.target.value,
              );
              if (matched !== undefined) {
                setSelectedCurrency(matched);
              }
            }}
            className="w-0 flex-1 bg-transparent font-roboto-mono text-xs text-brand-text outline-none"
          >
            {currencies.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code.toUpperCase()} — {item.name}
              </option>
            ))}
          </select>
        </div>
        <Field.Hint>
          All financial inputs and estimates use this currency
        </Field.Hint>
      </Field.Root>
    </fieldset>
  );
}

function AssetRowItem({
  asset,
  index,
  currencyCode,
  onUpdate,
  onRemove,
}: {
  readonly asset: CalculatorAssetDraft;
  readonly index: number;
  readonly currencyCode: string;
  readonly onUpdate: (patch: Partial<CalculatorAssetDraft>) => void;
  readonly onRemove: () => void;
}) {
  const assetNumber = String(index + 1).padStart(2, "0");

  return (
    <div className="border border-dashed border-brand-base/30 bg-brand-surface/30 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <Eyebrow>Asset {assetNumber}</Eyebrow>
        <Button
          variant="inlineDanger"
          size="inline"
          onClick={onRemove}
          aria-label={`Remove Asset ${assetNumber}`}
          className="text-[11px]"
        >
          <Lucide.Trash2 className="size-3" />
          Remove
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>Current value ({currencyCode})</Field.Label>
          <NumberInput
            required
            min={0}
            step="any"
            value={asset.value}
            onChange={(event) => {
              onUpdate({ value: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Annual growth rate (%)</Field.Label>
          <NumberInput
            required
            min={ASSET_GROWTH_RATE_PERCENT_MIN}
            max={ASSET_GROWTH_RATE_PERCENT_MAX}
            step="any"
            value={asset.annualGrowthRatePercent}
            onChange={(event) => {
              onUpdate({ annualGrowthRatePercent: event.target.value });
            }}
          />
        </Field.Root>
      </div>
    </div>
  );
}

function sumAssetDraftValues(assets: readonly CalculatorAssetDraft[]): number {
  let total = 0;
  for (const item of assets) {
    const numeric = Number(item.value);
    if (Number.isFinite(numeric) && numeric > 0) {
      total += numeric;
    }
  }

  return total;
}

function AssetsSubsection({
  assets,
  currency,
  onAddAsset,
  onUpdateAsset,
  onRemoveAsset,
}: {
  readonly assets: readonly CalculatorAssetDraft[];
  readonly currency: CurrencyT;
  readonly onAddAsset: () => void;
  readonly onUpdateAsset: (
    assetId: string,
    patch: Partial<CalculatorAssetDraft>,
  ) => void;
  readonly onRemoveAsset: (assetId: string) => void;
}) {
  const upperCode = currency.code.toUpperCase();
  const totalValueInCurrency = sumAssetDraftValues(assets);
  const canAddMore = assets.length < CALCULATOR_ASSETS_COUNT_MAX;

  return (
    <fieldset className="flex flex-col gap-4 border-t border-brand-base/15 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
          03 · Current Assets ({upperCode})
        </legend>
        <span className="font-roboto-mono text-[11px] text-brand-text-muted">
          Total: {formatCurrency(totalValueInCurrency, currency, "Exact")}
        </span>
      </div>

      {assets.length === 0 ? (
        <div className="border border-dashed border-brand-base/30 bg-brand-surface/30 px-4 py-5 text-center">
          <p className="text-xs text-brand-text-muted">
            No assets added yet. Add savings, investments, or property equity to
            include their growth.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {assets.map((asset, index) => (
            <AssetRowItem
              key={asset.id}
              asset={asset}
              index={index}
              currencyCode={upperCode}
              onUpdate={(patch) => {
                onUpdateAsset(asset.id, patch);
              }}
              onRemove={() => {
                onRemoveAsset(asset.id);
              }}
            />
          ))}
        </div>
      )}

      <div>
        <Button
          variant="dashed"
          size="sm"
          disabled={!canAddMore}
          onClick={onAddAsset}
        >
          <Lucide.Plus className="size-3.5" />
          Add asset
        </Button>
      </div>
    </fieldset>
  );
}

function CashFlowSubsection({
  draft,
  currencyCode,
  onPatchDraft,
}: {
  readonly draft: CalculatorFormDraft;
  readonly currencyCode: string;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-5 border-t border-brand-base/15 pt-6">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        02 · Monthly Cash Flow ({currencyCode})
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>Current monthly expenditure ({currencyCode})</Field.Label>
          <NumberInput
            required
            min={1}
            step="any"
            value={draft.expenditure}
            onChange={(event) => {
              onPatchDraft({ expenditure: event.target.value });
            }}
          />
          <Field.Hint>
            Your typical monthly living expenses where you live today
          </Field.Hint>
        </Field.Root>

        <Field.Root>
          <Field.Label>
            Monthly retirement contributions ({currencyCode})
          </Field.Label>
          <NumberInput
            required
            min={0}
            step="any"
            value={draft.monthlyContribution}
            onChange={(event) => {
              onPatchDraft({ monthlyContribution: event.target.value });
            }}
          />
          <Field.Hint>Amount you save toward retirement each month</Field.Hint>
        </Field.Root>
      </div>
    </fieldset>
  );
}

export function FinancialDetailsSection({
  draft,
  currency,
  onPatchDraft,
  onAddAsset,
  onUpdateAsset,
  onRemoveAsset,
}: {
  readonly draft: CalculatorFormDraft;
  readonly currency: CurrencyT;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
  readonly onAddAsset: () => void;
  readonly onUpdateAsset: (
    assetId: string,
    patch: Partial<CalculatorAssetDraft>,
  ) => void;
  readonly onRemoveAsset: (assetId: string) => void;
}) {
  return (
    <section className="flex flex-col gap-6">
      <SectionBanner
        eyebrow="Section 01"
        title="Financial Details"
        description="Your current monthly cash flow and existing assets, independent of your retirement timeline or destination."
      />

      <CurrencySubsection />

      <CashFlowSubsection
        draft={draft}
        currencyCode={currency.code.toUpperCase()}
        onPatchDraft={onPatchDraft}
      />

      <AssetsSubsection
        assets={draft.assets}
        currency={currency}
        onAddAsset={onAddAsset}
        onUpdateAsset={onUpdateAsset}
        onRemoveAsset={onRemoveAsset}
      />
    </section>
  );
}

function TimelineSubsection({
  draft,
  onPatchDraft,
}: {
  readonly draft: CalculatorFormDraft;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        01 · Retirement Timeline
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field.Root>
          <Field.Label>Current age</Field.Label>
          <NumberInput
            required
            min={AGE_YEARS_MIN}
            max={100}
            value={draft.currentAge}
            onChange={(event) => {
              onPatchDraft({ currentAge: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Target retirement age</Field.Label>
          <NumberInput
            required
            min={AGE_YEARS_MIN}
            max={RETIREMENT_AGE_YEARS_MAX}
            value={draft.retirementAge}
            onChange={(event) => {
              onPatchDraft({ retirementAge: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Target retirement years</Field.Label>
          <NumberInput
            required
            min={RETIREMENT_DURATION_YEARS_MIN}
            max={RETIREMENT_DURATION_YEARS_MAX}
            value={draft.retirementDuration}
            onChange={(event) => {
              onPatchDraft({ retirementDuration: event.target.value });
            }}
          />
        </Field.Root>
      </div>
    </fieldset>
  );
}

function ResidenceAndHouseholdSubsection({
  sourceCountryId,
  headCount,
  onChangeSourceCountry,
  onChangeHeadCount,
}: {
  readonly sourceCountryId: string;
  readonly headCount: CalculatorHeadCount;
  readonly onChangeSourceCountry: (nextId: string) => void;
  readonly onChangeHeadCount: (nextHeadCount: CalculatorHeadCount) => void;
}) {
  const selectedSource = Option.getOrUndefined(
    findCountryById(sourceCountryId),
  );

  return (
    <fieldset className="flex flex-col gap-5 border-t border-brand-base/15 pt-6">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        02 · Residence &amp; Household
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>Current country of residence</Field.Label>
          <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3 focus-within:border-brand-primary">
            {selectedSource !== undefined && (
              <Flag
                code={selectedSource.code}
                label={selectedSource.name}
                size="xs"
              />
            )}
            <select
              required
              value={sourceCountryId}
              onChange={(event) => {
                onChangeSourceCountry(event.target.value);
              }}
              className="w-0 flex-1 bg-transparent text-sm text-brand-text outline-none"
            >
              <option value="" disabled>
                Select country...
              </option>
              {getAllCountriesAlphabetical().map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </Field.Root>

        <Field.Group>
          <Field.Label>Headcount</Field.Label>
          <SegmentedControl.Root
            value={headCount}
            onValueChange={(nextValue) => {
              onChangeHeadCount(nextValue === "single" ? "single" : "couple");
            }}
          >
            <SegmentedControl.Item itemValue="single">
              Just me
            </SegmentedControl.Item>
            <SegmentedControl.Item itemValue="couple">
              Partner &amp; I
            </SegmentedControl.Item>
          </SegmentedControl.Root>
        </Field.Group>
      </div>
    </fieldset>
  );
}

function LifestyleOptionCard({
  option,
  isSelected,
  onSelect,
}: {
  readonly option: (typeof LIFESTYLE_OPTIONS)[number];
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        "flex cursor-pointer flex-col border p-3.5 text-left transition-colors",
        isSelected
          ? "border-brand-primary bg-brand-primary/[0.06]"
          : "border-brand-base/25 bg-brand-surface-light hover:border-brand-base/45 hover:bg-brand-surface/40",
      )}
    >
      <span
        className={cn(
          "text-sm font-medium tracking-tight",
          isSelected ? "text-brand-primary" : "text-brand-text",
        )}
      >
        {option.label}
      </span>
      <span className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
        {option.description}
      </span>
    </button>
  );
}

function LifestyleSubsection({
  lifestyle,
  targetCountryName,
  onChangeLifestyle,
}: {
  readonly lifestyle: CalculatorLifestyle;
  readonly targetCountryName: string;
  readonly onChangeLifestyle: (nextLifestyle: CalculatorLifestyle) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-4 border-t border-brand-base/15 pt-6">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        03 · Target Lifestyle
      </legend>
      <Field.Hint className="-mt-2">
        Choose the standard of living you are aiming for in {targetCountryName}.
      </Field.Hint>

      <div
        role="radiogroup"
        aria-label="Target retirement lifestyle"
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {LIFESTYLE_OPTIONS.map((option) => (
          <LifestyleOptionCard
            key={option.value}
            option={option}
            isSelected={lifestyle === option.value}
            onSelect={() => {
              onChangeLifestyle(option.value);
            }}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function RetirementDetailsSection({
  draft,
  targetCountryName,
  onPatchDraft,
}: {
  readonly draft: CalculatorFormDraft;
  readonly targetCountryName: string;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
}) {
  return (
    <section className="flex flex-col gap-6 border-t-2 border-dashed border-brand-base/30 pt-8">
      <SectionBanner
        eyebrow="Section 02"
        title="Retirement Details"
        description="Your retirement horizon, household setup, and target lifestyle."
      />

      <TimelineSubsection draft={draft} onPatchDraft={onPatchDraft} />

      <ResidenceAndHouseholdSubsection
        sourceCountryId={draft.sourceCountryId}
        headCount={draft.headCount}
        onChangeSourceCountry={(sourceCountryId) => {
          onPatchDraft({ sourceCountryId });
        }}
        onChangeHeadCount={(headCount) => {
          onPatchDraft({ headCount });
        }}
      />

      <LifestyleSubsection
        lifestyle={draft.lifestyle}
        targetCountryName={targetCountryName}
        onChangeLifestyle={(lifestyle) => {
          onPatchDraft({ lifestyle });
        }}
      />
    </section>
  );
}
