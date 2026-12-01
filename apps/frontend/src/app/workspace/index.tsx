import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import {
  CompareTile,
  MatchesTile,
  PersonaTile,
  PlansTile,
  SavedTile,
  TasksTile,
} from "./bento-tiles";
import { countryById } from "#/app/plans/workspace-data";
import { AppFrame } from "#/components/app-frame";
import { RequireProfile } from "#/components/require-profile";
import { useMatcher } from "#/contexts/matcher";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import type { Profile } from "#/types/profile";
import { scoreCountryByCriteria } from "#/utils/matcher";

export function WorkspacePage() {
  return (
    <RequireProfile>
      {({ profile }) => <WorkspaceHome profile={profile} />}
    </RequireProfile>
  );
}

function WorkspaceHome({ profile }: { readonly profile: Profile }) {
  const [criteria] = useMatcher();

  const plans = React.useMemo(
    () => Object.values(profile.plans),
    [profile.plans],
  );

  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((value) => Option.isSome(value));

  const topMatches = React.useMemo(() => {
    if (!hasCriteria) {
      return [];
    }

    return (COUNTRIES as readonly CountryT[])
      .map((country) => scoreCountryByCriteria(country, criteria))
      .toSorted((entryA, entryB) => entryB.score - entryA.score)
      .slice(0, 3);
  }, [criteria, hasCriteria]);

  const savedCountries = React.useMemo(() => {
    const result: CountryT[] = [];
    for (const [id, entry] of Object.entries(profile.saved)) {
      if (entry.kind !== "Country") {
        continue;
      }

      const match = countryById(id);
      if (match !== undefined) {
        result.push(match);
      }
    }

    return result;
  }, [profile.saved]);

  const openTasksCount = React.useMemo(() => {
    let count = 0;
    for (const plan of plans) {
      for (const task of Object.values(plan.tasks)) {
        if (task.status !== "Done") {
          count += 1;
        }
      }
    }

    return count;
  }, [plans]);

  const firstName = profile.name.trim().split(/\s+/v, 1)[0] ?? profile.name;
  const savedTotal = Object.keys(profile.saved).length;

  return (
    <AppFrame activeSection="Workspace" crumbs={[{ label: "Workspace" }]} wide>
      {/* Greeting Header */}
      <header className="flex flex-col gap-4 border-b border-dashed border-brand-base/30 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Retirement Command Center
          </span>
          <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-2 font-roboto-mono text-xs text-brand-text-muted">
            {plans.length} {plans.length === 1 ? "plan" : "plans"} ·{" "}
            {openTasksCount} open {openTasksCount === 1 ? "task" : "tasks"} ·{" "}
            {savedTotal} saved
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Wouter.Link
            href="/explore"
            className="inline-flex h-9 items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            <Lucide.Telescope className="size-3.5" />
            Explore
          </Wouter.Link>

          <Wouter.Link
            href="/plans?create="
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.Plus className="size-3.5" />
            New plan
          </Wouter.Link>
        </div>
      </header>

      {/* Architectural Dashed Bento Grid */}
      <div className="mt-8 border border-dashed border-brand-base/30 bg-brand-surface-light">
        {/* Row 1: Plans (7) + Tasks (5) */}
        <div className="grid grid-cols-1 border-b border-dashed border-brand-base/30 lg:grid-cols-12">
          <div className="border-b border-dashed border-brand-base/30 lg:col-span-7 lg:border-r lg:border-b-0">
            <PlansTile plans={plans} />
          </div>
          <div className="lg:col-span-5">
            <TasksTile plans={plans} />
          </div>
        </div>

        {/* Row 2: Top Matches (7) + Match Persona (5) */}
        <div className="grid grid-cols-1 border-b border-dashed border-brand-base/30 lg:grid-cols-12">
          <div className="border-b border-dashed border-brand-base/30 lg:col-span-7 lg:border-r lg:border-b-0">
            <MatchesTile hasCriteria={hasCriteria} topMatches={topMatches} />
          </div>
          <div className="lg:col-span-5">
            <PersonaTile criteria={criteria} hasCriteria={hasCriteria} />
          </div>
        </div>

        {/* Row 3: Compare (5) + Saved Shortlist (7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b border-dashed border-brand-base/30 lg:col-span-5 lg:border-r lg:border-b-0">
            <CompareTile
              topMatches={topMatches}
              savedCountries={savedCountries}
            />
          </div>
          <div className="lg:col-span-7">
            <SavedTile
              saved={profile.saved}
              savedCountries={savedCountries}
            />
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
