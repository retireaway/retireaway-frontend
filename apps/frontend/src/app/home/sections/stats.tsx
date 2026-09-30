export function Stats() {
  return (
    <section className="mx-auto max-w-310 px-8">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-brand-base/10 bg-brand-base/10 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          title="ONE WORKSPACE"
          subtitle="Destinations, tracking and guidance"
        />
        <Card
          title="LOCAL OR GLOBAL"
          subtitle="Plan retirement locally or abroad"
        />
        <Card
          title="END TO END"
          subtitle="Research, planning and settlement"
        />
        <Card
          title="GUIDANCE AND SUPPORT"
          subtitle="Help from experts when you need it"
        />
      </div>
    </section>
  );
}

function Card({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col gap-1.5 bg-brand-surface-light px-6 py-7">
      <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
        {title}
      </span>
      <span className="text-sm font-medium leading-snug text-brand-text">
        {subtitle}
      </span>
    </div>
  );
}
