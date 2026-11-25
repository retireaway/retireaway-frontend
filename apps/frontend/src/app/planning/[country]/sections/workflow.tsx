import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import type { PlanTaskItemT } from "#/types/planning";

type WorkflowProps = {
  readonly country: CountryT;
  readonly tasks: readonly PlanTaskItemT[];
};

export function Workflow({ country, tasks }: WorkflowProps) {
  const [completed, setCompleted] = React.useState<ReadonlySet<number>>(
    () => new Set([0]),
  );

  function toggleTask(index: number) {
    setCompleted((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }

      return next;
    });
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (!(event.key === " " || event.key === "Enter")) {
      return;
    }

    event.preventDefault();
    toggleTask(index);
  }

  // Concise milestone tags per task position
  function getMilestoneCategory(index: number) {
    switch (index) {
      case 0: {
        return "Visa & Residency Route";
      }

      case 1: {
        return "Regions & Lifestyle";
      }

      case 2: {
        return "Scouting & Housing";
      }

      case 3: {
        return "Healthcare & Insurance";
      }

      case 4: {
        return "Tax & Financials";
      }

      default: {
        return "Civil Documents & Records";
      }
    }
  }

  const completedCount = completed.size;
  const totalCount = tasks.length;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section id="roadmap" className="mx-auto max-w-310 px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 lg:gap-8">
        <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-text lg:text-4xl">
          What it takes to retire in {country.name}
        </h2>

        <p className="max-w-120 text-base leading-relaxed text-brand-text-light lg:mt-2">
          Six essential milestones tailored for {country.name}. Mark off what
          you’ve completed and see the roadmap ahead.
        </p>
      </div>

      <div className="h-8 lg:h-10" />

      {/* Progress summary bar */}
      <div className="flex flex-col gap-2 rounded-xl border border-brand-base/10 bg-brand-surface-light p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
            <Lucide.CheckSquare className="size-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-brand-text">
              Roadmap Progress: {completedCount} of {totalCount} completed
            </div>
            <div className="text-xs text-brand-text-muted">
              Click any milestone to check or uncheck your progress
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-2 w-32 overflow-hidden rounded-full bg-brand-base/10 sm:w-48">
            <div
              className="h-full rounded-full bg-brand-primary transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-brand-primary">
            {progressPercent}%
          </span>
        </div>
      </div>

      <div className="h-6" />

      {/* Task Cards Grid */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-brand-base/10 bg-brand-base/10 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task, index) => {
          const isDone = completed.has(index);
          const category = getMilestoneCategory(index);
          const formattedNumber = String(index + 1).padStart(2, "0");

          return (
            <div
              key={task.title}
              className={`flex flex-col justify-between gap-4 p-6 transition-colors sm:p-7 ${
                isDone ? "bg-brand-surface/70" : "bg-brand-surface-light"
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-brand-text-lighter">
                    {formattedNumber}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      index === 0
                        ? "border border-brand-accent/25 bg-brand-accent/10 text-brand-accent"
                        : "bg-brand-primary/8 text-brand-primary"
                    }`}
                  >
                    {category}
                  </span>
                </div>

                <h3
                  className={`text-base leading-snug font-semibold tracking-tight transition-colors sm:text-lg ${
                    isDone
                      ? "text-brand-text-muted line-through"
                      : "text-brand-text"
                  }`}
                >
                  {task.title}
                </h3>

                <p className="text-sm leading-relaxed text-brand-text-muted">
                  {task.description}
                </p>
              </div>

              {/* Action check button */}
              <div className="border-t border-brand-base/8 pt-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => {
                    toggleTask(index);
                  }}
                  onKeyDown={(event) => {
                    handleKeyDown(event, index);
                  }}
                  className={`inline-flex w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isDone
                      ? "border border-brand-primary/20 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/15"
                      : "border border-brand-base/15 bg-white text-brand-text hover:border-brand-primary"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex size-4 items-center justify-center rounded-sm transition-colors ${
                        isDone
                          ? "bg-brand-primary text-brand-surface"
                          : "border border-brand-base/30 bg-white"
                      }`}
                    >
                      {isDone && <Lucide.Check className="size-3 stroke-3" />}
                    </span>
                    <span>{isDone ? "Completed" : "Mark as done"}</span>
                  </span>

                  <span className="text-[11px] text-brand-text-lighter">
                    Step {index + 1}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-12 lg:h-16" />

      {/* Bottom Conversion Banner matching Home page */}
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-brand-primary p-6 text-brand-surface shadow-xl lg:p-8">
        <div className="flex max-w-xl flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-accent/35 bg-brand-accent/20 px-3 py-1 text-xs font-semibold text-brand-surface">
            <span className="size-1.5 rounded-full bg-brand-accent" />
            Your personalized plan
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-brand-surface lg:text-2xl">
            Get notified when the {country.name} roadmap launches
          </h3>
          <p className="text-sm leading-relaxed text-brand-surface/75 lg:text-base">
            Join the waitlist to receive priority access, dated milestone
            schedules, and vetted specialist introductions the day we launch.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a href="#overview">
            <span className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-surface px-6 py-3.5 text-base font-semibold text-brand-primary no-underline transition-colors hover:bg-white">
              Notify me <Lucide.Bell className="size-4" />
            </span>
          </a>
          <Wouter.Link href="/explore">
            <span className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-surface/30 px-6 py-3.5 text-base font-semibold text-brand-surface no-underline transition-colors hover:border-white">
              Compare destinations
            </span>
          </Wouter.Link>
        </div>
      </div>
    </section>
  );
}
