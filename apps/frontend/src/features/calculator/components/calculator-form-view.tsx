import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import {
  FinancialDetailsSection,
  RetirementDetailsSection,
} from "./calculator-form-sections";
import { CalculatorInputDestinationRail } from "./destination-rail";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { Button, buttonVariants } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { EmptyState } from "#/components/ui/empty-state";
import { PageHeader } from "#/components/ui/page-header";
import {
  ASSET_GROWTH_RATE_PERCENT_DEFAULT,
  RETIREMENT_DURATION_YEARS_DEFAULT,
} from "#/config/constants";
import { paths } from "#/config/paths";
import {
  findCountryBySlug,
  getAllCountriesAlphabetical,
  getCountryBySlugResult,
} from "#/data/catalog";
import type { CalculatorHeadCount } from "#/features/calculator/utils/calculator-math";
import {
  type CalculatorAssetDraft,
  type CalculatorEncodedPayload,
  type CalculatorFormDraft,
  decodeCalculatorDraftOption,
  encodeCalculatorInputsResult,
  isCalculatorLifestyle,
  validateCalculatorFormResult,
} from "#/features/calculator/utils/calculator-query";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { Profile } from "#/types/profile";
import { fromUsd } from "#/utils/currency";

const DEFAULT_CURRENT_AGE = 55;
const DEFAULT_RETIREMENT_AGE = 65;
const DEFAULT_EXPENDITURE_USD = 4000;
const DEFAULT_MONTHLY_CONTRIBUTION_USD = 0;
const DEFAULT_SAVINGS_USD = 250_000;

function usdToRoundedInputString(
  amountUsd: number,
  currency: CurrencyT,
): string {
  return String(Math.round(fromUsd(amountUsd, currency)));
}

function resolveInitialHeadCount(
  decodedHeadCount: string | undefined,
  profile: Profile | undefined,
): CalculatorHeadCount {
  if (decodedHeadCount === "single" || decodedHeadCount === "couple") {
    return decodedHeadCount;
  }

  if (profile !== undefined) {
    return profile.married ? "couple" : "single";
  }

  return "couple";
}

function resolveNumericFallback(
  rawEncoded: string | undefined,
  profileAmount: number | undefined,
  defaultUsd: number,
): number {
  const parsed = Number(rawEncoded);
  if (rawEncoded !== undefined && Number.isFinite(parsed)) {
    return parsed;
  }

  return profileAmount ?? defaultUsd;
}

function resolveSourceCountryId(
  decodedSource: string | undefined,
  profileCountry: string | undefined,
): string {
  if (decodedSource !== undefined) {
    return decodedSource;
  }

  if (profileCountry !== undefined) {
    return profileCountry;
  }

  return (
    Option.getOrUndefined(findCountryBySlug("united-states"))?.id ??
    getAllCountriesAlphabetical()[0]?.id ??
    ""
  );
}

function resolveInitialAssets(
  decoded: CalculatorEncodedPayload | undefined,
  profile: Profile | undefined,
  currency: CurrencyT,
): readonly CalculatorAssetDraft[] {
  if (decoded?.assets !== undefined) {
    return decoded.assets.map((item, index) => {
      const parsedUsd = Number(item.value);
      const safeUsd = Number.isFinite(parsedUsd) && parsedUsd >= 0 ? parsedUsd : 0;
      return {
        id: `asset-${String(index)}`,
        value: usdToRoundedInputString(safeUsd, currency),
        annualGrowthRatePercent: item.growthRatePercent,
      };
    });
  }

  const savingsUsd = resolveNumericFallback(
    decoded?.currentSavings,
    profile?.savings,
    DEFAULT_SAVINGS_USD,
  );

  return [
    {
      id: "asset-0",
      value: usdToRoundedInputString(savingsUsd, currency),
      annualGrowthRatePercent: String(ASSET_GROWTH_RATE_PERCENT_DEFAULT),
    },
  ];
}

