import * as React from "react";
import * as Wouter from "wouter";
import {
  Hero,
  Metrics,
  WorkflowTeaser,
  Pitfalls,
  Stages,
  Specialists,
  WaitlistCta,
  CountrySwitcher,
} from "./sections";
import type { CountryT } from "#/types/country";
import type { CountryPlanTasksT, PlanTaskItemT } from "#/types/planning";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import PLAN_TASKS from "#/data/plan_tasks.json" with { type: "json" };
import { Footer } from "#/components/footer";
import { GlobalNavbar } from "#/components/global-navbar";

export function Planning() {
  const { country: slug } = Wouter.useParams();

  const country: CountryT | undefined = React.useMemo(() => {
    if (slug === undefined) return undefined;
    return (COUNTRIES as CountryT[]).find(
      (c) => c.slug.toLowerCase() === slug.toLowerCase(),
    );
  }, [slug]);

  const tasks: readonly PlanTaskItemT[] = React.useMemo(() => {
    if (!country) return [];
    const entry = (PLAN_TASKS as CountryPlanTasksT[]).find(
      (p) => p.country.slug.toLowerCase() === country.slug.toLowerCase(),
    );
    return entry?.tasks ?? [];
  }, [country]);

  // Fallback for invalid country slug
  if (!country) {
    return (
      <div className="flex min-h-screen flex-col bg-brand-surface">
        <GlobalNavbar />
        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-4 text-center">
          <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-brand-primary/10 text-2xl font-bold text-brand-primary">
            🌍
          </div>
          <h1 className="text-2xl font-bold text-brand-text sm:text-3xl">
            Country roadmap not found
          </h1>
          <p className="mt-2 text-sm text-brand-text-muted">
            We couldn't find a planning roadmap for "{slug}". Try selecting one
            of our featured destinations.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Wouter.Link
              href="/planning/portugal"
              className="rounded-full bg-brand-primary px-5 py-2.5 text-xs font-semibold text-white no-underline hover:bg-brand-primary-dark"
            >
              Portugal Roadmap →
            </Wouter.Link>
            <Wouter.Link
              href="/planning/spain"
              className="rounded-full bg-brand-primary px-5 py-2.5 text-xs font-semibold text-white no-underline hover:bg-brand-primary-dark"
            >
              Spain Roadmap →
            </Wouter.Link>
            <Wouter.Link
              href="/explore"
              className="rounded-full border border-brand-base/20 bg-white px-5 py-2.5 text-xs font-semibold text-brand-text no-underline hover:bg-stone-50"
            >
              All Destinations
            </Wouter.Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface font-sans text-brand-text">
      {/* Top Navigation */}
      <GlobalNavbar />

      {/* Hero with Email Capture & Social Proof */}
      <Hero country={country} tasks={tasks} />

      {/* Metrics Bar */}
      <Metrics country={country} />

      {/* Interactive Workflow Sneak Peek with 6 Tailored Tasks */}
      <WorkflowTeaser country={country} tasks={tasks} />

      {/* Avoidable Relocation Traps & Pitfalls */}
      <Pitfalls country={country} />

      {/* The 5-Stage Journey Breakdown */}
      <Stages country={country} />

      {/* Vetted Specialist Network Preview */}
      <Specialists country={country} />

      {/* Bottom Conversion CTA with Timeline Survey */}
      <WaitlistCta country={country} />

      {/* Alternative Country Roadmaps Switcher */}
      <CountrySwitcher currentCountry={country} />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
