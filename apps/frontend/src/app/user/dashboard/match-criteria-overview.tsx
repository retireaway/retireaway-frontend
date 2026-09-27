import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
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
  if (value === "single") return "Solo retiree (Just me)";
  if (value === "couple") return "Couple / with partner";
  if (value === "family") return "Family / with dependents";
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

function LifestyleCard({ criteria }: { readonly criteria: MatchCriteria }) {
  const continentTitles = (criteria.continents ?? [])
    .map((slug) => {
      const match = OPTIONS_CONTINENTS.find((opt) => opt.slug === slug);
      return match?.title ?? slug;
    })
    .filter((title): title is string => title.length > 0);

  const climateTitle =
    criteria.climate === undefined
      ? undefined
      : (OPTIONS_CLIMATE.find((opt) => opt.slug === criteria.climate)?.title ??
        criteria.climate);

  const settingTitle =
    criteria.setting === undefined
      ? undefined
      : (OPTIONS_SETTING.find((opt) => opt.slug === criteria.setting)?.title ??
        criteria.setting);

  const englishTitle =
    criteria.english === undefined
      ? undefined
      : (OPTIONS_ENGLISH.find((opt) => opt.slug === criteria.english)?.title ??
        criteria.english);

  const communityTitle =
    criteria.community === undefined
      ? undefined
      : (OPTIONS_COMMUNITY.find((opt) => opt.slug === criteria.community)
          ?.title ?? criteria.community);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-neutral-100 bg-neutral-50/60 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
        <Lucide.Compass className="size-4 text-neutral-700" />
        <span>Lifestyle & Location</span>
      </div>

      <div className="flex flex-col gap-2.5 pt-1 text-sm">
        {continentTitles.length > 0 && (
          <div>
            <span className="mb-1 block text-xs text-neutral-400">
              Target Continents
            </span>
            <div className="flex flex-wrap gap-1.5">
              {continentTitles.map((title) => (
                <span
                  key={title}
                  className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800"
                >
                  {title}
                </span>
              ))}
            </div>
          </div>
        )}

        {climateTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Climate:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {climateTitle}
            </span>
          </div>
        )}

        {settingTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Setting:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {settingTitle}
            </span>
          </div>
        )}

        {communityTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Expat Community:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {communityTitle}
            </span>
          </div>
        )}

        {englishTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">English Level:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {englishTitle}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function BudgetCard({ criteria }: { readonly criteria: MatchCriteria }) {
  const [currency] = useCurrency();

  const timelineTitle =
    criteria.timeline === undefined
      ? undefined
      : (OPTIONS_TIMELINE.find((opt) => opt.slug === criteria.timeline)
          ?.title ?? criteria.timeline);

  const taxTitle =
    criteria.tax === undefined
      ? undefined
      : (OPTIONS_TAX.find((opt) => opt.slug === criteria.tax)?.title ??
        criteria.tax);

  const budgetTitle = React.useMemo(() => {
    if (criteria.budget === undefined) return undefined;
    const allOptions = [...SINGLE_BUDGET_OPTIONS, ...COUPLE_BUDGET_OPTIONS];
    const match = allOptions.find((opt) => opt.slug === criteria.budget);
    if (match === undefined) return criteria.budget;
    return formatCurrency(match.max, currency, "Exact");
  }, [currency, criteria.budget]);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-neutral-100 bg-neutral-50/60 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
        <Lucide.BadgeDollarSign className="size-4 text-neutral-700" />
        <span>Budget & Readiness</span>
      </div>

      <div className="flex flex-col gap-2.5 pt-1 text-sm">
        {criteria.household !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-500">Household:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {formatHousehold(criteria.household)}
            </span>
          </div>
        )}

        {criteria.age !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Age Group:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {formatAge(criteria.age)}
            </span>
          </div>
        )}

        {budgetTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Target Budget:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {budgetTitle}
            </span>
          </div>
        )}

        {criteria.property !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Housing Intent:</span>
            <span className="text-xs font-semibold text-neutral-800 capitalize">
              {criteria.property === "rent" ? "Rent" : "Purchase property"}
            </span>
          </div>
        )}

        {taxTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Tax Preference:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {taxTitle}
            </span>
          </div>
        )}

        {timelineTitle !== undefined && (
          <div className="flex items-center justify-between border-t border-neutral-200/60 pt-2">
            <span className="text-xs text-neutral-500">Move Timeline:</span>
            <span className="text-xs font-semibold text-neutral-800">
              {timelineTitle}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function PrioritiesCard({ criteria }: { readonly criteria: MatchCriteria }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-neutral-100 bg-neutral-50/60 p-4 md:col-span-2 lg:col-span-1">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
        <Lucide.Star className="size-4 text-neutral-700" />
        <span>Priorities & Rules</span>
      </div>

      <div className="flex flex-col gap-3 pt-1 text-sm">
        {criteria.priorityHighest !== undefined && (
          <div className="flex items-start gap-2 rounded-md border border-amber-200/60 bg-amber-50/70 p-2.5">
            <Lucide.Flame className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold tracking-wider text-amber-800 uppercase">
                Highest Priority
              </span>
              <span className="text-xs font-bold text-amber-950">
                {getPriorityTitle(criteria.priorityHighest)}
              </span>
            </div>
          </div>
        )}

        {criteria.priorityLowest !== undefined && (
          <div className="flex items-start gap-2 rounded-md border border-neutral-200 bg-neutral-100/70 p-2.5">
            <Lucide.ArrowDown className="mt-0.5 size-4 shrink-0 text-neutral-500" />
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Lowest Priority
              </span>
              <span className="text-xs font-medium text-neutral-700">
                {getPriorityTitle(criteria.priorityLowest)}
              </span>
            </div>
          </div>
        )}

        {criteria.priorities !== undefined &&
          criteria.priorities.length > 0 && (
            <div>
              <span className="mb-1 block text-xs text-neutral-400">
                Key Pillars
              </span>
              <div className="flex flex-wrap gap-1.5">
                {criteria.priorities.map((slug) => (
                  <span
                    key={slug}
                    className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-xs font-medium text-neutral-700"
                  >
                    {getPriorityTitle(slug)}
                  </span>
                ))}
              </div>
            </div>
          )}

        {criteria.disqualifiers !== undefined &&
          criteria.disqualifiers.length > 0 && (
            <div className="border-t border-neutral-200/60 pt-2">
              <span className="mb-1.5 flex items-center gap-1 text-xs font-medium text-rose-500">
                <Lucide.Ban className="size-3" /> Dealbreakers
              </span>
              <div className="flex flex-wrap gap-1.5">
                {criteria.disqualifiers.map((slug) => (
                  <span
                    key={slug}
                    className="inline-flex items-center rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700"
                  >
                    {getDisqualifierTitle(slug)}
                  </span>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}

export function MatchCriteriaOverview({
  criteria,
  className = "",
}: MatchCriteriaOverviewProps) {
  return (
    <section
      className={`rounded-xl border border-neutral-200 bg-white p-6 shadow-xs ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-neutral-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-neutral-900 text-white">
              <Lucide.SlidersHorizontal className="size-4" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-neutral-900">
              Your Match Criteria
            </h2>
          </div>
          <p className="mt-1 text-sm text-neutral-500">
            Preferences and requirements guiding your country recommendations
          </p>
        </div>

        <Wouter.Link href="/matcher">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-900">
            <Lucide.RotateCcw className="size-3.5" />
            <span>Retake Quiz</span>
          </div>
        </Wouter.Link>
      </div>

      {/* Grid of criteria sections */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <LifestyleCard criteria={criteria} />
        <BudgetCard criteria={criteria} />
        <PrioritiesCard criteria={criteria} />
      </div>
    </section>
  );
}
