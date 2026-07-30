import { Doughnut } from "react-chartjs-2";

export function Breakdown({ totalCost }: { totalCost: number }) {
  const data = {
    labels: [
      "Housing & Utilities",
      "Groceries",
      "Dining & Leisure",
      "Transportation",
      "Healthcare & Misc",
    ],
    datasets: [
      {
        data: [
          totalCost * 0.4,
          totalCost * 0.25,
          totalCost * 0.15,
          totalCost * 0.1,
          totalCost * 0.1,
        ],
        backgroundColor: [
          "#0f172a",
          "#334155",
          "#64748b",
          "#94a3b8",
          "#cbd5e1",
        ],
        borderWidth: 0,
      },
    ],
  };

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <div className="rounded-lg border border-neutral-300 bg-white p-6 shadow-none">
      <h3 className="text-lg font-medium text-neutral-800">
        Total Cost Breakdown
      </h3>
      <p className="mt-1 mb-6 text-sm text-neutral-700">
        Estimated distribution of your{" "}
        <span className="font-semibold text-neutral-900">
          {formatter.format(totalCost)}
        </span>{" "}
        retirement total
      </p>

      <div className="flex flex-col items-center gap-8 xl:flex-row">
        <div className="relative h-48 w-48 shrink-0">
          <Doughnut
            data={data}
            options={{
              cutout: "75%",
              plugins: {
                legend: {
                  display: false,
                },
                tooltip: {
                  callbacks: {
                    label(context) {
                      if (context.parsed === null) {
                        return context.label;
                      }

                      return context.label + formatter.format(context.parsed);
                    },
                  },
                },
              },
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-neutral-500">Total</span>
            <span className="text-lg font-bold text-neutral-800">
              {formatter.format(totalCost)}
            </span>
          </div>
        </div>

        <div className="w-full flex-1">
          <ul className="flex flex-col gap-3">
            {data.labels.map((label, index) => {
              const value = data.datasets[0]!.data[index];
              const color = data.datasets[0]!.backgroundColor[index];
              return (
                <li key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: color }}
                    ></div>
                    <span className="text-sm font-medium text-neutral-700">
                      {label}
                    </span>
                  </div>
                  <span className="font-roboto-mono text-sm font-bold text-neutral-900">
                    {formatter.format(value!)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
