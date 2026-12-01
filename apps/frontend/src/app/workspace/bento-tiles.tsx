import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import {
  COUPLE_BUDGET_OPTIONS,
  SINGLE_BUDGET_OPTIONS,
} from "#/app/matcher/questions/budget";
import { OPTIONS_CLIMATE } from "#/app/matcher/questions/climate";
import { OPTIONS_CONTINENTS } from "#/app/matcher/questions/continents";
import { OPTIONS_ENGLISH } from "#/app/matcher/questions/english";
import { OPTIONS_PRIORITIES } from "#/app/matcher/questions/priorities";
import { OPTIONS_TAX } from "#/app/matcher/questions/tax";
import { OPTIONS_TIMELINE } from "#/app/matcher/questions/timeline";
import {
  byNewest,
  countryById,
  countryBySlug,
  STAGES,
} from "#/app/plans/workspace-data";
import { useCompare } from "#/contexts/compare";
import { useCurrency } from "#/contexts/currency";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import RESOURCES from "#/data/resources.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import type { Profile } from "#/types/profile";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import type { Plan } from "#/types/workspace/plan";
import type { Task, TaskStage } from "#/types/workspace/task";
import { formatCurrency, formatFromUsd } from "#/utils/currency";

const SPECIALIST_BY_ID = new Map<string, SpecialistT>(
  (SPECIALISTS as readonly SpecialistT[]).map((specialist) => [
    specialist.id,
    specialist,
  ]),
);

const RESOURCE_BY_ID = new Map<string, ResourceT>(
  (RESOURCES as readonly ResourceT[]).map((resource) => [
    resource.id,
    resource,
  ]),
);

function getCurrentStage(plan: Plan): TaskStage {
  const tasks = Object.values(plan.tasks);
  for (const stage of STAGES) {
    const stageTasks = tasks.filter((task) => task.stage === stage.id);
    if (stageTasks.some((task) => task.status !== "Done")) {
      return stage.id;
    }
  }

  return "Settle";
}

function optionTitle(
  option: Option.Option<string>,
  options: ReadonlyArray<{ readonly slug: string; readonly title: string }>,
): string | undefined {
  return Option.getOrUndefined(
    Option.map(
      option,
      (slug) => options.find((item) => item.slug === slug)?.title ?? slug,
    ),
  );
}

function formatHousehold(value: string | undefined): string | undefined {
  switch (value) {
    case "single": {
      return "Solo";
    }

    case "couple": {
      return "Couple";
    }

    case "family": {
      return "Family";
    }

    case undefined: {
      return undefined;
    }

    default: {
      return value;
    }
  }
}

function priorityRank(priority: Task["priority"]): number {
  switch (priority) {
    case "High": {
      return 3;
    }

    case "Moderate": {
      return 2;
    }

    case "Low": {
      return 1;
    }
  }
}

