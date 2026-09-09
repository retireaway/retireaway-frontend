import * as Lucide from "lucide-react";

export function Pitfalls() {
  return (
    <section id="why" className="mx-auto max-w-310 px-8">
      <div className="flex flex-wrap items-start justify-between gap-4 lg:gap-8">
        <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-text lg:text-4xl">
          Traditional lead generation fails cross-border specialists.
        </h2>

        <p className="max-w-120 text-base leading-relaxed text-brand-text-light lg:mt-2">
          Expats don't need another generic directory or sponsored ad. And
          experienced specialists shouldn't waste hours on unqualified
          inquiries who aren't ready to move. Here is why the old model breaks
          down for both sides:
        </p>
      </div>

      <div className="h-16 lg:h-10" />

      <div className="grid grid-cols-1 gap-px overflow-hidden border border-x-0 border-brand-base/10 bg-brand-base/10 md:grid-cols-2 lg:grid-cols-3 lg:rounded-lg lg:border-x">
        <Card
          icon={Lucide.CalendarOff}
          category="Timing mismatch"
          title="Arriving after the damage is done"
          description="Clients often reach out after signing an incompatible lease, applying under the wrong visa route, or missing crucial tax exit planning windows."
        />

        <Card
          icon={Lucide.Layers}
          category="Directory burial"
          title="Lost in static directory pages"
          description="Traditional sites bury great specialists on 50-page alphabetical lists where high fees dictate rank instead of relevant client fit."
        />

        <Card
          icon={Lucide.UserCheck}
          category="Lead qualification"
          title="The burden of unqualified tire-kickers"
          description="Hours spent answering inquiries from people who haven't verified income requirements, have no defined budget, or are years away from moving."
        />

        <Card
          icon={Lucide.MessageSquareOff}
          category="Context gap"
          title="Starting every consultation from scratch"
          description="Spending the first 30 minutes gathering basic facts—pension structures, citizenship, moving timelines—because there was no structured intake."
        />

        <Card
          icon={Lucide.Network}
          category="Siloed services"
          title="Working in total isolation"
          description="Cross-border relocation requires legal, tax, moving, and housing to sync. When providers don't coordinate, clients drop the ball between steps."
        />

        <Card
          icon={Lucide.Flag}
          category="Post-arrival cliff"
          title="Abandoning clients after touchdown"
          description="Most referral networks vanish the day a visa is granted. Specialists miss the opportunity to guide clients through renewals, tax filings, and local integration."
        />
      </div>
    </section>
  );
}

function Card({
  icon: Icon,
  category,
  title,
  description,
}: {
  icon: Lucide.LucideIcon;
  category: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3 bg-brand-surface-light p-8">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-brand-accent uppercase">
          <Icon className="size-4" />
          {category}
        </span>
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
