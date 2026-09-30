import * as Lucide from "lucide-react";

export function Pitfalls() {
  return (
    <section id="features" className="">
      <div className="mx-auto flex max-w-310 flex-wrap items-start justify-between gap-4 px-8 lg:gap-8">
        <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-text lg:text-4xl">
          Everything you need for your retirement plan
        </h2>

        <p className="max-w-120 text-base leading-relaxed text-brand-text-light lg:mt-2">
          Explore places, make a plan and keep track of your progress—all in one
          place.
        </p>
      </div>

      <div className="h-16 lg:h-10" />

      <div className="mx-auto max-w-310 lg:px-8">
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-x-0 border-brand-base/10 bg-brand-base/10 md:grid-cols-2 lg:grid-cols-3 lg:rounded-lg lg:border-x">
          <Card
            icon={Lucide.GitCompareArrows}
            title="Compare destinations"
            description="Compare places you’re considering, from staying nearby to moving farther away."
          />

          <Card
            icon={Lucide.Sparkles}
            title="Check destination fit"
            description="See how a destination fits your priorities in a personalised compatibility report."
          />

          <Card
            icon={Lucide.Compass}
            title="Research places"
            description="Explore destination profiles, ratings, reports and videos. Plan a visit and hear from people who know the place."
          />

          <Card
            icon={Lucide.FolderKanban}
            title="Organise plans"
            description="Bring your retirement goals, decisions, tasks and milestones together in one workspace."
          />

          <Card
            icon={Lucide.TrendingUp}
            title="Track progress"
            description="Keep track of savings, investments, pensions, income, applications, communications and more."
          />

          <Card
            icon={Lucide.HelpCircle}
            title="Get guidance"
            description="Find useful resources and connect with experts for decisions where you need more help."
          />
        </div>
      </div>
    </section>
  );
}

function Card({
  icon: Icon,
  title,
  description,
}: {
  icon: Lucide.LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3.5 bg-brand-surface-light p-8">
      <div className="flex size-10 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
        <Icon className="size-5" />
      </div>
      <h3 className="text-xl leading-tight font-medium tracking-tight text-brand-text">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-brand-text-muted">
        {description}
      </p>
    </div>
  );
}
