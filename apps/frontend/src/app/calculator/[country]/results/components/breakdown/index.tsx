import { Doughnut } from "react-chartjs-2";
import { useCurrency } from "#/contexts/currency";
import { formatFromUsd, fromUsd } from "#/utils/currency";

const CATEGORIES = [
  { label: "Housing & Utilities", share: 0.4, color: "#1c3b30" },
  { label: "Groceries", share: 0.25, color: "#3b6b59" },
  { label: "Dining & Leisure", share: 0.15, color: "#7c998b" },
  { label: "Transportation", share: 0.1, color: "#b4442e" },
  { label: "Healthcare & Misc", share: 0.1, color: "#c7b6a1" },
] as const;

export function Breakdown({ totalCost }: { readonly totalCost: number }) {
  const [currency] = useCurrency();

  const data = {
    labels: CATEGORIES.map((item) => item.label),
    datasets: [
      {
        data: CATEGORIES.map((item) => fromUsd(totalCost * item.share, currency)),
        backgroundColor: CATEGORIES.map((item) => item.color),
        borderWidth: 0,
      },
    ],
  };

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light p-6">
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        Budget Distribution
      </span>
      <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text">
        Estimated Cost Breakdown
      </h2>
      <p className="mt-1 text-xs text-brand-text-muted">
        Typical allocation across your{" "}
        <span className="font-roboto-mono font-medium text-brand-text">
          {formatFromUsd(totalCost, currency, "Compact")}
        </span>{" "}
        retirement total.
      </p>

      <div className="mt-6 flex flex-col items-center gap-8 md:flex-row">
        <div className="relative size-44 shrink-0">
          <Doughnut
            data={data}
            options={{
              cutout: "74%",
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    label(context) {
                      const shareItem = CATEGORIES[context.dataIndex];
                      if (shareItem === undefined) {
                        return context.label;
                      }

                      return `${shareItem.label}: ${formatFromUsd(totalCost * shareItem.share, currency, "Compact")}`;
                    },
                  },
                },
              },
            }}
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
              Total
            </span>
            <span className="mt-0.5 font-roboto-mono text-base font-semibold text-brand-text">
              {formatFromUsd(totalCost, currency, "Compact")}
            </span>
          </div>
        </div>

        <ul className="w-full flex-1 divide-y divide-dashed divide-brand-base/25 border-y border-dashed border-brand-base/25">
          {CATEGORIES.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-xs font-medium text-brand-text">
                  {item.label}
                </span>
                <span className="font-roboto-mono text-[10px] text-brand-text-light">
                  {Math.round(item.share * 100)}%
                </span>
              </div>

              <span className="shrink-0 font-roboto-mono text-xs font-medium text-brand-text">
                {formatFromUsd(totalCost * item.share, currency, "Exact")}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
