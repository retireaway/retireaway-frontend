type Props = {
  totalCost: number;
  retirementAge: number;
  currentAge: number;
  currentSavings: number;
  targetCountryName: string;
};

export function RequiredSavingsCard({
  totalCost,
  retirementAge,
  currentAge,
  currentSavings,
  targetCountryName,
}: Props) {
  const yearsToRetire = Math.max(0, retirementAge - currentAge);
  const annualReturnRate = 0.06;

  // 1. Grow current savings
  const futureNestEgg =
    currentSavings * (1 + annualReturnRate) ** yearsToRetire;

  // 2. Shortfall
  const deficit = totalCost - futureNestEgg;
  const isFullyFunded = deficit <= 0;
  if (isFullyFunded) {
    return null;
  }

  // 3. Monthly savings required
  let monthlySavings = 0;
  if (yearsToRetire > 0) {
    const annualSavings =
      (deficit * annualReturnRate) /
      ((1 + annualReturnRate) ** yearsToRetire - 1);
    monthlySavings = annualSavings / 12;
  } else {
    monthlySavings = deficit; // Lump sum needed today
  }

  const exactFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <div className="relative overflow-hidden rounded-lg border border-neutral-300 bg-white p-6 shadow-none lg:p-10">
      <div className="relative">
        <h2 className="text-center text-lg font-medium text-neutral-700">
          To reach your goal of retiring in {targetCountryName} in the{" "}
          {retirementAge - currentAge} years, you'll need to save
        </h2>

        <div className="h-6" />

        <p className="flex items-end justify-center">
          <span className="text-center font-roboto-mono text-6xl font-black tracking-tighter text-neutral-900 md:text-7xl">
            {exactFormatter.format(monthlySavings)}
          </span>

          {yearsToRetire > 0 && (
            <span className="mb-1 text-base font-medium text-neutral-700">
              monthly
            </span>
          )}
        </p>

        <div className="h-8" />

        <p className="mx-auto max-w-md text-center text-sm text-neutral-700">
          {yearsToRetire <= 0 ? (
            <>
              You are retiring today. This is the immediate shortfall based on
              your current savings of{" "}
              <span className="font-semibold text-neutral-900">
                {exactFormatter.format(currentSavings)}
              </span>
              .
            </>
          ) : (
            <>
              Based on your current savings of{" "}
              <span className="font-semibold text-neutral-900">
                {exactFormatter.format(currentSavings)}
              </span>{" "}
              and an expected 6% annual return on investment.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
