export function SummaryCard({
  total,
  targetCountryName,
  targetCountryInflationRate,
  retirementDuration,
}: {
  total: number;
  retirementDuration: number;
  targetCountryName: string;
  targetCountryInflationRate: number;
}) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
    compactDisplay: "short",
  });

  return (
    <div className="relative overflow-hidden rounded-lg border border-neutral-300 bg-white p-6 shadow-none lg:p-10">
      <div className="relative">
        <h2 className="text-center text-lg font-medium text-neutral-700">
          To retire in{" "}
          <span className="font-semibold text-neutral-900">
            {targetCountryName}
          </span>{" "}
          for {retirementDuration} years, you will need approximately
        </h2>

        <div className="h-6" />

        <p className="text-center font-roboto-mono text-6xl font-black tracking-tighter text-neutral-900 md:text-7xl">
          {formatter.format(total)}
        </p>

        <div className="h-6" />

        <p className="mx-auto max-w-md text-center text-xs text-neutral-700">
          Based on your current monthly spend, adjusted for the cost of living
          in {targetCountryName}, and factoring in a continuing{" "}
          {targetCountryInflationRate * 100}% annual inflation rate over your
          retirement.
        </p>
      </div>
    </div>
  );
}
