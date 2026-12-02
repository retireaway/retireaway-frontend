import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { CalculatorNotFoundView } from "./calculator-form-view";
import {
  BreakdownCard,
  CompareHomeVsTargetCard,
  RequiredSavingsCard,
  SummaryCard,
} from "./calculator-result-cards";
import { CalculatorDestinationRail } from "./destination-rail";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { buttonVariants } from "#/components/ui/button";
import { PageHeader } from "#/components/ui/page-header";
import { SpecList } from "#/components/ui/spec-list";
import { paths } from "#/config/paths";
import { findCountryBySlug, getCountryBySlugResult } from "#/data/catalog";
import {
  calculateCountryRetirementCost,
  type CalculatorInputs,
  getPersonalizedExpenditure,
} from "#/features/calculator/utils/calculator-math";
import {
  decodeCalculatorResultsResult,
  encodeCalculatorInputsResult,
} from "#/features/calculator/utils/calculator-query";
import type { CountryT } from "#/types/country";

function AssumptionsSidebarCard({
  inputs,
}: {
  readonly inputs: CalculatorInputs;
}) {
  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="border-b border-brand-base/15 bg-brand-surface/50 px-4 py-2.5">
        <h2 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text uppercase">
          Your Assumptions
        </h2>
      </div>
      <SpecList.Root className="px-4">
        <SpecList.Row
          label="Current age"
          value={String(inputs.currentAge)}
          className="py-2"
        />
        <SpecList.Row
          label="Retire at"
          value={String(inputs.retirementAge)}
          className="py-2"
        />
        <SpecList.Row
          label="Duration"
          value={`${String(inputs.retirementDuration)} yrs`}
          className="py-2"
        />
        <SpecList.Row
          label="Household"
          value={<span className="capitalize">{inputs.headCount}</span>}
          className="py-2"
        />
      </SpecList.Root>
    </section>
  );
}

function buildResultsCrumbs(
  country: CountryT,
  editHref: string,
  setLocation: (href: string) => void,
): readonly FrameCrumb[] {
  return [
    {
      label: "Explore",
      onClick() {
        setLocation(paths.explore.hub.getHref());
      },
    },
    {
      label: "Destinations",
      onClick() {
        setLocation(paths.explore.destinations.getHref());
      },
    },
    {
      label: country.name,
      onClick() {
        setLocation(paths.explore.destination.getHref(country.slug));
      },
    },
    {
      label: "Calculator",
      onClick() {
        setLocation(editHref);
      },
    },
    { label: "Results" },
  ];
}

function CalculatorResultsHeader({
  inputs,
  editHref,
}: {
  readonly inputs: CalculatorInputs;
  readonly editHref: string;
}) {
  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Eyebrow>Projection Report</PageHeader.Eyebrow>
        <PageHeader.Title>
          Retiring in {inputs.targetCountry.name}
        </PageHeader.Title>
        <p className="mt-2 font-roboto-mono text-xs text-brand-text-muted">
          {inputs.headCount === "single" ? "Solo" : "Couple"} · Retiring at{" "}
          {inputs.retirementAge} for {inputs.retirementDuration} years · From{" "}
          {inputs.sourceCountry.name}
        </p>
      </PageHeader.Heading>

      <Wouter.Link
        href={editHref}
        className={buttonVariants({
          variant: "outlineSquare",
          size: "md",
          className: "px-3.5",
        })}
      >
        <Lucide.SlidersHorizontal className="size-3.5" />
        <span>Adjust inputs</span>
      </Wouter.Link>
    </PageHeader.Root>
  );
}

function switchTargetCountryLocation(
  nextSlug: string,
  inputs: CalculatorInputs,
  setLocation: (href: string) => void,
): void {
  Option.match(findCountryBySlug(nextSlug), {
    onNone() {
      // Ignore unknown slug
    },
    onSome(nextTarget) {
      const nextEncoded = encodeCalculatorInputsResult({
        ...inputs,
        targetCountry: nextTarget,
      });
      Result.match(nextEncoded, {
        onFailure() {
          setLocation(paths.calculator.form.getHref(nextTarget.slug));
        },
        onSuccess(queryValue) {
          setLocation(
            paths.calculator.results.getHref(nextTarget.slug, queryValue),
          );
        },
      });
    },
  });
}

function ResultsCardsStack({ inputs }: { readonly inputs: CalculatorInputs }) {
  const totalCostUsd = calculateCountryRetirementCost(
    inputs,
    inputs.targetCountry,
  );
  const homeTotalCostUsd = calculateCountryRetirementCost(
    inputs,
    inputs.sourceCountry,
  );
  const monthlyAdjustedUsd = getPersonalizedExpenditure(
    inputs.expenditureUsd,
    inputs.headCount,
    inputs.sourceCountry,
    inputs.targetCountry,
  );

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <SummaryCard
        totalUsd={totalCostUsd}
        monthlyAdjustedUsd={monthlyAdjustedUsd}
        currentMonthlyUsd={inputs.expenditureUsd}
        retirementDuration={inputs.retirementDuration}
        targetCountryName={inputs.targetCountry.name}
        sourceCountryName={inputs.sourceCountry.name}
        targetCountryInflationRate={inputs.targetCountry.inflationRate}
      />
      <RequiredSavingsCard
        totalCostUsd={totalCostUsd}
        retirementAge={inputs.retirementAge}
        currentAge={inputs.currentAge}
        currentSavingsUsd={inputs.currentSavingsUsd}
        targetCountryName={inputs.targetCountry.name}
      />
      <BreakdownCard totalCostUsd={totalCostUsd} />
      <CompareHomeVsTargetCard
        targetTotalCostUsd={totalCostUsd}
        homeTotalCostUsd={homeTotalCostUsd}
        sourceCountry={inputs.sourceCountry}
        targetCountry={inputs.targetCountry}
      />
    </div>
  );
}

function CalculatorResultsBody({
  country,
  inputs,
  rawQuery,
}: {
  readonly country: CountryT;
  readonly inputs: CalculatorInputs;
  readonly rawQuery: string | undefined;
}) {
  const [, setLocation] = Wouter.useLocation();
  const editHref = paths.calculator.form.getHref(country.slug, rawQuery);

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={buildResultsCrumbs(country, editHref, setLocation)}
      isWide={true}
    >
      <CalculatorResultsHeader inputs={inputs} editHref={editHref} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="flex flex-col gap-5 lg:sticky lg:top-8 lg:self-start">
          <CalculatorDestinationRail
            country={inputs.targetCountry}
            onSwitchCountry={(nextSlug) => {
              switchTargetCountryLocation(nextSlug, inputs, setLocation);
            }}
          />
          <AssumptionsSidebarCard inputs={inputs} />
        </aside>

        <ResultsCardsStack inputs={inputs} />
      </div>
    </AppFrame>
  );
}

export function CalculatorResultsView() {
  ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
  );

  const { country: slug } = Wouter.useParams();
  const [parameters] = Wouter.useSearchParams();
  const rawQuery = parameters.get("q");

  return Result.match(getCountryBySlugResult(slug ?? ""), {
    onFailure: () => <CalculatorNotFoundView />,
    onSuccess: (country) =>
      Result.match(decodeCalculatorResultsResult(rawQuery, country), {
        onFailure: () => (
          <Wouter.Redirect
            to={paths.calculator.form.getHref(country.slug)}
            replace
          />
        ),
        onSuccess: (inputs) => (
          <CalculatorResultsBody
            country={country}
            inputs={inputs}
            rawQuery={rawQuery ?? undefined}
          />
        ),
      }),
  });
}
