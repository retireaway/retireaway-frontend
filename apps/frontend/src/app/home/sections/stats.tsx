import COUNTRIES from "#/data/countries.json";
import SPECIALISTS from "#/data/specialists.json";
import RESOURCES from "#/data/resources.json";

export function Stats() {
  const continentsCount = new Set(COUNTRIES.map((c) => c.region)).size;

  return (
    <section className="mx-auto max-w-310 px-8">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-brand-base/10 bg-brand-base/10 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          title={COUNTRIES.length.toString()}
          subtitle="countries covered"
        />
        <Card
          title={continentsCount.toString()}
          subtitle="continents explored"
        />
        <Card title={`${SPECIALISTS.length}+`} subtitle="vetted specialists" />
        <Card title={`${RESOURCES.length}+`} subtitle="curated resources" />
      </div>
    </section>
  );
}

function Card({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col gap-1 bg-brand-surface-light px-6 py-8">
      <span className="text-4xl font-semibold tracking-tight text-brand-primary">
        {title}
      </span>
      <span className="text-sm text-brand-text-muted">{subtitle}</span>
    </div>
  );
}
