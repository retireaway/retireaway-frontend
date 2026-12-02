import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { BentoGrid } from "#/components/ui/bento-grid";
import { buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { ProgressBar } from "#/components/ui/progress-bar";
import { Eyebrow } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { useSession } from "#/lib/contexts/session-context";

const PREVIEW_MATCHES = [
  { name: "Portugal", code: "pt", score: "94%" },
  { name: "Spain", code: "es", score: "89%" },
  { name: "Greece", code: "gr", score: "85%" },
] as const;

const WITHOUT_ITEMS = [
  "Destination research scattered across bookmarks, notes, and outdated forums",
  "Cost estimates disconnected from local inflation, currency rates, and tax rules",
  "Visa requirements, healthcare steps, and deadlines tracked in separate spreadsheets",
  "Unclear which local advisers to trust or what step to take next",
] as const;

const WITH_ITEMS = [
  "62 structured destination guides and head-to-head comparisons in one place",
  "Live multi-currency 30-year cost projections alongside visa and tax snapshots",
  "4-stage retirement plans with prioritised tasks connected to vetted specialists",
  "One calm workspace showing your progress, persona, shortlist, and next task",
] as const;

function WorkspacePlansAndTasksRow() {
  return (
    <BentoGrid.Row>
      <BentoGrid.Cell className="p-5 lg:col-span-7">
        <Eyebrow>Active Plans</Eyebrow>
        <div className="mt-3 divide-y divide-brand-base/15 border-t border-brand-base/15">
          <div className="py-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-brand-text">
                Portugal 2027 · Stage: Prepare
              </span>
              <span className="font-roboto-mono text-brand-primary">44%</span>
            </div>
            <ProgressBar percent={44} className="mt-2" />
          </div>
          <div className="py-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-brand-text">
                Spain Exploratory · Stage: Define
              </span>
              <span className="font-roboto-mono text-brand-text-muted">
                18%
              </span>
            </div>
            <ProgressBar percent={18} className="mt-2" />
          </div>
        </div>
      </BentoGrid.Cell>

      <BentoGrid.Cell className="p-5 lg:col-span-5">
        <Eyebrow>Up Next Tasks</Eyebrow>
        <ul className="mt-3 divide-y divide-brand-base/15 border-t border-brand-base/15 text-xs">
          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="flex items-center gap-2 text-brand-text">
              <span className="size-2 rounded-full bg-brand-primary" />
              Request criminal record check
            </span>
            <span className="font-roboto-mono text-[10px] text-brand-primary">
              Active
            </span>
          </li>
          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="flex items-center gap-2 text-brand-text-muted">
              <span className="size-2 rounded-full border border-brand-base/40" />
              Compare private health plans
            </span>
            <span className="font-roboto-mono text-[10px] text-brand-accent">
              High
            </span>
          </li>
          <li className="flex items-center justify-between gap-2 py-2.5">
            <span className="flex items-center gap-2 text-brand-text-muted">
              <span className="size-2 rounded-full border border-brand-base/40" />
              Book intro call with tax adviser
            </span>
            <span className="font-roboto-mono text-[10px] text-brand-text-light">
              Moderate
            </span>
          </li>
        </ul>
      </BentoGrid.Cell>
    </BentoGrid.Row>
  );
}

function WorkspaceMatchesAndCompareRow() {
  return (
    <BentoGrid.Row>
      <BentoGrid.Cell className="p-5 lg:col-span-7">
        <Eyebrow>Top Matches &amp; Persona</Eyebrow>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {PREVIEW_MATCHES.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between border border-brand-base/20 bg-brand-surface/40 px-3 py-2.5"
            >
              <span className="flex items-center gap-2 text-xs font-medium text-brand-text">
                <Flag code={item.code} label={item.name} size="xs" />
                <span>{item.name}</span>
              </span>
              <span className="font-roboto-mono text-[11px] font-medium text-brand-primary">
                {item.score}
              </span>
            </div>
          ))}
        </div>
      </BentoGrid.Cell>

      <BentoGrid.Cell className="p-5 lg:col-span-5">
        <Eyebrow>Head-to-Head &amp; Shortlist</Eyebrow>
        <MetricGrid.Root className="mt-3 grid-cols-2">
          <MetricGrid.Cell className="border-r px-3 py-2.5">
            <MetricGrid.Label className="text-brand-primary">
              Portugal
            </MetricGrid.Label>
            <MetricGrid.Value className="text-xs">$2,850/mo</MetricGrid.Value>
            <span className="font-roboto-mono text-[10px] text-brand-text-light">
              Visa A · Health A
            </span>
          </MetricGrid.Cell>
          <MetricGrid.Cell className="px-3 py-2.5">
            <MetricGrid.Label className="text-brand-accent">
              Spain
            </MetricGrid.Label>
            <MetricGrid.Value className="text-xs">$3,100/mo</MetricGrid.Value>
            <span className="font-roboto-mono text-[10px] text-brand-text-light">
              Visa B · Health A
            </span>
          </MetricGrid.Cell>
        </MetricGrid.Root>
      </BentoGrid.Cell>
    </BentoGrid.Row>
  );
}

