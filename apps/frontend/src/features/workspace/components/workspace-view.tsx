import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { BentoGrid } from "#/components/ui/bento-grid";
import { buttonVariants } from "#/components/ui/button";
import { PageHeader } from "#/components/ui/page-header";
import { WORKSPACE_MATCHES_PREVIEW_COUNT_MAX } from "#/config/constants";
import { paths } from "#/config/paths";
import { findCountryById, getAllCountries } from "#/data/catalog";
import {
  CompareBentoTile,
  SavedBentoTile,
} from "#/features/workspace/components/compare-and-saved-tiles";
import {
  MatchesBentoTile,
  PersonaBentoTile,
} from "#/features/workspace/components/matches-and-persona-tiles";
import {
  PlansBentoTile,
  TasksBentoTile,
} from "#/features/workspace/components/plans-and-tasks-tiles";
import { useMatcher } from "#/lib/contexts/matcher-context";
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import type { Profile } from "#/types/profile";
import type { Plan } from "#/types/workspace";
import {
  hasAnyMatchCriteria,
  rankCountriesByCriteria,
} from "#/utils/matcher";

function resolveSavedCountries(saved: Profile["saved"]): readonly CountryT[] {
  const countries: CountryT[] = [];
  for (const [id, entry] of Object.entries(saved)) {
    if (entry.kind !== "Country") {
      continue;
    }

    const matched = Option.getOrUndefined(findCountryById(id));
    if (matched !== undefined) {
      countries.push(matched);
    }
  }

  return countries;
}

function countOpenTasks(plans: readonly Plan[]): number {
  let openTasksCount = 0;
  for (const plan of plans) {
    for (const task of Object.values(plan.tasks)) {
      if (task.status !== "Done") {
        openTasksCount += 1;
      }
    }
  }

  return openTasksCount;
}

function WorkspacePageHeader({
  profileName,
  plans,
  savedTotal,
}: {
  readonly profileName: string;
  readonly plans: readonly Plan[];
  readonly savedTotal: number;
}) {
  const openTasksCount = countOpenTasks(plans);
  const firstName = profileName.trim().split(/\s+/v, 1)[0] ?? profileName;

  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Eyebrow>Retirement Command Center</PageHeader.Eyebrow>
        <PageHeader.Title className="mt-1.5">
          Welcome back, {firstName}
        </PageHeader.Title>
        <PageHeader.Description className="mt-2 font-roboto-mono text-xs">
          {plans.length} {plans.length === 1 ? "plan" : "plans"} ·{" "}
          {openTasksCount} open {openTasksCount === 1 ? "task" : "tasks"} ·{" "}
          {savedTotal} saved
        </PageHeader.Description>
      </PageHeader.Heading>

      <PageHeader.Actions>
        <Wouter.Link
          href={paths.explore.hub.getHref()}
          className={buttonVariants({
            variant: "outlineSquare",
            size: "md",
          })}
        >
          <Lucide.Telescope className="size-3.5" />
          Explore
        </Wouter.Link>

        <Wouter.Link
          href={paths.plans.getHref({ openCreateEmpty: true })}
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          <Lucide.Plus className="size-3.5" />
          New plan
        </Wouter.Link>
      </PageHeader.Actions>
    </PageHeader.Root>
  );
}

type WorkspaceBentoSectionsProps = {
  readonly plans: readonly Plan[];
  readonly criteria: MatchCriteria;
  readonly hasCriteria: boolean;
  readonly topMatches: readonly MatchScore[];
  readonly saved: Profile["saved"];
  readonly savedCountries: readonly CountryT[];
};

function WorkspaceBentoSections({
  plans,
  criteria,
  hasCriteria,
  topMatches,
  saved,
  savedCountries,
}: WorkspaceBentoSectionsProps) {
  return (
    <BentoGrid.Root className="mt-8">
      <BentoGrid.Row>
        <BentoGrid.Cell className="lg:col-span-7">
          <PlansBentoTile plans={plans} />
        </BentoGrid.Cell>
        <BentoGrid.Cell className="lg:col-span-5">
          <TasksBentoTile plans={plans} />
        </BentoGrid.Cell>
      </BentoGrid.Row>

      <BentoGrid.Row>
        <BentoGrid.Cell className="lg:col-span-7">
          <MatchesBentoTile
            hasCriteria={hasCriteria}
            topMatches={topMatches}
          />
        </BentoGrid.Cell>
        <BentoGrid.Cell className="lg:col-span-5">
          <PersonaBentoTile criteria={criteria} hasCriteria={hasCriteria} />
        </BentoGrid.Cell>
      </BentoGrid.Row>

      <BentoGrid.Row>
        <BentoGrid.Cell className="lg:col-span-5">
          <CompareBentoTile
            topMatches={topMatches}
            savedCountries={savedCountries}
          />
        </BentoGrid.Cell>
        <BentoGrid.Cell className="lg:col-span-7">
          <SavedBentoTile saved={saved} savedCountries={savedCountries} />
        </BentoGrid.Cell>
      </BentoGrid.Row>
    </BentoGrid.Root>
  );
}

export function WorkspaceView({ profile }: { readonly profile: Profile }) {
  const [criteria] = useMatcher();
  const plans = React.useMemo(
    () => Object.values(profile.plans),
    [profile.plans],
  );
  const hasCriteria = hasAnyMatchCriteria(criteria);

  const topMatches = React.useMemo(
    () =>
      hasCriteria
        ? rankCountriesByCriteria(getAllCountries(), criteria).slice(
            0,
            WORKSPACE_MATCHES_PREVIEW_COUNT_MAX,
          )
        : [],
    [criteria, hasCriteria],
  );

  const savedCountries = React.useMemo(
    () => resolveSavedCountries(profile.saved),
    [profile.saved],
  );

  return (
    <AppFrame
      activeSection="Workspace"
      crumbs={[{ label: "Workspace" }]}
      isWide
    >
      <WorkspacePageHeader
        profileName={profile.name}
        plans={plans}
        savedTotal={Object.keys(profile.saved).length}
      />

      <WorkspaceBentoSections
        plans={plans}
        criteria={criteria}
        hasCriteria={hasCriteria}
        topMatches={topMatches}
        saved={profile.saved}
        savedCountries={savedCountries}
      />
    </AppFrame>
  );
}
