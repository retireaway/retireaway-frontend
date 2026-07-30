import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import type { CountryT } from "#/types/country";
import { calculate30yr } from "#/utils/country";

export function CostBreakdown({ country }: { country: CountryT }) {
  const cost30yr = calculate30yr(country);

  const formatters = {
    monthly: new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      style: "currency",
      currency: "USD",
    }),
    yearly: new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      style: "currency",
      currency: "USD",
    }),
    short: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 2,
      compactDisplay: "short",
    }),
  };

  return (
    <div className="px-6 lg:p-0">
      <div className="rounded-md border border-neutral-300 shadow-md">
        <div className="bg-neutral-100">
          <div className="h-4" />

          <p className="px-4 text-base font-semibold tracking-tight text-neutral-900">
            Cost breakdown
          </p>

          <div className="h-4" />
        </div>

        <div className="h-px bg-neutral-300" />
        <div className="h-4" />

        <div className="px-4">
          <p className="text-sm font-semibold tracking-tight text-neutral-800">
            Monthly
          </p>

          <div className="h-4" />

          <LineItem
            text="Single"
            amount={formatters.monthly.format(country.expenditure.single)}
          />

          <div className="h-4" />

          <LineItem
            text="Couple"
            amount={formatters.monthly.format(country.expenditure.couple)}
          />
        </div>

        <div className="h-6" />
        <div className="h-px bg-neutral-300" />
        <div className="h-4" />

        <div className="px-4">
          <p className="text-sm font-semibold tracking-tight text-neutral-800">
            Yearly
          </p>

          <div className="h-4" />

          <LineItem
            text="Single"
            amount={formatters.yearly.format(12 * country.expenditure.single)}
          />

          <div className="h-4" />

          <LineItem
            text="Couple"
            amount={formatters.yearly.format(12 * country.expenditure.couple)}
          />
        </div>

        <div className="h-6" />
        <div className="h-px bg-neutral-300" />
        <div className="h-4" />

        <div className="px-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold tracking-tight text-neutral-800">
              30 Year
            </p>

            <div className="flex gap-1">
              <Lucide.TrendingUp className="size-4 stroke-red-700" />
              <p className="text-xs text-red-700">
                {country.inflationRate * 100}% inflation
              </p>
            </div>
          </div>

          <div className="h-4" />

          <LineItem
            text="Single"
            amount={formatters.short.format(cost30yr.single.inflated)}
          />

          <div className="h-4" />

          <LineItem
            text="Couple"
            amount={formatters.short.format(cost30yr.couple.inflated)}
          />
        </div>

        <div className="h-6" />
        <div className="h-px bg-neutral-300" />
        <div className="h-4" />

        <Wouter.Link
          href={`/calculator/${country.slug}`}
          className="mx-4 w-min border-b border-neutral-700 text-sm font-semibold whitespace-nowrap text-neutral-700"
        >
          Find your retirement costs
        </Wouter.Link>

        <div className="h-4" />
      </div>
    </div>
  );
}

function LineItem({ text, amount }: { text: string; amount: string }) {
  return (
    <div className="flex items-end justify-between gap-2">
      <p className="text-sm leading-none font-normal text-neutral-700">
        {text}
      </p>
      <div className="mb-0.5 grow border-b border-dashed border-neutral-400" />

      <p className="font-roboto-mono text-sm leading-none font-semibold text-neutral-700">
        {amount}
      </p>
    </div>
  );
}
