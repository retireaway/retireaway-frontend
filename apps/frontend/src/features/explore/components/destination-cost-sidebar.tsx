import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { buttonVariants } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { ProgressBar } from "#/components/ui/progress-bar";
import { SpecList } from "#/components/ui/spec-list";
import { Eyebrow } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useMatcher } from "#/lib/contexts/matcher-context";
import type { CountryT } from "#/types/country";
import type { MatchScore } from "#/types/match-score";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";
import {
  hasAnyMatchCriteria,
  scoreCountryByCriteria,
} from "#/utils/matcher";

function MatchmakerQuizPrompt({ countryName }: { readonly countryName: string }) {
  return (
    <>
      <p className="mt-2.5 text-sm font-medium text-brand-text">
        See if {countryName} matches your criteria
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
        Answer the matchmaker quiz to score {countryName} against your budget,
        climate, tax, and language preferences.
      </p>
      <Wouter.Link
        href={paths.matchmaker.quiz.getHref()}
        className={`${buttonVariants({ variant: "primary", size: "sm" })} mt-4 w-fit`}
      >
        Take quiz
        <Lucide.ArrowRight className="size-3.5" />
      </Wouter.Link>
    </>
  );
}

function MatchmakerFitScoreDetails({
  matchResult,
}: {
  readonly matchResult: MatchScore;
}) {
  return (
    <>
      <ProgressBar
        percent={matchResult.score}
        size="md"
        className="mt-2.5"
      />

      {matchResult.pass.length > 0 && (
        <ul className="mt-3 flex flex-col gap-1.5">
          {matchResult.pass.slice(0, 3).map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-1.5 text-xs text-brand-text-muted"
            >
              <Lucide.Check className="mt-0.5 size-3.5 shrink-0 stroke-brand-primary" />
              <span>{item.description}</span>
            </li>
          ))}
        </ul>
      )}

      {matchResult.fail.length > 0 && (
        <ul className="mt-2 flex flex-col gap-1.5">
          {matchResult.fail.slice(0, 2).map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-1.5 text-xs text-brand-text-muted"
            >
              <Lucide.Minus className="mt-0.5 size-3.5 shrink-0 stroke-brand-accent" />
              <span>{item.description}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-brand-base/15 pt-2.5 font-roboto-mono text-xs">
        <a
          href={`#${paths.explore.destination.sections.matchAnalysis}`}
          className="text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          Full match analysis
        </a>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Wouter.Link
          href={paths.matchmaker.rankings.getHref()}
          className="text-brand-text-muted underline underline-offset-4 hover:text-brand-primary"
        >
          All rankings
        </Wouter.Link>
      </div>
    </>
  );
}

function MatchmakerFitCard({
  country,
  matchResult,
}: {
  readonly country: CountryT;
  readonly matchResult: MatchScore | undefined;
}) {
  return (
    <Card.Root variant="muted" className="p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          <Lucide.Sparkles className="size-3 stroke-brand-accent" />
          Matchmaker Fit
        </span>
        {matchResult !== undefined && (
          <span className="font-roboto-mono text-sm font-semibold text-brand-primary">
            {matchResult.score}%
          </span>
        )}
      </div>

      {matchResult === undefined ? (
        <MatchmakerQuizPrompt countryName={country.name} />
      ) : (
        <MatchmakerFitScoreDetails matchResult={matchResult} />
      )}
    </Card.Root>
  );
}

function CostEstimatePairRow({
  title,
  singleValue,
  coupleValue,
}: {
  readonly title: string;
  readonly singleValue: string;
  readonly coupleValue: string;
}) {
  return (
    <div className="py-3.5">
      <Eyebrow className="block">{title}</Eyebrow>
      <div className="mt-2.5 flex flex-col gap-2">
        <SpecList.LeaderRow label="Single" value={singleValue} />
        <SpecList.LeaderRow label="Couple" value={coupleValue} />
      </div>
    </div>
  );
}

function DestinationCostCalculatorLink({
  countrySlug,
}: {
  readonly countrySlug: string;
}) {
  return (
    <div className="border-t border-brand-base/15 bg-brand-surface/35 px-4 py-3">
      <Wouter.Link
        href={paths.calculator.form.getHref(countrySlug)}
        className="inline-flex w-full items-center justify-between font-roboto-mono text-xs font-medium text-brand-primary transition-colors hover:text-brand-primary-dark"
      >
        <span className="inline-flex items-center gap-1.5">
          <Lucide.Calculator className="size-3.5" />
          Estimate your retirement costs
        </span>
        <Lucide.ArrowRight className="size-3.5" />
      </Wouter.Link>
    </div>
  );
}

function DestinationCostBreakdownCard({
  country,
}: {
  readonly country: CountryT;
}) {
  const [currency] = useCurrency();

  const cost30yr = calculate30yr(country);
  const inflationPercent = Number((country.inflationRate * 100).toFixed(1));
  const rentMin = country.propertyRentMin;
  const rentMax = country.propertyRentMax;
  const hasRentRange =
    typeof rentMin === "number" && typeof rentMax === "number";

  return (
    <Card.Root>
      <Card.Header>
        <h2 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text uppercase">
          Cost breakdown
        </h2>
        <span className="inline-flex items-center gap-1 font-roboto-mono text-[10px] text-brand-text-light">
          <Lucide.TrendingUp className="size-3" />
          {inflationPercent}% inflation
        </span>
      </Card.Header>

      <div className="divide-y divide-dashed divide-brand-base/25 px-4">
        <CostEstimatePairRow
          title="Monthly estimate"
          singleValue={formatFromUsd(country.expenditure.single, currency, "Exact")}
          coupleValue={formatFromUsd(country.expenditure.couple, currency, "Exact")}
        />
        <CostEstimatePairRow
          title="Annual estimate"
          singleValue={formatFromUsd(country.expenditure.single * 12, currency, "Exact")}
          coupleValue={formatFromUsd(country.expenditure.couple * 12, currency, "Exact")}
        />
        <CostEstimatePairRow
          title="30-year projection (inflated)"
          singleValue={formatFromUsd(cost30yr.single.inflated, currency, "Compact")}
          coupleValue={formatFromUsd(cost30yr.couple.inflated, currency, "Compact")}
        />

        {hasRentRange && (
          <div className="py-3.5">
            <Eyebrow className="block">Typical monthly rent</Eyebrow>
            <p className="mt-1.5 font-roboto-mono text-xs font-medium text-brand-text">
              {formatFromUsd(rentMin, currency, "Exact")} –{" "}
              {formatFromUsd(rentMax, currency, "Exact")}
            </p>
          </div>
        )}
      </div>

      <DestinationCostCalculatorLink countrySlug={country.slug} />
    </Card.Root>
  );
}

function InternationalLivingFieldReportsCard({
  country,
}: {
  readonly country: CountryT;
}) {
  return (
    <a
      href={`https://internationalliving.com/countries/${country.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border border-brand-base/20 bg-brand-surface-light p-4 transition-colors hover:border-brand-primary/50"
    >
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>Field Reports</Eyebrow>
        <Lucide.ArrowUpRight className="size-3.5 text-brand-text-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-primary" />
      </div>
      <p className="mt-2 text-sm font-medium text-brand-text">
        International Living: {country.name}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
        Read on-the-ground expat reports and lifestyle dispatches for{" "}
        {country.name}.
      </p>
    </a>
  );
}

export function DestinationCostSidebar({
  country,
}: {
  readonly country: CountryT;
}) {
  const [criteria] = useMatcher();
  const matchResult = hasAnyMatchCriteria(criteria)
    ? scoreCountryByCriteria(country, criteria)
    : undefined;

  return (
    <div className="flex flex-col gap-5">
      <MatchmakerFitCard country={country} matchResult={matchResult} />
      <DestinationCostBreakdownCard country={country} />
      {country.internationalLiving === true && (
        <InternationalLivingFieldReportsCard country={country} />
      )}
    </div>
  );
}
