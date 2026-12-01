import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import type { MatchCriteria } from "#/types/match-criteria";
import { useCurrency } from "#/contexts/currency";
import { formatCurrency } from "#/utils/currency";
import { OPTIONS_CONTINENTS } from "#/app/matcher/questions/continents";
import { OPTIONS_CLIMATE } from "#/app/matcher/questions/climate";
import { OPTIONS_SETTING } from "#/app/matcher/questions/setting";
import {
  OPTIONS_PRIORITIES,
  type PrioritiesOptionSlug,
} from "#/app/matcher/questions/priorities";
import {
  OPTIONS_DISQUALIFIERS,
  type DisqualifiersOptionSlug,
} from "#/app/matcher/questions/disqualifiers";
import { OPTIONS_ENGLISH } from "#/app/matcher/questions/english";
import { OPTIONS_COMMUNITY } from "#/app/matcher/questions/community";
import { OPTIONS_TIMELINE } from "#/app/matcher/questions/timeline";
import { OPTIONS_TAX } from "#/app/matcher/questions/tax";
import {
  SINGLE_BUDGET_OPTIONS,
  COUPLE_BUDGET_OPTIONS,
} from "#/app/matcher/questions/budget";

type MatchCriteriaOverviewProps = {
  readonly criteria: MatchCriteria;
  readonly className?: string;
};

function formatHousehold(value?: string): string | undefined {
  if (value === "single") return "Solo retiree";
  if (value === "couple") return "Couple";
  if (value === "family") return "Family";
  return value;
}

function formatAge(value?: string): string | undefined {
  if (value === "under_50") return "Under 50";
  if (value === "50_54") return "50–54";
  if (value === "55_59") return "55–59";
  if (value === "60_64") return "60–64";
  if (value === "65_69") return "65–69";
  if (value === "70_plus") return "70+";
  return value;
}

function getPriorityTitle(prioritySlug?: string): string {
  if (prioritySlug === undefined || prioritySlug === "") return "";
  const match = OPTIONS_PRIORITIES.find(
    (opt) => opt.slug === (prioritySlug as PrioritiesOptionSlug),
  );
  return match?.title ?? prioritySlug;
}

function getDisqualifierTitle(disqualifierSlug: string): string {
  const match = OPTIONS_DISQUALIFIERS.find(
    (opt) => opt.slug === (disqualifierSlug as DisqualifiersOptionSlug),
  );
  return match?.title ?? disqualifierSlug;
}

type CriteriaRow = {
  readonly label: string;
  readonly value: string;
};

function optionLookup(
  option: Option.Option<string>,
  list: ReadonlyArray<{ readonly slug: string; readonly title: string }>,
): string | undefined {
  return Option.getOrUndefined(
    Option.map(
      option,
      (slug) => list.find((item) => item.slug === slug)?.title ?? slug,
    ),
  );
}

function buildCriteriaRows(
  criteria: MatchCriteria,
  budgetTitle: string | undefined,
): readonly CriteriaRow[] {
  const candidates: ReadonlyArray<{
    readonly label: string;
    readonly value: string | undefined;
  }> = [
    {
      label: "Household",
      value: formatHousehold(Option.getOrUndefined(criteria.household)),
    },
    {
      label: "Age group",
      value: formatAge(Option.getOrUndefined(criteria.age)),
    },
    { label: "Target budget", value: budgetTitle },
    {
      label: "Housing",
      value: Option.getOrUndefined(
        Option.map(criteria.property, (value) =>
          value === "rent" ? "Rent" : "Purchase",
        ),
      ),
    },
    { label: "Climate", value: optionLookup(criteria.climate, OPTIONS_CLIMATE) },
    { label: "Setting", value: optionLookup(criteria.setting, OPTIONS_SETTING) },
    {
      label: "Expat community",
      value: optionLookup(criteria.community, OPTIONS_COMMUNITY),
    },
    {
      label: "English level",
      value: optionLookup(criteria.english, OPTIONS_ENGLISH),
    },
    { label: "Tax preference", value: optionLookup(criteria.tax, OPTIONS_TAX) },
    {
      label: "Timeline",
      value: optionLookup(criteria.timeline, OPTIONS_TIMELINE),
    },
    {
      label: "Highest priority",
      value: Option.getOrUndefined(
        Option.map(criteria.priorityHighest, getPriorityTitle),
      ),
    },
    {
      label: "Lowest priority",
      value: Option.getOrUndefined(
        Option.map(criteria.priorityLowest, getPriorityTitle),
      ),
    },
  ];

  const rows: CriteriaRow[] = [];
  for (const item of candidates) {
    if (item.value !== undefined && item.value.length > 0) {
      rows.push({ label: item.label, value: item.value });
    }
  }

  return rows;
}

