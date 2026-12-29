import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { BentoGrid } from "#/components/ui/bento-grid";
import { buttonVariants } from "#/components/ui/button";
import { PageHeader } from "#/components/ui/page-header";
import { WORKSPACE_MATCHES_PREVIEW_COUNT_MAX } from "#/config/constants";
import { paths } from "#/config/paths";
import { getAllCountries } from "#/data/catalog";
import {
  MatchesBentoTile,
  PersonaBentoTile,
} from "#/features/workspace/components/matches-and-persona-tiles";
import { WorkspaceOverviewCards } from "#/features/workspace/components/workspace-overview-cards";
import { useMatcher } from "#/lib/contexts/matcher-context";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import type { Profile } from "#/types/profile";
import type { Plan } from "#/types/workspace";
import {
  hasAnyMatchCriteria,
  rankCountriesByCriteria,
} from "#/utils/matcher";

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
          href={paths.user.getHref()}
          className={buttonVariants({
            variant: "outlineSquare",
            size: "md",
          })}
        >
          <Lucide.User className="size-3.5" />
          Account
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
  readonly criteria: MatchCriteria;
  readonly hasCriteria: boolean;
  readonly topMatches: readonly MatchScore[];
};

function WorkspaceBentoSections({
  criteria,
  hasCriteria,
  topMatches,
}: WorkspaceBentoSectionsProps) {
  return (
    <BentoGrid.Root className="mt-8">
      <BentoGrid.Row>
        <BentoGrid.Cell className="lg:col-span-8">
          <MatchesBentoTile
            hasCriteria={hasCriteria}
            topMatches={topMatches}
          />
        </BentoGrid.Cell>
        <BentoGrid.Cell className="lg:col-span-4">
          <PersonaBentoTile criteria={criteria} hasCriteria={hasCriteria} />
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

      <WorkspaceOverviewCards plans={plans} saved={profile.saved} />

      <WorkspaceBentoSections
        criteria={criteria}
        hasCriteria={hasCriteria}
        topMatches={topMatches}
      />
    </AppFrame>
  );
}
