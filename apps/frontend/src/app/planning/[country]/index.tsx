import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Hero, Metrics, Workflow } from "./sections";
import type { CountryT } from "#/types/country";
import type { CountryPlanTasksT, PlanTaskItemT } from "#/types/planning";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import PLAN_TASKS from "#/data/plan_tasks.json" with { type: "json" };
import { Footer } from "#/components/footer";
import { GlobalNavbar } from "#/components/global-navbar";
import { InPageNav, type NavItem } from "#/components/in-page-nav";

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

  const navItems: readonly NavItem[] = React.useMemo(() => {
    if (!country) return [];
    return [
      { label: "Overview", href: "#overview" },
      { label: "Key Benchmarks", href: "#benchmarks" },
      { label: "Milestones", href: "#roadmap" },
      {
        label: `Explore ${country.name}`,
        href: `/country/${country.slug}`,
        side: "right",
      },
      { label: "All Destinations", href: "/explore", side: "right" },
    ];
  }, [country]);

  // Fallback for invalid country slug
  if (!country) {
    return (
      <div className="flex min-h-screen flex-col bg-brand-surface">
        <GlobalNavbar />
        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
            <Lucide.Compass className="size-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
            Country roadmap not found
          </h1>
          <p className="mt-2 text-sm text-brand-text-muted">
            We couldn't find a planning roadmap for "{slug}". Try selecting one
            of our featured destinations below.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Wouter.Link
              href="/planning/portugal"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-semibold text-brand-surface no-underline hover:bg-brand-primary-dark"
            >
              Portugal Roadmap
            </Wouter.Link>
            <Wouter.Link
              href="/planning/spain"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-semibold text-brand-surface no-underline hover:bg-brand-primary-dark"
            >
              Spain Roadmap
            </Wouter.Link>
            <Wouter.Link
              href="/explore"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-base/20 bg-brand-surface-light px-5 py-2.5 text-xs font-semibold text-brand-text no-underline hover:border-brand-primary"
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
    <div className="min-h-screen overflow-x-hidden bg-brand-surface text-brand-text">
      {/* Top Navigation */}
      <GlobalNavbar />
      <InPageNav items={navItems} variant="primary" />

      {/* 3 Core Sections following the Home page rhythm and theme */}
      <div className="h-12" />
      <Hero country={country} tasks={tasks} />

      <div className="h-16" />
      <Metrics country={country} />

      <div className="h-16 lg:h-24" />
      <Workflow country={country} tasks={tasks} />

      <div className="h-16 lg:h-24" />
      <Footer />
    </div>
  );
}
