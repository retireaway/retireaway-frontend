import * as React from "react";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import type { PlanTaskItemT } from "#/types/planning";

type WorkflowTeaserProps = {
  country: CountryT;
  tasks: readonly PlanTaskItemT[];
};

export function WorkflowTeaser({ country, tasks }: WorkflowTeaserProps) {
  const [completedTasks, setCompletedTasks] = React.useState<ReadonlySet<number>>(
    () => new Set([0])
  );

  function toggleTask(idx: number) {
    setCompletedTasks((previous) => {
      const updated = new Set(previous);
      if (updated.has(idx)) {
        updated.delete(idx);
      } else {
        updated.add(idx);
      }

      return updated;
    });
  }

  // Tag helper to add semantic badges to tasks
  function getTaskCategory(idx: number) {
    if (idx === 0) return { label: "Critical · Visa Route", color: "bg-rose-100 text-rose-800 border-rose-200" };
    if (idx === 1) return { label: "Regions & Lifestyle", color: "bg-blue-100 text-blue-800 border-blue-200" };
    if (idx === 2) return { label: "Scouting Trip", color: "bg-amber-100 text-amber-800 border-amber-200" };
    if (idx === 3) return { label: "Healthcare & Insurance", color: "bg-emerald-100 text-emerald-800 border-emerald-200" };
    if (idx === 4) return { label: "Tax & Financial Structure", color: "bg-purple-100 text-purple-800 border-purple-200" };
    return { label: "Civil Documents & Apostilles", color: "bg-stone-100 text-stone-800 border-stone-200" };
  }

  const stages = [
    { id: "01", name: "01. Plan & Qualify", status: "Preview Active", active: true },
    { id: "02", name: "02. Plan Finances & Tax", status: "Locked", active: false },
    { id: "03", name: "03. Get Ready", status: "Locked", active: false },
    { id: "04", name: "04. Make the Move", status: "Locked", active: false },
    { id: "05", name: "05. Settle In", status: "Locked", active: false },
  ];

  return (
    <section className="mx-auto max-w-310 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      {/* Section Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <div className="text-xs font-bold tracking-widest text-brand-primary uppercase">
            Feature Preview
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-brand-text sm:text-4xl">
            Inside your {country.name} planning workflow
          </h2>
          <p className="mt-2 text-sm text-brand-text-muted sm:text-base">
            Every step sequenced in logical order with start dates, document shelf-lives, and vetted specialist intros.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-brand-base/15 bg-brand-surface-light px-3.5 py-1.5 text-xs font-semibold text-brand-text">
          <Lucide.Sparkles className="size-3.5 text-brand-primary" />
          <span>Interactive Sneak Peek</span>
        </div>
      </div>

      {/* Main Workflow Container */}
      <div className="overflow-hidden rounded-2xl border border-brand-base/15 bg-white shadow-xl">
        {/* Stage Tabs Navigation */}
        <div className="flex overflow-x-auto border-b border-brand-base/10 bg-brand-surface scrollbar-none">
          {stages.map((st) => (
            <button
              key={st.id}
              type="button"
              className={`flex items-center gap-2.5 px-4 py-3.5 text-left text-xs font-bold whitespace-nowrap transition-colors sm:px-6 sm:text-sm ${
                st.active
                  ? "border-b-2 border-brand-primary bg-white text-brand-primary shadow-xs"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
            >
              <span>{st.name}</span>
              {st.active ? (
                <span className="rounded-full bg-brand-primary/10 px-2 py-0.5 text-[10px] text-brand-primary uppercase">
                  Unlocked
                </span>
              ) : (
                <span className="flex items-center gap-1 rounded-full bg-brand-base/5 px-2 py-0.5 text-[10px] text-brand-text-lighter uppercase">
                  <Lucide.Lock className="size-2.5" />
                  Locked
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Stage Content: Stage 01 Plan */}
        <div className="p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-brand-text sm:text-xl">
                Stage 01: Discover, Match &amp; Visa Strategy
              </h3>
              <p className="text-xs text-brand-text-muted sm:text-sm">
                Confirm your income qualifications, select regions, and plan scouting trips before committing funds.
              </p>
            </div>
            <div className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
              Showing 6 tailored {country.name} tasks
            </div>
          </div>

          {/* Task List */}
          <div className="flex flex-col gap-4">
            {tasks.map((task, idx) => {
              const isLocked = idx >= 3;
              const isChecked = completedTasks.has(idx);
              const category = getTaskCategory(idx);

              if (isLocked) {
                return (
                  <div
                    key={task.title}
                    className="relative overflow-hidden rounded-xl border border-dashed border-brand-base/20 bg-stone-50/70 p-4 transition-all"
                  >
                    {/* Blurred Content */}
                    <div className="flex items-start gap-3.5 opacity-40 blur-[1.5px] select-none">
                      <div className="size-5 rounded-md border border-neutral-300 bg-white" />
                      <div className="flex-1">
                        <div className="h-4 w-1/3 rounded-sm bg-neutral-400" />
                        <div className="mt-2 h-3 w-4/5 rounded-sm bg-neutral-300" />
                      </div>
                    </div>

                    {/* Locked Overlay Pill */}
                    <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6">
                      <div className="flex items-center gap-2 text-xs font-semibold text-brand-text-muted">
                        <Lucide.Lock className="size-4 text-amber-700" />
                        <span>Task {idx + 1}: {task.title.slice(0, 48)}...</span>
                      </div>
                      <span className="rounded-md bg-stone-200/90 px-2.5 py-1 text-[11px] font-bold text-stone-700">
                        Unlocks at Launch
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={task.title}
                  className={`group relative flex flex-col gap-3 rounded-xl border p-4 sm:p-5 transition-all ${
                    isChecked
                      ? "border-emerald-200 bg-emerald-50/30"
                      : "border-brand-base/12 bg-white hover:border-brand-primary/40 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {/* Interactive Checkbox */}
                    <button
                      type="button"
                      onClick={() => {
                        toggleTask(idx);
                      }}
                      className={`mt-0.5 flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-md border text-white transition-all ${
                        isChecked
                          ? "border-emerald-600 bg-emerald-600 shadow-xs"
                          : "border-brand-base/30 bg-white hover:border-brand-primary"
                      }`}
                      aria-label={`Toggle task: ${task.title}`}
                    >
                      {isChecked && <Lucide.Check className="size-3.5 stroke-[3]" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4
                          className={`text-sm font-bold sm:text-base ${
                            isChecked
                              ? "text-brand-text-muted line-through"
                              : "text-brand-text"
                          }`}
                        >
                          {task.title}
                        </h4>
                        <span
                          className={`rounded-sm border px-2 py-0.5 text-[10px] font-bold uppercase ${category.color}`}
                        >
                          {category.label}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
                        {task.description}
                      </p>

                      {/* Partner Integration Callout on Task 1 */}
                      {idx === 0 && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2 text-xs text-amber-900">
                          <div className="flex items-center gap-2">
                            <span className="rounded-sm bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-950 uppercase">
                              Vetted Specialist
                            </span>
                            <span>{country.name} Immigration &amp; Residency Specialist</span>
                          </div>
                          <span className="font-semibold text-brand-primary">
                            Pre-check available at launch →
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Locked Stages Banner */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-brand-primary p-5 text-white sm:flex-row sm:p-6 shadow-lg">
            <div className="flex items-center gap-3.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                <Lucide.Sparkles className="size-5" />
              </div>
              <div>
                <div className="text-sm font-bold sm:text-base">
                  Unlock all 5 Stages &amp; 20+ dated tasks for {country.name}
                </div>
                <div className="text-xs text-white/75 sm:text-sm">
                  Join the priority waitlist to get immediate access when the full workflow goes live.
                </div>
              </div>
            </div>

            <a
              href="#notify-form"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-brand-primary shadow-md transition-all hover:bg-stone-100 hover:shadow-lg sm:text-sm whitespace-nowrap"
            >
              <span>Get Notified</span>
              <Lucide.ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
