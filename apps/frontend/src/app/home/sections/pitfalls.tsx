import * as Lucide from "lucide-react";

export function Pitfalls() {
  return (
    <section id="pitfalls" className="">
      <div className="mx-auto flex max-w-310 flex-wrap items-start justify-between gap-4 px-8 lg:gap-8">
        <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-text lg:text-4xl">
          4 in 5 people retire without an end-to-end plan.
        </h2>

        <p className="max-w-120 text-base leading-relaxed text-brand-text-light lg:mt-2">
          Retirement isn't just about the money. It's visas, tax, the house, the
          move and settling in — and here's where it usually goes wrong. Every
          one is avoidable if you hear about it early enough.
        </p>
      </div>

      <div className="h-16 lg:h-10" />

      <div className="mx-auto max-w-310 lg:px-8">
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-x-0 border-brand-base/10 bg-brand-base/10 md:grid-cols-2 lg:grid-cols-3 lg:rounded-lg lg:border-x">
          <Card
            icon={Lucide.Globe}
            category="Picking destination"
            title="Falling for a country that won't have you"
            description="Income thresholds and health cover rules disqualify people every week — usually after they've already taken a viewing trip."
          />

          <Card
            icon={Lucide.FileText}
            category="Gathering documents"
            title="Collecting documents in the wrong order"
            description="Police certificates, medicals and apostilles have a shelf life. Start them too early and they expire before your appointment."
          />

          <Card
            icon={Lucide.ArrowRightLeft}
            category="Managing pension"
            title="Assuming the pension travels cleanly"
            description="Where it's taxed depends on the treaty, and sometimes on the type of pension. It's rarely where people assume."
          />

          <Card
            icon={Lucide.Calendar}
            category="Missing deadlines"
            title="Flying on the wrong date"
            description="Entry windows, permit collection and tax residency days pull against each other. A fortnight early can cost you a tax year."
          />

          <Card
            icon={Lucide.CreditCard}
            category="Budgeting surprises"
            title="Budgeting for the life, forgetting the landing"
            description="Deposits, private cover, two sets of bills and a rate nobody fixed. Settling in costs far more than the steady years that follow."
          />

          <Card
            icon={Lucide.Phone}
            category="Settling in"
            title="Landing with nobody to call"
            description="The most common reason people go home isn't paperwork. It's that the help stopped the day they arrived."
          />
        </div>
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
