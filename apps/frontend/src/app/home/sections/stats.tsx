import COUNTRIES from "#/data/countries.json" with { type: "json" };
import RESOURCES from "#/data/resources.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };

const STATS_ITEMS = [
  {
    value: String(COUNTRIES.length),
    label: "Destination Guides",
    detail: "Living costs, ratings, visas, taxes & top cities",
  },
  {
    value: String(SPECIALISTS.length),
    label: "Vetted Specialists",
    detail: "Immigration lawyers, tax advisers & relocation firms",
  },
  {
    value: String(RESOURCES.length),
    label: "Research Resources",
    detail: "Curated videos, expat dispatches & cost datasets",
  },
  {
    value: "4",
    label: "Planning Stages",
    detail: "Define, Prepare, Move & Settle checklists",
  },
] as const;

export function Stats() {
  return (
    <section className="border-b border-dashed border-brand-base/30 bg-brand-surface/40">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {STATS_ITEMS.map((item, index) => {
          const isMobileRight = index % 2 === 1;
          const isDesktopLast = index === STATS_ITEMS.length - 1;
          const isMobileTop = index < 2;

          return (
            <div
              key={item.label}
              className={`border-dashed border-brand-base/30 px-5 py-6 sm:px-8 ${
                isMobileRight ? "" : "border-r"
              } ${isDesktopLast ? "lg:border-r-0" : "lg:border-r"} ${
                isMobileTop ? "border-b lg:border-b-0" : ""
              }`}
            >
              <dt className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-primary uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 font-roboto-mono text-2xl font-medium tracking-tight text-brand-text sm:text-3xl">
                {item.value}
              </dd>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                {item.detail}
              </p>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
