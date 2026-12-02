import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge, type BadgeProps } from "#/components/ui/badge";
import { MetricGrid } from "#/components/ui/metric-grid";
import { SectionHeader } from "#/components/ui/section-header";
import { paths } from "#/config/paths";
import {
  COUPLE_BUDGET_OPTIONS,
  findOptionTitle,
  OPTIONS_AGE,
  OPTIONS_CLIMATE,
  OPTIONS_COMMUNITY,
  OPTIONS_CONTINENTS,
  OPTIONS_DISQUALIFIERS,
  OPTIONS_ENGLISH,
  OPTIONS_HOUSEHOLD,
  OPTIONS_PRIORITIES,
  OPTIONS_SETTING,
  OPTIONS_TAX,
  OPTIONS_TIMELINE,
  SINGLE_BUDGET_OPTIONS,
  type QuizOption,
} from "#/data/matchmaker-options";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CurrencyT } from "#/types/currency";
import type { MatchCriteria } from "#/types/match-criteria";
import { formatCurrency } from "#/utils/currency";

type PersonaRow = {
  readonly label: string;
  readonly value: string;
};

function lookupOption<Slug extends string>(
  field: Option.Option<Slug>,
  options: ReadonlyArray<QuizOption<Slug>>,
): string | undefined {
  return Option.getOrUndefined(
    Option.map(field, (slug) => findOptionTitle(options, slug)),
  );
}

function formatBudgetCriteria(
  budget: MatchCriteria["budget"],
  currency: CurrencyT,
): string | undefined {
  return Option.getOrUndefined(
    Option.map(budget, (slug) => {
      const matched = [...SINGLE_BUDGET_OPTIONS, ...COUPLE_BUDGET_OPTIONS].find(
        (item) => item.slug === slug,
      );
      return matched === undefined
        ? slug
        : formatCurrency(matched.maxUsdMonthly, currency, "Exact");
    }),
  );
}

function buildPersonaRows(
  criteria: MatchCriteria,
  currency: CurrencyT,
): readonly PersonaRow[] {
  const candidates: ReadonlyArray<{
    readonly label: string;
    readonly value: string | undefined;
  }> = [
    {
      label: "Household",
      value: lookupOption(criteria.household, OPTIONS_HOUSEHOLD),
    },
    { label: "Age group", value: lookupOption(criteria.age, OPTIONS_AGE) },
    {
      label: "Target budget",
      value: formatBudgetCriteria(criteria.budget, currency),
    },
    {
      label: "Housing",
      value: Option.getOrUndefined(
        Option.map(criteria.property, (item) =>
          item === "rent" ? "Rent" : "Purchase",
        ),
      ),
    },
    {
      label: "Climate",
      value: lookupOption(criteria.climate, OPTIONS_CLIMATE),
    },
    {
      label: "Setting",
      value: lookupOption(criteria.setting, OPTIONS_SETTING),
    },
    {
      label: "Expat community",
      value: lookupOption(criteria.community, OPTIONS_COMMUNITY),
    },
    {
      label: "English level",
      value: lookupOption(criteria.english, OPTIONS_ENGLISH),
    },
    { label: "Tax preference", value: lookupOption(criteria.tax, OPTIONS_TAX) },
    {
      label: "Timeline",
      value: lookupOption(criteria.timeline, OPTIONS_TIMELINE),
    },
    {
      label: "Highest priority",
      value: lookupOption(criteria.priorityHighest, OPTIONS_PRIORITIES),
    },
    {
      label: "Lowest priority",
      value: lookupOption(criteria.priorityLowest, OPTIONS_PRIORITIES),
    },
  ];

  return candidates.filter(
    (entry): entry is PersonaRow =>
      entry.value !== undefined && entry.value.length > 0,
  );
}

function PersonaPillGroup({
  title,
  variant,
  labels,
}: {
  readonly title: string;
  readonly variant: BadgeProps["variant"];
  readonly labels: readonly string[];
}) {
  if (labels.length === 0) {
    return undefined;
  }

  return (
    <div>
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        {title}
      </span>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {labels.map((label) => (
          <Badge key={label} variant={variant}>
            {label}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function PersonaPillGroups({ criteria }: { readonly criteria: MatchCriteria }) {
  const regionLabels = Option.getOrElse(criteria.continents, () => []).map(
    (slug) => findOptionTitle(OPTIONS_CONTINENTS, slug),
  );
  const priorityLabels = Option.getOrElse(criteria.priorities, () => []).map(
    (slug) => findOptionTitle(OPTIONS_PRIORITIES, slug),
  );
  const disqualifierLabels = Option.getOrElse(
    criteria.disqualifiers,
    () => [],
  ).map((slug) => findOptionTitle(OPTIONS_DISQUALIFIERS, slug));

  return (
    <div className="mt-5 flex flex-col gap-4">
      <PersonaPillGroup
        title="Regions"
        variant="outlinePill"
        labels={regionLabels}
      />
      <PersonaPillGroup
        title="Key priorities"
        variant="outlinePillPrimary"
        labels={priorityLabels}
      />
      <PersonaPillGroup
        title="Dealbreakers"
        variant="outlinePillAccent"
        labels={disqualifierLabels}
      />
    </div>
  );
}

export function PersonaOverviewSection({
  criteria,
  className,
}: {
  readonly criteria: MatchCriteria;
  readonly className?: string | undefined;
}) {
  const [currency] = useCurrency();
  const rows = buildPersonaRows(criteria, currency);

  return (
    <section className={className}>
      <SectionHeader.Root className="border-t border-b-0 border-dashed border-brand-base/30 pt-8 pb-0">
        <SectionHeader.Heading>
          <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Matchmaker Persona
          </h2>
          <SectionHeader.Description className="mt-1 text-xs">
            Preferences guiding your destination rankings
          </SectionHeader.Description>
        </SectionHeader.Heading>
        <SectionHeader.Actions>
          <Wouter.Link
            href={paths.matchmaker.quiz.getHref()}
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
          >
            <Lucide.RotateCcw className="size-3" />
            Retake quiz
          </Wouter.Link>
        </SectionHeader.Actions>
      </SectionHeader.Root>

      {rows.length > 0 && (
        <MetricGrid.Root className="mt-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row) => (
            <MetricGrid.Cell key={row.label} className="border-r border-b">
              <MetricGrid.Label>{row.label}</MetricGrid.Label>
              <MetricGrid.Value className="font-sans">
                {row.value}
              </MetricGrid.Value>
            </MetricGrid.Cell>
          ))}
        </MetricGrid.Root>
      )}

      <PersonaPillGroups criteria={criteria} />
    </section>
  );
}
