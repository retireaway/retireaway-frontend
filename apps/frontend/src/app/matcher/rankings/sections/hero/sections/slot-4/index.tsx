import { assert } from "chai";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import PLANS from "#/data/plan_tasks.json" with { type: "json" };
import type { CountryT } from "#/types/country";

export type Slot4Props = {
  country: CountryT;
  isLocked?: boolean;
};

export function Slot4({ country, isLocked = true }: Slot4Props) {
  const plan = PLANS.find((item) => item.country.id === country.id);
  assert.isDefined(plan, `Plan for country ${country.name} not found`);
  console.log(plan);

  return (
    <div className="flex h-full w-full max-w-120 mx-auto flex-col justify-between rounded-xl border border-brand-primary-light p-4 sm:p-6 shadow-xl xl:w-120 xl:mx-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Lucide.Sparkles className="size-3.5" />

          <p className="text-xs font-semibold text-brand-primary">
            Personalized action plan
          </p>
        </div>

        <p className="text-xs font-medium text-brand-text-muted">
          Get started free
        </p>
      </div>

      <div className="h-6" />

      <h2 className="text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
        Everything you need to relocate to{" "}
        <span className="text-brand-primary">{country.name}</span>
      </h2>

      <div className="h-2" />

      <p className="text-sm leading-relaxed text-brand-text-muted">
        From checking your D7 visa eligibility to scouting trips and taxes—we
        map out every milestone so you never miss a deadline.
      </p>

      <div className="h-6" />

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold tracking-tight text-brand-text">
          Your {country.name} retirement plan
        </p>

        <p className="text-xs font-medium text-brand-text-muted">
          {plan.tasks.length} Milestones
        </p>
      </div>

      <div className="h-4" />

      <div className="flex flex-row gap-2">
        <div className="h-1.5 grow rounded-s-full rounded-e-full bg-brand-primary" />

        {plan.tasks.slice(1).map((task) => (
          <div
            key={task.title}
            className="h-1.5 grow rounded-s-full rounded-e-full bg-brand-base/10"
          />
        ))}
      </div>

      <div className="h-6" />

      <ul className="flex flex-col divide-y divide-brand-base/5 rounded-xl border border-brand-base/10 bg-brand-primary-light/5 p-2">
        {plan.tasks.slice(0, 3).map((task, index) => {
          const isCompleted = index === 0;

          return (
            <li
              key={task.title}
              className="grid grid-cols-[min-content_auto] gap-4 p-2"
            >
              {isCompleted ? (
                <div className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-brand-primary bg-brand-primary">
                  <Lucide.Check className="size-3 stroke-white stroke-3" />
                </div>
              ) : (
                <div className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-brand-primary"></div>
              )}

              <div className="">
                <h4 className="line-clamp-1 text-sm font-semibold text-brand-text">
                  {index + 1}. {task.title}
                </h4>

                <div className="h-1" />

                <p className="line-clamp-2 text-xs text-brand-text-muted">
                  {task.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="h-6 grow" />

      {isLocked ? (
        <Wouter.Link
          href={`~/auth/login?resume=/planning/${country.slug}`}
          className="w-full"
        >
          <div className="flex w-full cursor-pointer items-center justify-center rounded-full bg-brand-primary px-8 py-4 shadow-[0_12px_26px_-14px_rgba(28,59,48,0.8)]">
            <p className="text-base font-bold text-brand-surface">
              Start Planning for {country.name}
            </p>
          </div>
        </Wouter.Link>
      ) : (
        <Wouter.Link href={`~/planning/${country.slug}`} className="w-full">
          <div className="flex w-full cursor-pointer items-center justify-center rounded-full bg-brand-primary px-8 py-4 shadow-[0_12px_26px_-14px_rgba(28,59,48,0.8)]">
            <p className="text-base font-bold text-brand-surface">
              Start Planning for {country.name}
            </p>
          </div>
        </Wouter.Link>
      )}

      <div className="h-4" />

      {isLocked ? (
        <div className="flex items-center justify-center gap-1">
          <Lucide.Lock className="size-3.5 stroke-brand-primary" />

          <p className="text-sm font-medium text-brand-text-muted">
            Create a free account to save & track your roadmap
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-1.5">
          <Lucide.CheckSquare className="size-3.5 stroke-brand-primary" />

          <p className="text-sm font-medium text-brand-text-muted">
            Track deadlines, paperwork, and tasks in your planner
          </p>
        </div>
      )}
    </div>
  );
}
