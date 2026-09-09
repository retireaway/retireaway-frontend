export function Stats() {
  return (
    <section className="mx-auto max-w-310 px-8">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-brand-base/10 bg-brand-base/10 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          title="100%"
          subtitle="Active planners"
          detail="Every inquiry comes from someone with a real target move date and country plan."
        />
        <Card
          title="5 Stages"
          subtitle="End-to-end journey"
          detail="Connect with retirees from initial destination research to year-one settling."
        />
        <Card
          title="Zero"
          subtitle="Cold outreach"
          detail="Conversations start with timeline, budget, and prerequisite context already shared."
        />
        <Card
          title="Dual"
          subtitle="Origin & destination network"
          detail="Cooperate with domestic financial advisers and on-the-ground relocation specialists."
        />
      </div>
    </section>
  );
}

function Card({
  title,
  subtitle,
  detail,
}: {
  title: string;
  subtitle: string;
  detail: string;
}) {
  return (
    <div className="flex flex-col gap-2 bg-brand-surface-light px-6 py-8">
      <span className="text-4xl font-semibold tracking-tight text-brand-primary">
        {title}
      </span>
      <span className="text-sm font-semibold text-brand-text">{subtitle}</span>
      <p className="text-xs leading-relaxed text-brand-text-muted">{detail}</p>
    </div>
  );
}