export function MatchCriteriaOverview({
  criteria,
  className = "",
}: MatchCriteriaOverviewProps) {
  const [currency] = useCurrency();

  const continentTitles = Option.getOrElse(criteria.continents, () => [])
    .map((slug) => {
      const match = OPTIONS_CONTINENTS.find((opt) => opt.slug === slug);
      return match?.title ?? slug;
    })
    .filter((title) => title.length > 0);

  const budgetTitle = React.useMemo(() => {
    const slug = Option.getOrUndefined(criteria.budget);
    if (slug === undefined) return undefined;
    const allOptions = [...SINGLE_BUDGET_OPTIONS, ...COUPLE_BUDGET_OPTIONS];
    const match = allOptions.find((opt) => opt.slug === slug);
    if (match === undefined) return slug;
    return formatCurrency(match.max, currency, "Exact");
  }, [currency, criteria.budget]);

  const rows = buildCriteriaRows(criteria, budgetTitle);
  const priorities = Option.getOrElse(criteria.priorities, () => []);
  const disqualifiers = Option.getOrElse(criteria.disqualifiers, () => []);

  return (
    <section className={className}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-brand-base/30 pt-8">
        <div>
          <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Matchmaker Persona
          </h2>
          <p className="mt-1 text-xs text-brand-text-muted">
            Preferences guiding your destination rankings
          </p>
        </div>

        <Wouter.Link
          href="/matchmaker/quiz"
          className="inline-flex items-center gap-1.5 font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
        >
          <Lucide.RotateCcw className="size-3" />
          Retake quiz
        </Wouter.Link>
      </div>

      {rows.length > 0 && (
        <dl className="mt-5 grid grid-cols-1 border border-dashed border-brand-base/30 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row) => (
            <div
              key={row.label}
              className="border-b border-dashed border-brand-base/25 px-3.5 py-2.5 sm:border-r"
            >
              <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                {row.label}
              </dt>
              <dd className="mt-1 text-xs font-medium text-brand-text">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {(continentTitles.length > 0 ||
        priorities.length > 0 ||
        disqualifiers.length > 0) && (
        <div className="mt-5 flex flex-col gap-4">
          {continentTitles.length > 0 && (
            <div>
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Regions
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {continentTitles.map((title) => (
                  <span
                    key={title}
                    className="rounded-full border border-brand-base/20 px-2.5 py-0.5 font-roboto-mono text-[11px] text-brand-text-muted"
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>
          )}

          {priorities.length > 0 && (
            <div>
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Key priorities
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {priorities.map((slug) => (
                  <span
                    key={slug}
                    className="rounded-full border border-brand-primary/30 bg-brand-primary/5 px-2.5 py-0.5 font-roboto-mono text-[11px] text-brand-primary"
                  >
                    {getPriorityTitle(slug)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {disqualifiers.length > 0 && (
            <div>
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Dealbreakers
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {disqualifiers.map((slug) => (
                  <span
                    key={slug}
                    className="rounded-full border border-brand-accent/40 bg-brand-accent/5 px-2.5 py-0.5 font-roboto-mono text-[11px] text-brand-accent"
                  >
                    {getDisqualifierTitle(slug)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