export function WorkspacePreviewSection() {
  const session = useSession();
  const isSignedIn = session.tag === "Authenticated";
  const workspaceHref = isSignedIn
    ? paths.workspace.getHref()
    : paths.auth.login.getHref();

  return (
    <section
      id="workspace-preview"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 bg-brand-surface/35 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Inside Your Workspace</Eyebrow>
            <h2 className="mt-1.5 max-w-xl text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              One command center for plans, tasks, matches &amp; shortlist
            </h2>
          </div>

          <Wouter.Link
            href={workspaceHref}
            className={buttonVariants({
              variant: "inlinePrimary",
              size: "inline",
            })}
          >
            <span>
              {isSignedIn ? "Go to your workspace" : "Create your workspace"}
            </span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </div>

        <BentoGrid.Root className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-brand-base/30 bg-brand-surface/50 px-4 py-2.5 font-roboto-mono text-[10px] text-brand-text-light">
            <span className="inline-flex items-center gap-1.5 font-medium text-brand-text">
              <Lucide.Birdhouse className="size-3.5 stroke-brand-primary" />
              Workspace · Live Overview
            </span>
            <span>Plans · Up Next · Matchmaker · Compare · Saved</span>
          </div>
          <WorkspacePlansAndTasksRow />
          <WorkspaceMatchesAndCompareRow />
        </BentoGrid.Root>
      </div>
    </section>
  );
}

function ConnectedWorkspaceColumn({
  isSignedIn,
}: {
  readonly isSignedIn: boolean;
}) {
  const startHref = isSignedIn
    ? paths.workspace.getHref()
    : paths.auth.login.getHref();

  return (
    <div className="flex flex-col border border-brand-primary bg-brand-primary p-6 text-brand-surface sm:p-8">
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-surface/65 uppercase">
        With RetireAway
      </span>
      <h3 className="mt-1.5 text-xl font-medium tracking-tight text-brand-surface">
        One connected workspace
      </h3>

      <ul className="mt-6 flex flex-1 flex-col gap-4">
        {WITH_ITEMS.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-brand-surface/15 text-brand-surface">
              <Lucide.Check className="size-3" />
            </span>
            <span className="text-xs leading-relaxed text-brand-surface/90 sm:text-sm">
              {item}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8 border-t border-brand-surface/15 pt-5">
        <Wouter.Link
          href={startHref}
          className={buttonVariants({
            variant: "inverse",
            size: "md",
            className: "h-10 gap-2 px-5",
          })}
        >
          <span>{isSignedIn ? "Open workspace" : "Start your plan"}</span>
          <Lucide.ArrowRight className="size-3.5" />
        </Wouter.Link>
      </div>
    </div>
  );
}

export function WhyRetireAwaySection() {
  const session = useSession();

  return (
    <section
      id="why"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Eyebrow>Why RetireAway</Eyebrow>
          <h2 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            From scattered tabs to one organised plan
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Retirement planning spans months of research, financial checks, and
            paperwork. RetireAway connects every piece in one workspace.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col border border-brand-base/20 bg-brand-surface/50 p-6 sm:p-8">
            <Eyebrow>Without RetireAway</Eyebrow>
            <h3 className="mt-1.5 text-xl font-medium tracking-tight text-brand-text-muted">
              Scattered planning
            </h3>

            <ul className="mt-6 flex flex-col gap-4">
              {WITHOUT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border border-brand-base/20 bg-brand-surface-light text-brand-text-light">
                    <Lucide.X className="size-3" />
                  </span>
                  <span className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ConnectedWorkspaceColumn
            isSignedIn={session.tag === "Authenticated"}
          />
        </div>
      </div>
    </section>
  );
}