function statusRank(status: Task["status"]): number {
  switch (status) {
    case "Active": {
      return 3;
    }

    case "Todo": {
      return 2;
    }

    case "Done": {
      return 1;
    }
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Plans Tile                                                              */
/* -------------------------------------------------------------------------- */

export function PlansTile({ plans }: { readonly plans: readonly Plan[] }) {
  const sorted = [...plans].toSorted(byNewest);
  const preview = sorted.slice(0, 3);

  return (
    <section className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Plans · {plans.length}
          </span>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Active Retirement Plans
          </h2>
        </div>

        <div className="flex items-center gap-3 font-roboto-mono text-[11px]">
          <Wouter.Link
            href="/plans?create="
            className="inline-flex items-center gap-1 text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <Lucide.Plus className="size-3" />
            New
          </Wouter.Link>
          <Wouter.Link
            href="/plans"
            className="text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
          >
            All plans
          </Wouter.Link>
        </div>
      </div>

      {preview.length === 0 ? (
        <div className="mt-5 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            No retirement plans yet. Pick a destination to seed a 4-stage
            checklist covering visas, finances, relocation, and settlement.
          </p>
          <Wouter.Link
            href="/plans?create="
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.Plus className="size-3.5" />
            Create first plan
          </Wouter.Link>
        </div>
      ) : (
        <ul className="mt-4 flex flex-1 flex-col divide-y divide-brand-base/15 border-t border-brand-base/15">
          {preview.map((plan) => {
            const country = countryById(plan.country);
            const tasks = Object.values(plan.tasks);
            const doneCount = tasks.filter(
              (task) => task.status === "Done",
            ).length;
            const totalCount = tasks.length;
            const percent =
              totalCount === 0
                ? 0
                : Math.round((doneCount / totalCount) * 100);
            const activeStage = getCurrentStage(plan);

            return (
              <li key={plan.id}>
                <Wouter.Link
                  href={`/plans?plan=${plan.id}`}
                  className="group block py-3.5 transition-colors hover:bg-brand-surface/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      {country !== undefined && (
                        <img
                          src={`https://flagcdn.com/${country.code}.svg`}
                          alt={country.name}
                          className="size-5 shrink-0 rounded-full border border-brand-base/25 object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-brand-text group-hover:text-brand-primary">
                          {plan.name}
                        </p>
                        <p className="font-roboto-mono text-[10px] text-brand-text-light">
                          {country?.name ?? "Destination"} · Stage:{" "}
                          {activeStage}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right font-roboto-mono">
                      <span className="block text-xs font-medium text-brand-text">
                        {percent}%
                      </span>
                      <span className="block text-[10px] text-brand-text-light">
                        {doneCount}/{totalCount}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 h-1 w-full bg-brand-base/15">
                    <div
                      className="h-full bg-brand-primary transition-all"
                      style={{ width: `${String(percent)}%` }}
                    />
                  </div>
                </Wouter.Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Tasks Tile                                                              */
/* -------------------------------------------------------------------------- */

export function TasksTile({ plans }: { readonly plans: readonly Plan[] }) {
  const { allTasks, previewTasks } = React.useMemo(() => {
    const items: Array<{ readonly plan: Plan; readonly task: Task }> = [];
    for (const plan of plans) {
      for (const task of Object.values(plan.tasks)) {
        items.push({ plan, task });
      }
    }

    const openItems = items
      .filter((item) => item.task.status !== "Done")
      .toSorted((itemA, itemB) => {
        const statusDiff =
          statusRank(itemB.task.status) - statusRank(itemA.task.status);
        if (statusDiff !== 0) {
          return statusDiff;
        }

        const priorityDiff =
          priorityRank(itemB.task.priority) - priorityRank(itemA.task.priority);
        if (priorityDiff !== 0) {
          return priorityDiff;
        }

        return itemA.task.name.localeCompare(itemB.task.name);
      });

    return {
      allTasks: items,
      previewTasks: openItems.slice(0, 5),
    };
  }, [plans]);

  const activeCount = allTasks.filter(
    (item) => item.task.status === "Active",
  ).length;
  const todoCount = allTasks.filter(
    (item) => item.task.status === "Todo",
  ).length;
  const doneCount = allTasks.filter(
    (item) => item.task.status === "Done",
  ).length;

  return (
    <section className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Tasks · {activeCount} active
          </span>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Up Next
          </h2>
        </div>

        <Wouter.Link
          href="/plans"
          className="font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          Open plans
        </Wouter.Link>
      </div>

      {previewTasks.length === 0 ? (
        <div className="mt-5 flex flex-1 items-center border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            {allTasks.length === 0
              ? "Tasks from your retirement plans will surface here by status and priority."
              : "All current tasks are marked done. Add a new task or start another plan."}
          </p>
        </div>
      ) : (
        <ul className="mt-4 flex flex-1 flex-col divide-y divide-brand-base/15 border-t border-brand-base/15">
          {previewTasks.map(({ plan, task }) => (
            <li key={`${plan.id}-${task.id}`}>
              <Wouter.Link
                href={`/plans?plan=${plan.id}&task=${task.id}`}
                className="group flex items-start justify-between gap-3 py-2.5 transition-colors hover:bg-brand-surface/40"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${
                      task.status === "Active"
                        ? "bg-brand-primary"
                        : "border border-brand-base/40 bg-transparent"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-brand-text group-hover:text-brand-primary">
                      {task.name}
                    </p>
                    <p className="mt-0.5 truncate font-roboto-mono text-[10px] text-brand-text-light">
                      {plan.name} · {task.stage}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 font-roboto-mono text-[10px] ${
                    task.priority === "High"
                      ? "text-brand-accent"
                      : "text-brand-text-light"
                  }`}
                >
                  {task.status === "Active" ? "Active" : task.priority}
                </span>
              </Wouter.Link>
            </li>
          ))}
        </ul>
      )}

      {/* Compact task counters */}
      <dl className="mt-4 grid grid-cols-3 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/25 bg-brand-surface/35 font-roboto-mono text-[10px]">
        <div className="px-2.5 py-2">
          <dt className="text-brand-text-light uppercase">Active</dt>
          <dd className="mt-0.5 text-xs font-medium text-brand-primary">
            {activeCount}
          </dd>
        </div>
        <div className="px-2.5 py-2">
          <dt className="text-brand-text-light uppercase">Todo</dt>
          <dd className="mt-0.5 text-xs font-medium text-brand-text">
            {todoCount}
          </dd>
        </div>
        <div className="px-2.5 py-2">
          <dt className="text-brand-text-light uppercase">Done</dt>
          <dd className="mt-0.5 text-xs font-medium text-brand-text-muted">
            {doneCount}
          </dd>
        </div>
      </dl>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Top Matches Tile                                                        */
/* -------------------------------------------------------------------------- */

export function MatchesTile({
  hasCriteria,
  topMatches,
}: {
  readonly hasCriteria: boolean;
  readonly topMatches: readonly MatchScore[];
}) {
  const [currency] = useCurrency();

  return (
    <section className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Matchmaker
          </span>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Top Destination Matches
          </h2>
        </div>

        <Wouter.Link
          href={hasCriteria ? "/matchmaker" : "/matchmaker/quiz"}
          className="font-roboto-mono text-[11px] text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          {hasCriteria ? "Full rankings" : "Take quiz"}
        </Wouter.Link>
      </div>

      {!hasCriteria || topMatches.length === 0 ? (
        <div className="mt-5 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Complete the matchmaker quiz to score all {COUNTRIES.length}{" "}
            retirement destinations against your budget, climate, tax, and
            community preferences.
          </p>
          <Wouter.Link
            href="/matchmaker/quiz"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.Sparkles className="size-3.5" />
            Start matchmaker quiz
          </Wouter.Link>
        </div>
      ) : (
        <ul className="mt-4 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
          {topMatches.slice(0, 3).map((entry, index) => (
            <li key={entry.country.id}>
              <article className="flex h-full flex-col border border-brand-base/20 bg-brand-surface-light">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
                  <Wouter.Link
                    href={`/explore/destinations/${entry.country.slug}`}
                    className="block size-full"
                  >
                    <img
                      loading="lazy"
                      src={`/images/countries/${entry.country.slug}/${entry.country.slug}.webp`}
                      alt={entry.country.name}
                      className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </Wouter.Link>
                  <div className="pointer-events-none absolute top-2 left-2 flex items-center gap-1">
                    <span className="rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-text">
                      #{index + 1}
                    </span>
                    <span className="rounded-full bg-brand-primary px-2 py-0.5 font-roboto-mono text-[10px] font-medium text-white">
                      {entry.score}%
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={`https://flagcdn.com/${entry.country.code}.svg`}
                      alt={entry.country.name}
                      className="size-4 shrink-0 rounded-full border border-brand-base/25 object-cover"
                    />
                    <Wouter.Link
                      href={`/explore/destinations/${entry.country.slug}`}
                      className="truncate text-xs font-semibold text-brand-text hover:text-brand-primary"
                    >
                      {entry.country.name}
                    </Wouter.Link>
                  </div>

                  <p className="mt-1 font-roboto-mono text-[10px] text-brand-text-light">
                    {formatFromUsd(
                      entry.country.expenditure.couple,
                      currency,
                      "Exact",
                    )}
                    /mo couple
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-3 font-roboto-mono text-[10px]">
                    <Wouter.Link
                      href={`/explore/destinations/${entry.country.slug}`}
                      className="text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
                    >
                      Guide
                    </Wouter.Link>
                    <Wouter.Link
                      href={`/plans?create=${entry.country.slug}`}
                      className="text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
                    >
                      + Plan
                    </Wouter.Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Match Persona Tile                                                      */
/* -------------------------------------------------------------------------- */

export function PersonaTile({
  criteria,
  hasCriteria,
}: {
  readonly criteria: MatchCriteria;
  readonly hasCriteria: boolean;
}) {
  const [currency] = useCurrency();

  const budgetValue = React.useMemo(() => {
    const slug = Option.getOrUndefined(criteria.budget);
    if (slug === undefined) return undefined;
    const allOptions = [...SINGLE_BUDGET_OPTIONS, ...COUPLE_BUDGET_OPTIONS];
    const match = allOptions.find((option) => option.slug === slug);
    return match === undefined
      ? slug
      : `Up to ${formatCurrency(match.max, currency, "Exact")}`;
  }, [criteria.budget, currency]);

  const cells: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
  }> = [
    {
      label: "Household",
      value: formatHousehold(Option.getOrUndefined(criteria.household)) ?? "—",
    },
    { label: "Budget", value: budgetValue ?? "—" },
    {
      label: "Climate",
      value: optionTitle(criteria.climate, OPTIONS_CLIMATE) ?? "—",
    },
    {
      label: "English",
      value: optionTitle(criteria.english, OPTIONS_ENGLISH) ?? "—",
    },
    {
      label: "Tax",
      value: optionTitle(criteria.tax, OPTIONS_TAX) ?? "—",
    },
    {
      label: "Timeline",
      value: optionTitle(criteria.timeline, OPTIONS_TIMELINE) ?? "—",
    },
  ];

  const regions = Option.getOrElse(criteria.continents, () => [])
    .map(
      (slug) =>
        OPTIONS_CONTINENTS.find((option) => option.slug === slug)?.title ??
        slug,
    )
    .slice(0, 3);

  const topPriorities = Option.getOrElse(criteria.priorities, () => [])
    .map(
      (slug) =>
        OPTIONS_PRIORITIES.find((option) => option.slug === slug)?.title ??
        slug,
    )
    .slice(0, 3);

  return (
    <section className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Persona
          </span>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Matchmaker Profile
          </h2>
        </div>

        <Wouter.Link
          href="/matchmaker/quiz"
          className="inline-flex items-center gap-1 font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          <Lucide.RotateCcw className="size-3" />
          {hasCriteria ? "Edit" : "Start"}
        </Wouter.Link>
      </div>

      {hasCriteria ? (
        <div className="mt-4 flex flex-1 flex-col gap-3.5">
          <dl className="grid grid-cols-2 border border-dashed border-brand-base/30 bg-brand-surface/35">
            {cells.map((cell, index) => {
              const isRight = index % 2 === 1;
              const isBottom = index >= 4;
              return (
                <div
                  key={cell.label}
                  className={`border-dashed border-brand-base/25 px-3 py-2 ${
                    isRight ? "" : "border-r"
                  } ${isBottom ? "" : "border-b"}`}
                >
                  <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                    {cell.label}
                  </dt>
                  <dd className="mt-0.5 truncate text-xs font-medium text-brand-text">
                    {cell.value}
                  </dd>
                </div>
              );
            })}
          </dl>

          {(regions.length > 0 || topPriorities.length > 0) && (
            <div className="flex flex-wrap gap-1.5">
              {regions.map((region) => (
                <span
                  key={region}
                  className="border border-brand-base/20 bg-brand-surface/60 px-2 py-0.5 font-roboto-mono text-[10px] text-brand-text-muted"
                >
                  {region}
                </span>
              ))}
              {topPriorities.map((priority) => (
                <span
                  key={priority}
                  className="border border-brand-primary/30 bg-brand-primary/5 px-2 py-0.5 font-roboto-mono text-[10px] text-brand-primary"
                >
                  {priority}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-5 flex flex-1 flex-col justify-between gap-3 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Your retirement persona captures household size, target monthly
            budget, climate, tax sensitivity, and timeline to personalize
            Explore and Matchmaker.
          </p>
          <Wouter.Link
            href="/matchmaker/quiz"
            className="font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4"
          >
            Build your persona →
          </Wouter.Link>
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Compare Tile                                                            */
/* -------------------------------------------------------------------------- */

export function CompareTile({
  topMatches,
  savedCountries,
}: {
  readonly topMatches: readonly MatchScore[];
  readonly savedCountries: readonly CountryT[];
}) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const [, setLocation] = Wouter.useLocation();

  const left = compare.selectedCountries[0];
  const right = compare.selectedCountries[1];

  const suggestedPairs = React.useMemo(() => {
    const pairs: Array<readonly [CountryT, CountryT]> = [];

    const firstSaved = savedCountries[0];
    const secondSaved = savedCountries[1];
    if (firstSaved !== undefined && secondSaved !== undefined) {
      pairs.push([firstSaved, secondSaved]);
    }

    const firstMatch = topMatches[0]?.country;
    const secondMatch = topMatches[1]?.country;
    if (
      firstMatch !== undefined &&
      secondMatch !== undefined &&
      pairs.every(
        ([itemA, itemB]) =>
          itemA.id !== firstMatch.id || itemB.id !== secondMatch.id,
      )
    ) {
      pairs.push([firstMatch, secondMatch]);
    }

    const fallbackSlugs: ReadonlyArray<readonly [string, string]> = [
      ["portugal", "spain"],
      ["thailand", "malaysia"],
    ];

    for (const [slugA, slugB] of fallbackSlugs) {
      const countryA = countryBySlug(slugA);
      const countryB = countryBySlug(slugB);
      if (countryA !== undefined && countryB !== undefined) {
        const isDuplicate = pairs.some(
          ([itemA, itemB]) =>
            (itemA.id === countryA.id && itemB.id === countryB.id) ||
            (itemA.id === countryB.id && itemB.id === countryA.id),
        );
        if (!isDuplicate) {
          pairs.push([countryA, countryB]);
        }
      }
    }

    return pairs.slice(0, 2);
  }, [savedCountries, topMatches]);

  function handleLaunchCompare(first: CountryT, second: CountryT) {
    compare.setCountryAtSlot(0, first);
    compare.setCountryAtSlot(1, second);
    setLocation("/compare");
  }

  return (
    <section className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Compare · {compare.selectedCountries.length}/2
          </span>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Head-to-Head
          </h2>
        </div>

        <Wouter.Link
          href="/compare"
          className="font-roboto-mono text-[11px] text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          Open compare
        </Wouter.Link>
      </div>

      {left !== undefined && right !== undefined && (
        <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
          <div className="grid grid-cols-2 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/30 bg-brand-surface/35">
            {[
              { country: left, dotClass: "bg-brand-primary" },
              { country: right, dotClass: "bg-brand-accent" },
            ].map(({ country, dotClass }) => (
              <div key={country.id} className="p-3">
                <div className="flex items-center gap-1.5">
                  <span className={`size-2 shrink-0 rounded-full ${dotClass}`} />
                  <span className="truncate text-xs font-semibold text-brand-text">
                    {country.name}
                  </span>
                </div>
                <p className="mt-1.5 font-roboto-mono text-xs text-brand-text">
                  {formatFromUsd(country.expenditure.couple, currency, "Exact")}
                  <span className="text-[10px] text-brand-text-light">/mo</span>
                </p>
                <p className="mt-1 font-roboto-mono text-[10px] text-brand-text-light">
                  Visa {country.ratings.visaEase.grade} · Health{" "}
                  {country.ratings.healthcareQuality.grade}
                </p>
              </div>
            ))}
          </div>

          <Wouter.Link
            href="/compare"
            className="inline-flex h-8 w-fit items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <span>View editorial comparison</span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </div>
      )}

      {left !== undefined && right === undefined && (
        <div className="mt-4 flex flex-1 flex-col justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <div>
            <div className="flex items-center gap-2">
              <img
                src={`https://flagcdn.com/${left.code}.svg`}
                alt={left.name}
                className="size-5 rounded-full border border-brand-base/25 object-cover"
              />
              <span className="text-sm font-medium text-brand-text">
                {left.name}
              </span>
              <span className="font-roboto-mono text-[10px] text-brand-text-light">
                queued
              </span>
            </div>
            <p className="mt-2 text-xs text-brand-text-muted">
              Select a second destination to compare living costs, visas, taxes,
              and trade-offs side by side.
            </p>
          </div>
          <Wouter.Link
            href="/compare"
            className="font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4"
          >
            Pick second destination →
          </Wouter.Link>
        </div>
      )}

      {left === undefined && (
        <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Pit two destinations against each other across costs, healthcare,
            visas, and tax rules.
          </p>

          <ul className="flex flex-col gap-2">
            {suggestedPairs.map(([first, second]) => (
              <li key={`${first.id}-${second.id}`}>
                <button
                  type="button"
                  onClick={() => {
                    handleLaunchCompare(first, second);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 border border-brand-base/20 bg-brand-surface-light px-3 py-2 text-left transition-colors hover:border-brand-primary/60 hover:bg-brand-surface/50"
                >
                  <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-brand-text">
                    <img
                      src={`https://flagcdn.com/${first.code}.svg`}
                      alt={first.name}
                      className="size-3.5 shrink-0 rounded-full object-cover"
                    />
                    <span className="truncate">{first.name}</span>
                    <span className="font-roboto-mono text-[10px] text-brand-text-lighter">
                      vs
                    </span>
                    <img
                      src={`https://flagcdn.com/${second.code}.svg`}
                      alt={second.name}
                      className="size-3.5 shrink-0 rounded-full object-cover"
                    />
                    <span className="truncate">{second.name}</span>
                  </span>
                  <Lucide.ArrowRight className="size-3.5 shrink-0 text-brand-primary" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Saved Shortlist Tile                                                    */
/* -------------------------------------------------------------------------- */

export function SavedTile({
  saved,
  savedCountries,
}: {
  readonly saved: Profile["saved"];
  readonly savedCountries: readonly CountryT[];
}) {
  const { savedSpecialists, savedResources } = React.useMemo(() => {
    const specialists: SpecialistT[] = [];
    const resources: ResourceT[] = [];

    for (const [id, entry] of Object.entries(saved)) {
      if (entry.kind === "Specialist") {
        const match = SPECIALIST_BY_ID.get(id);
        if (match !== undefined) specialists.push(match);
      } else if (entry.kind === "Resource") {
        const match = RESOURCE_BY_ID.get(id);
        if (match !== undefined) resources.push(match);
      }
    }

    return { savedSpecialists: specialists, savedResources: resources };
  }, [saved]);

  const totalSaved =
    savedCountries.length + savedSpecialists.length + savedResources.length;

  return (
    <section className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Saved · {totalSaved}
          </span>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Shortlist
          </h2>
        </div>

        <Wouter.Link
          href="/saved"
          className="font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          View all saved
        </Wouter.Link>
      </div>

      {totalSaved === 0 ? (
        <div className="mt-5 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Bookmark destinations, vetted specialists, and research guides while
            exploring to keep them handy here.
          </p>
          <Wouter.Link
            href="/explore"
            className="font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4"
          >
            Explore destinations & specialists →
          </Wouter.Link>
        </div>
      ) : (
        <div className="mt-4 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Saved Countries */}
          <div className="flex flex-col border border-dashed border-brand-base/25 bg-brand-surface/30 p-3">
            <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
              Destinations ({savedCountries.length})
            </span>
            {savedCountries.length === 0 ? (
              <p className="mt-2 text-[11px] text-brand-text-light">
                None saved yet
              </p>
            ) : (
              <ul className="mt-2 flex flex-col gap-2">
                {savedCountries.slice(0, 3).map((country) => (
                  <li key={country.id}>
                    <Wouter.Link
                      href={`/explore/destinations/${country.slug}`}
                      className="flex items-center gap-2 text-xs font-medium text-brand-text hover:text-brand-primary"
                    >
                      <img
                        src={`https://flagcdn.com/${country.code}.svg`}
                        alt={country.name}
                        className="size-3.5 shrink-0 rounded-full object-cover"
                      />
                      <span className="truncate">{country.name}</span>
                    </Wouter.Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Saved Specialists */}
          <div className="flex flex-col border border-dashed border-brand-base/25 bg-brand-surface/30 p-3">
            <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
              Specialists ({savedSpecialists.length})
            </span>
            {savedSpecialists.length === 0 ? (
              <p className="mt-2 text-[11px] text-brand-text-light">
                None saved yet
              </p>
            ) : (
              <ul className="mt-2 flex flex-col gap-2">
                {savedSpecialists.slice(0, 3).map((specialist) => (
                  <li key={specialist.id}>
                    <Wouter.Link
                      href={`/explore/specialists/${specialist.slug}`}
                      className="block truncate text-xs font-medium text-brand-text hover:text-brand-primary"
                    >
                      {specialist.name}
                    </Wouter.Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Saved Resources */}
          <div className="flex flex-col border border-dashed border-brand-base/25 bg-brand-surface/30 p-3">
            <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
              Resources ({savedResources.length})
            </span>
            {savedResources.length === 0 ? (
              <p className="mt-2 text-[11px] text-brand-text-light">
                None saved yet
              </p>
            ) : (
              <ul className="mt-2 flex flex-col gap-2">
                {savedResources.slice(0, 3).map((resource) => (
                  <li key={resource.id}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1 text-xs font-medium text-brand-text hover:text-brand-primary"
                    >
                      <span className="truncate">{resource.title}</span>
                      <Lucide.ArrowUpRight className="size-3 shrink-0 text-brand-text-light" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
