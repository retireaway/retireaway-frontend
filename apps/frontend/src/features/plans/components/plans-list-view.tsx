import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import { Button } from "#/components/ui/button";
import { EmptyState } from "#/components/ui/empty-state";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { findCountryById } from "#/data/catalog";
import type { Plan } from "#/types/workspace";
import { sortByCreatedAtDescending } from "#/utils/plan-stages";

function PlanListEntry({
  plan,
  onOpenPlan,
}: {
  readonly plan: Plan;
  readonly onOpenPlan: (planId: string) => void;
}) {
  const country = Option.getOrUndefined(findCountryById(plan.country));
  const allTasks = Object.values(plan.tasks);
  const doneCount = allTasks.filter((task) => task.status === "Done").length;
  const remainingCount = allTasks.length - doneCount;

  return (
    <button
      type="button"
      onClick={() => {
        onOpenPlan(plan.id);
      }}
      className="group flex w-full cursor-pointer items-center gap-4 border-b border-brand-base/20 py-4 text-left transition-colors hover:bg-brand-surface/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
    >
      {country === undefined ? (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand-base/25 bg-brand-surface font-roboto-mono text-[10px] text-brand-text-muted">
          --
        </span>
      ) : (
        <Flag code={country.code} label={country.name} size="lg" />
      )}

      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium tracking-tight text-brand-text group-hover:text-brand-primary">
          {plan.name}
        </div>
        {country !== undefined && (
          <div className="mt-0.5 font-roboto-mono text-[11px] text-brand-text-light">
            {country.name}
          </div>
        )}
      </div>

      <span className="shrink-0 font-roboto-mono text-[11px] text-brand-text-muted">
        {doneCount} done
        <span className="mx-1.5 text-brand-text-lighter">·</span>
        {remainingCount} left
      </span>

      <Lucide.ChevronRight className="size-4 shrink-0 text-brand-text-lighter transition-transform group-hover:translate-x-0.5 group-hover:text-brand-text-muted" />
    </button>
  );
}

export function PlansListView({
  plans,
  onOpenPlan,
  onCreatePlan,
}: {
  readonly plans: readonly Plan[];
  readonly onOpenPlan: (planId: string) => void;
  readonly onCreatePlan: () => void;
}) {
  const sortedPlans = [...plans].toSorted(sortByCreatedAtDescending);

  return (
    <div>
      <PageHeader.Root className="border-b-0 pb-0">
        <PageHeader.Heading>
          <PageHeader.Title>My Plans</PageHeader.Title>
          <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
            {sortedPlans.length === 0
              ? "Start a destination checklist to organize your move."
              : `${String(sortedPlans.length)} active ${sortedPlans.length === 1 ? "plan" : "plans"}`}
          </PageHeader.Description>
        </PageHeader.Heading>
        <PageHeader.Actions>
          <Button variant="primary" onClick={onCreatePlan}>
            <Lucide.Plus className="size-3.5" />
            New Plan
          </Button>
        </PageHeader.Actions>
      </PageHeader.Root>

      <div className="mt-8">
        {sortedPlans.length === 0 ? (
          <EmptyState.Root>
            <EmptyState.Title>No retirement plans yet</EmptyState.Title>
            <EmptyState.Description>
              Pick a destination country to generate a 34-step checklist grouped
              into Define, Prepare, Move, and Settle.
            </EmptyState.Description>
            <EmptyState.Actions>
              <Button variant="primary" onClick={onCreatePlan}>
                <Lucide.Plus className="size-3.5" />
                Create your first plan
              </Button>
            </EmptyState.Actions>
          </EmptyState.Root>
        ) : (
          <div className="flex flex-col">
            {sortedPlans.map((plan) => (
              <PlanListEntry
                key={plan.id}
                plan={plan}
                onOpenPlan={onOpenPlan}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