function createInitialCalculatorDraft(
  decoded: CalculatorEncodedPayload | undefined,
  profile: Profile | undefined,
  currency: CurrencyT,
): CalculatorFormDraft {
  const currentAgeValue =
    profile === undefined ? DEFAULT_CURRENT_AGE : profile.age;
  const retirementAgeValue =
    profile === undefined
      ? DEFAULT_RETIREMENT_AGE
      : Math.max(profile.age + 5, DEFAULT_RETIREMENT_AGE);

  const expenditureUsd = resolveNumericFallback(
    decoded?.expenditure,
    profile?.expenditure,
    DEFAULT_EXPENDITURE_USD,
  );
  const contributionUsd = resolveNumericFallback(
    decoded?.monthlyContribution,
    undefined,
    DEFAULT_MONTHLY_CONTRIBUTION_USD,
  );

  return {
    sourceCountryId: resolveSourceCountryId(
      decoded?.sourceCountry,
      profile?.country,
    ),
    currentAge: decoded?.currentAge ?? String(currentAgeValue),
    retirementAge: decoded?.retirementAge ?? String(retirementAgeValue),
    retirementDuration:
      decoded?.retirementDuration ?? String(RETIREMENT_DURATION_YEARS_DEFAULT),
    headCount: resolveInitialHeadCount(decoded?.headCount, profile),
    lifestyle: isCalculatorLifestyle(decoded?.lifestyle)
      ? decoded.lifestyle
      : "medium",
    expenditure: usdToRoundedInputString(expenditureUsd, currency),
    monthlyContribution: usdToRoundedInputString(contributionUsd, currency),
    assets: resolveInitialAssets(decoded, profile, currency),
  };
}

export function CalculatorNotFoundView() {
  const [, setLocation] = Wouter.useLocation();

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            setLocation(paths.explore.hub.getHref());
          },
        },
        { label: "Calculator" },
        { label: "Not found" },
      ]}
    >
      <EmptyState.Root>
        <EmptyState.Title>Destination not found</EmptyState.Title>
        <EmptyState.Description>
          Choose a destination from Explore to estimate your retirement costs.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Wouter.Link
            href={paths.explore.destinations.getHref()}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "px-5",
            })}
          >
            Browse destinations
          </Wouter.Link>
        </EmptyState.Actions>
      </EmptyState.Root>
    </AppFrame>
  );
}

function buildCalculatorFormCrumbs(
  country: CountryT,
  navigate: (href: string) => void,
): readonly FrameCrumb[] {
  return [
    {
      label: "Explore",
      onClick() {
        navigate(paths.explore.hub.getHref());
      },
    },
    {
      label: "Destinations",
      onClick() {
        navigate(paths.explore.destinations.getHref());
      },
    },
    {
      label: country.name,
      onClick() {
        navigate(paths.explore.destination.getHref(country.slug));
      },
    },
    { label: "Cost Calculator" },
  ];
}

function CalculatorPageHeader({ country }: { readonly country: CountryT }) {
  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Eyebrow>Retirement Cost Calculator</PageHeader.Eyebrow>
        <PageHeader.Title>Estimate retiring in {country.name}</PageHeader.Title>
        <PageHeader.Description className="text-xs sm:text-sm">
          Enter your current financial baseline and retirement preferences to
          model retiring in {country.name}.
        </PageHeader.Description>
      </PageHeader.Heading>

      <span className="font-roboto-mono text-xs text-brand-text-muted">
        Inflation rate: {Number((country.inflationRate * 100).toFixed(1))}% / yr
      </span>
    </PageHeader.Root>
  );
}

function CalculatorFormElement({
  country,
  currency,
  draft,
  errorMessage,
  onPatchDraft,
  onAddAsset,
  onUpdateAsset,
  onRemoveAsset,
  onSubmit,
}: {
  readonly country: CountryT;
  readonly currency: CurrencyT;
  readonly draft: CalculatorFormDraft;
  readonly errorMessage: string | undefined;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
  readonly onAddAsset: () => void;
  readonly onUpdateAsset: (
    assetId: string,
    patch: Partial<CalculatorAssetDraft>,
  ) => void;
  readonly onRemoveAsset: (assetId: string) => void;
  readonly onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-8 border border-brand-base/20 bg-brand-surface-light p-5 sm:p-8"
    >
      {errorMessage !== undefined && (
        <Callout variant="error">{errorMessage}</Callout>
      )}

      <FinancialDetailsSection
        draft={draft}
        currency={currency}
        onPatchDraft={onPatchDraft}
        onAddAsset={onAddAsset}
        onUpdateAsset={onUpdateAsset}
        onRemoveAsset={onRemoveAsset}
      />

      <RetirementDetailsSection
        draft={draft}
        targetCountryName={country.name}
        onPatchDraft={onPatchDraft}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-base/15 pt-6">
        <p className="font-roboto-mono text-[11px] text-brand-text-light">
          Switch currency anytime in the topbar.
        </p>

        <Button type="submit" variant="primary" size="lg">
          <Lucide.Calculator className="size-4" />
          <span>Calculate retirement costs</span>
          <Lucide.ArrowRight className="size-4" />
        </Button>
      </div>
    </form>
  );
}

function appendEmptyAsset(draft: CalculatorFormDraft): CalculatorFormDraft {
  return {
    ...draft,
    assets: [
      ...draft.assets,
      {
        id: crypto.randomUUID(),
        value: "0",
        annualGrowthRatePercent: String(ASSET_GROWTH_RATE_PERCENT_DEFAULT),
      },
    ],
  };
}

function updateAssetInDraft(
  draft: CalculatorFormDraft,
  assetId: string,
  patch: Partial<CalculatorAssetDraft>,
): CalculatorFormDraft {
  return {
    ...draft,
    assets: draft.assets.map((item) =>
      item.id === assetId ? { ...item, ...patch } : item,
    ),
  };
}

function removeAssetFromDraft(
  draft: CalculatorFormDraft,
  assetId: string,
): CalculatorFormDraft {
  return {
    ...draft,
    assets: draft.assets.filter((item) => item.id !== assetId),
  };
}

function submitCalculatorDraft(
  draft: CalculatorFormDraft,
  currency: CurrencyT,
  country: CountryT,
  handlers: {
    readonly onError: (message: string) => void;
    readonly onSuccess: (resultsHref: string) => void;
  },
): void {
  const outcome = validateCalculatorFormResult(draft, currency, country).pipe(
    Result.flatMap(encodeCalculatorInputsResult),
  );

  Result.match(outcome, {
    onFailure(error) {
      handlers.onError(error.message);
    },
    onSuccess(encodedQuery) {
      handlers.onSuccess(
        paths.calculator.results.getHref(country.slug, encodedQuery),
      );
    },
  });
}

function CalculatorFormBody({ country }: { readonly country: CountryT }) {
  const session = useSession();
  const [currency] = useCurrency();
  const [parameters] = Wouter.useSearchParams();
  const [, navigate] = Wouter.useLocation();

  const decoded = React.useMemo(
    () => Option.getOrUndefined(decodeCalculatorDraftOption(parameters.get("q"))),
    [parameters],
  );
  const profile =
    session.tag === "Authenticated" ? session.profile : undefined;

  const [draft, setDraft] = React.useState<CalculatorFormDraft>(() =>
    createInitialCalculatorDraft(decoded, profile, currency),
  );
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>();

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    submitCalculatorDraft(draft, currency, country, {
      onError: setErrorMessage,
      onSuccess(resultsHref) {
        setErrorMessage(undefined);
        navigate(resultsHref);
      },
    });
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={buildCalculatorFormCrumbs(country, navigate)}
      isWide={true}
    >
      <CalculatorPageHeader country={country} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-(--frame-sticky-offset) lg:self-start">
          <CalculatorInputDestinationRail
            country={country}
            onSwitchCountry={(nextSlug) => {
              navigate(paths.calculator.form.getHref(nextSlug));
            }}
          />
        </aside>

        <CalculatorFormElement
          country={country}
          currency={currency}
          draft={draft}
          errorMessage={errorMessage}
          onPatchDraft={(patch) => {
            setDraft((previous) => ({ ...previous, ...patch }));
          }}
          onAddAsset={() => {
            setDraft(appendEmptyAsset);
          }}
          onUpdateAsset={(assetId, patch) => {
            setDraft((previous) => updateAssetInDraft(previous, assetId, patch));
          }}
          onRemoveAsset={(assetId) => {
            setDraft((previous) => removeAssetFromDraft(previous, assetId));
          }}
          onSubmit={handleSubmit}
        />
      </div>
    </AppFrame>
  );
}

export function CalculatorFormView() {
  const { country: slug } = Wouter.useParams();

  return Result.match(getCountryBySlugResult(slug ?? ""), {
    onFailure: () => <CalculatorNotFoundView />,
    onSuccess: (country) => (
      <CalculatorFormBody key={country.id} country={country} />
    ),
  });
}
