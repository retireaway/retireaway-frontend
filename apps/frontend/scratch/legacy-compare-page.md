```typescript
import { assert } from "chai";
import React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useCompare } from "#/contexts/compare";
import type { CountryT } from "#/types/country";
import { Page } from "#/components/page";

function calculateTotalRetirementCost(
  annualCost: number,
  inflationRate: number,
  retirementDuration: number,
): number {
  if (inflationRate === 0) return annualCost * retirementDuration;
  return (
    annualCost *
    (((1 + inflationRate) ** retirementDuration - 1) / inflationRate)
  );
}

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

export function Compare() {
  const { selectedCountries, toggleCountry } = useCompare();
  const [activeMobileIndex, setActiveMobileIndex] = React.useState(0);
  const [isMobile, setIsMobile] = React.useState(false);

  const shouldShowAddPlaceholder = selectedCountries.length < 2;

  const ami = Math.max(
    0,
    shouldShowAddPlaceholder
      ? selectedCountries.length
      : selectedCountries.length - 1,
  );

  console.log(activeMobileIndex, ami);

  // Handle responsive layout state
  React.useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        console.log(entry.target.localName, entry.contentRect.width);
        setIsMobile(entry.contentRect.width < 768);
      }
    });

    const body = document.querySelector("body");
    assert.isNotNull(body);
    observer.observe(body);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Ensure activeMobileIndex is within bounds if a country is removed
  React.useEffect(() => {
    const maxIndex = shouldShowAddPlaceholder
      ? selectedCountries.length
      : selectedCountries.length - 1;

    if (activeMobileIndex > maxIndex && selectedCountries.length > 0) {
      setActiveMobileIndex(Math.max(0, maxIndex));
    }
  }, [selectedCountries.length, activeMobileIndex, shouldShowAddPlaceholder]);

  if (selectedCountries.length === 0) {
    return (
      <Page>
        <div className="flex min-h-svh flex-col bg-white">
          <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-neutral-50 text-neutral-300">
              <Lucide.LayoutGrid className="size-12" />
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
                No countries selected
              </h1>
              <p className="mt-3 text-lg font-medium text-neutral-500">
                Select at least two countries to start comparing them.
              </p>
            </div>
            <Wouter.Link href="/explore">
              <div className="rounded-full bg-primary px-8 py-4 text-sm font-bold text-white transition-all hover:bg-primary/90 hover:shadow-lg active:scale-95">
                Browse Countries
              </div>
            </Wouter.Link>
          </main>
        </div>
      </Page>
    );
  }

  const renderGrade = (grade: string) => (
    <span className="inline-flex items-center gap-1.5 font-bold text-neutral-700">
      {grade}
    </span>
  );

  const comparisonSections = [
    {
      title: "Financials",
      icon: <Lucide.CircleDollarSign className="size-5" />,
      metrics: [
        {
          label: "Retirement Calculator",
          getValue: (d: CountryT) => (
            <Wouter.Link
              href={`/${d.id}/calculator`}
              className="font-medium text-primary underline transition-colors hover:text-primary/80"
            >
              View {d.name} Calculator
            </Wouter.Link>
          ),
        },
        {
          label: "Monthly Cost (Single)",
          getValue: (d: CountryT) =>
            formatters.monthly.format(d.expenditure.single),
        },
        {
          label: "Monthly Cost (Couple)",
          getValue: (d: CountryT) =>
            formatters.monthly.format(d.expenditure.couple),
        },
        {
          label: "Affordability",
          getValue: (d: CountryT) => renderGrade(d.ratings.affordability.grade),
        },
        {
          label: "Tax Environment",
          getValue: (d: CountryT) =>
            renderGrade(d.ratings.taxEnvironment.grade),
        },
        {
          label: "Economy",
          getValue: (d: CountryT) => renderGrade(d.ratings.economy.grade),
        },
        {
          label: "Inflation Rate",
          getValue: (d: CountryT) => `${(d.inflationRate * 100).toFixed(1)}%`,
        },
      ],
    },
    {
      title: "Quality of Life",
      icon: <Lucide.HeartPulse className="size-5" />,
      metrics: [
        {
          label: "Healthcare Quality",
          getValue: (d: CountryT) =>
            renderGrade(d.ratings.healthcareQuality.grade),
        },
        {
          label: "Healthcare Cost",
          getValue: (d: CountryT) =>
            renderGrade(d.ratings.healthcareCost.grade),
        },
        {
          label: "Personal Safety",
          getValue: (d: CountryT) =>
            renderGrade(d.ratings.personalSafety.grade),
        },
        {
          label: "Political Stability",
          getValue: (d: CountryT) =>
            renderGrade(d.ratings.politicalStability.grade),
        },
        {
          label: "Infrastructure",
          getValue: (d: CountryT) =>
            renderGrade(d.ratings.infrastructure.grade),
        },
      ],
    },
    {
      title: "Lifestyle & Environment",
      icon: <Lucide.Palmtree className="size-5" />,
      metrics: [
        { label: "Climate", getValue: (d: CountryT) => d.climate },
        {
          label: "English Usage",
          getValue: (d: CountryT) => d.englishUsage,
        },
        // { label: "Crowds", getValue: (d: CountryT) => d.crowds },
        {
          label: "Retirement Community",
          getValue: (d: CountryT) => d.retirementCommunity,
        },
      ],
    },
    {
      title: "Health & Demographics",
      icon: <Lucide.Users className="size-5" />,
      metrics: [
        {
          label: "Life Expectancy",
          getValue: (d: CountryT) => `${d.lifeExpectancy} years`,
        },
        {
          label: "Life Expectancy (65+)",
          getValue: (d: CountryT) => `${d.lifeExpectancyAfter65} years`,
        },
        {
          label: "Population Density",
          getValue: (d: CountryT) => d.populationDensity,
        },
      ],
    },
  ];

  return (
    <Page>
      <div className="mx-auto flex min-h-svh max-w-280 flex-col bg-white text-neutral-900">
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 md:px-6 lg:px-8 lg:py-24">
          <header className="mb-12">
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900 md:text-3xl">
              Compare <span className="text-primary">Countries</span>
            </h1>
          </header>

          <section className="mb-12 overflow-hidden rounded-md border border-neutral-200 p-4 shadow-sm md:p-6">
            <div
              className="grid items-center gap-x-2 gap-y-4 md:gap-x-6"
              style={{
                gridTemplateColumns: `minmax(100px, 1.5fr) repeat(${selectedCountries.length}, 1fr)`,
              }}
            >
              {/* Header Row */}
              <div className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                Overview
              </div>
              {selectedCountries.map((d) => (
                <div
                  key={d.id}
                  className="truncate text-center text-xs font-black text-neutral-900 uppercase md:text-sm"
                >
                  {d.name}
                </div>
              ))}

              <div className="col-span-full h-px bg-neutral-100" />

              {/* Monthly (S/C) Row */}
              <div className="flex items-center gap-2">
                <Lucide.Wallet className="size-3 text-neutral-400" />
                <div className="flex flex-col">
                  <span className="text-[10px] leading-none font-bold text-neutral-500 uppercase">
                    Monthly
                  </span>
                  <span className="text-[8px] leading-none font-medium text-neutral-400 uppercase">
                    Single / Couple
                  </span>
                </div>
              </div>
              {selectedCountries.map((d) => (
                <div
                  key={d.id}
                  className="text-center text-xs font-bold text-neutral-700 md:text-sm"
                >
                  {formatters.short.format(d.expenditure.single).toLowerCase()}/{" "}
                  {formatters.short.format(d.expenditure.couple).toLowerCase()}
                </div>
              ))}

              {/* 30yr Est. (S/C) Row */}
              <div className="flex items-center gap-2">
                <Lucide.TrendingUp className="size-3 text-primary" />
                <div className="flex flex-col">
                  <span className="text-[10px] leading-none font-bold text-primary uppercase">
                    30yr Est.
                  </span>
                  <span className="text-[8px] leading-none font-medium text-primary/60 uppercase">
                    Single / Couple
                  </span>
                </div>
              </div>
              {selectedCountries.map((d) => {
                const s = calculateTotalRetirementCost(
                  d.expenditure.single * 12,
                  d.inflationRate,
                  30,
                );
                const c = calculateTotalRetirementCost(
                  d.expenditure.couple * 12,
                  d.inflationRate,
                  30,
                );
                return (
                  <div
                    key={d.id}
                    className="text-center text-xs font-extrabold text-primary md:text-sm"
                  >
                    {formatters.short.format(s)} / {formatters.short.format(c)}
                  </div>
                );
              })}

              <div className="col-span-full h-px bg-neutral-100" />

              {/* Health Row */}
              <div className="flex items-center gap-2">
                <Lucide.HeartPulse className="size-3 text-neutral-400" />
                <span className="text-[10px] font-bold text-neutral-500 uppercase">
                  Health
                </span>
              </div>
              {selectedCountries.map((d) => (
                <div
                  key={d.id}
                  className={`text-center text-sm font-bold ${d.ratings.healthcareQuality.grade}`}
                >
                  {d.ratings.healthcareQuality.grade}
                </div>
              ))}

              {/* Safety Row */}
              <div className="flex items-center gap-2">
                <Lucide.ShieldCheck className="size-3 text-neutral-400" />
                <span className="text-[10px] font-bold text-neutral-500 uppercase">
                  Safety
                </span>
              </div>
              {selectedCountries.map((d) => (
                <div
                  key={d.id}
                  className={`text-center text-sm font-bold ${d.ratings.personalSafety.grade}`}
                >
                  {d.ratings.personalSafety.grade}
                </div>
              ))}

              {/* Cost Row */}
              <div className="flex items-center gap-2">
                <Lucide.Tag className="size-3 text-neutral-400" />
                <span className="text-[10px] font-bold text-neutral-500 uppercase">
                  Cost
                </span>
              </div>
              {selectedCountries.map((d) => (
                <div
                  key={d.id}
                  className={`text-center text-sm font-bold ${d.ratings.affordability.grade}`}
                >
                  {d.ratings.affordability.grade}
                </div>
              ))}

              {/* Visa Row */}
              <div className="flex items-center gap-2">
                <Lucide.FileText className="size-3 text-neutral-400" />
                <span className="text-[10px] font-bold text-neutral-500 uppercase">
                  Visa
                </span>
              </div>
              {selectedCountries.map((d) => (
                <div
                  key={d.id}
                  className={`text-center text-sm font-bold ${d.ratings.visaEase.grade}`}
                >
                  {d.ratings.visaEase.grade}
                </div>
              ))}
            </div>
          </section>
          <div className="overflow-x-auto">
            <div
              className="grid min-w-full"
              style={{
                gridTemplateColumns: isMobile
                  ? "1fr 1fr"
                  : `minmax(200px, 1.2fr) repeat(${selectedCountries.length + (shouldShowAddPlaceholder ? 1 : 0)}, minmax(280px, 1fr))`,
              }}
            >
              {/* Country Headings Row */}
              <div className="contents">
                <div className="sticky left-0 z-10 hidden border-b border-neutral-100 bg-white p-6 md:block" />
                {selectedCountries.map((country, index) => (
                  <div
                    key={country.id}
                    className={`border-b border-neutral-100 bg-white p-2 md:p-2 ${
                      index === activeMobileIndex ? "block" : "hidden md:block"
                    } ${isMobile ? "col-span-2" : "col-span-1"}`}
                  >
                    <div className="group relative aspect-video overflow-hidden rounded-xl bg-neutral-100">
                      <img
                        src={`/images/countries/${country.slug}/${country.slug}.webp`}
                        alt={country.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-linear-to-b from-black/0 from-40% to-black/70" />

                      <button
                        type="button"
                        onClick={() => {
                          toggleCountry(country);
                        }}
                        className="absolute top-3 right-3 rounded-full border border-neutral-700 bg-white p-2"
                        aria-label={`Remove ${country.name}`}
                      >
                        <Lucide.Trash2 className="size-4 stroke-neutral-800" />
                      </button>

                      <div className="absolute bottom-0 w-full p-4">
                        <h3 className="text-xl font-bold text-white">
                          {country.name}
                        </h3>
                        <p className="text-xs font-medium text-white/80">
                          {country.region}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add Country Placeholder */}
                {shouldShowAddPlaceholder && (
                  <div
                    className={`border-b border-neutral-100 bg-white p-4 md:p-6 ${
                      activeMobileIndex === selectedCountries.length
                        ? "block"
                        : "hidden md:block"
                    } ${isMobile ? "col-span-2" : "col-span-1"}`}
                  >
                    <div className="flex aspect-video flex-col items-center justify-center rounded-3xl border-2 border-dashed border-neutral-200 bg-neutral-50/50 p-6 transition-all hover:border-primary/30 hover:bg-neutral-50">
                      <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-white text-neutral-400 shadow-sm transition-transform group-hover:scale-110">
                        <Lucide.Plus className="size-5" />
                      </div>
                      <h3 className="mb-4 text-sm font-bold text-neutral-900">
                        Add Country
                      </h3>
                      <div className="flex w-full gap-2">
                        <Wouter.Link
                          href="/explore"
                          className="flex-1 items-center justify-center gap-2 rounded-xl border border-neutral-100 bg-white px-2 py-2 text-center text-[10px] font-bold text-neutral-600 shadow-sm transition-all hover:bg-primary hover:text-white"
                        >
                          Explore
                        </Wouter.Link>
                        <Wouter.Link
                          href="/matchmaker"
                          className="flex-1 items-center justify-center gap-2 rounded-xl border border-neutral-100 bg-white px-2 py-2 text-center text-[10px] font-bold text-neutral-600 shadow-sm transition-all hover:bg-primary hover:text-white"
                        >
                          Matchmaker
                        </Wouter.Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Comparison Sections */}
              {comparisonSections.map((section) => (
                <React.Fragment key={section.title}>
                  {/* Section Title Row */}
                  <div
                    className="sticky left-0 z-10 flex items-center justify-between gap-2 bg-neutral-50/50 px-6 py-4"
                    style={{
                      gridColumn: `1 / span ${isMobile ? 2 : selectedCountries.length + 1 + (shouldShowAddPlaceholder ? 1 : 0)}`,
                    }}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold tracking-wider text-neutral-400 uppercase">
                      {section.icon}
                      {section.title}
                    </div>
                  </div>

                  {/* Metric Rows */}
                  {section.metrics.map((metric) => (
                    <div key={metric.label} className="group contents">
                      <div className="sticky left-0 z-10 flex items-center border-b border-neutral-50 bg-white px-6 py-5 text-sm font-bold text-neutral-500 transition-colors group-hover:bg-neutral-50/50">
                        {metric.label}
                      </div>
                      {selectedCountries.map((country, index) => (
                        <div
                          key={`${country.id}-${metric.label}`}
                          className={`flex items-center border-b border-neutral-50 bg-white px-6 py-5 text-sm font-medium text-neutral-900 transition-colors group-hover:bg-neutral-50/50 ${
                            index === activeMobileIndex
                              ? "block"
                              : "hidden md:block"
                          }`}
                        >
                          {metric.getValue(country)}
                        </div>
                      ))}
                      {shouldShowAddPlaceholder && (
                        <div
                          className={`flex items-center border-b border-neutral-50 bg-white px-6 py-5 group-hover:bg-neutral-50/50 ${
                            activeMobileIndex === selectedCountries.length
                              ? "block"
                              : "hidden md:block"
                          }`}
                        >
                          <div className="h-4 w-12 rounded bg-neutral-50" />
                        </div>
                      )}
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </main>

        {/* Mobile Navigation Bar */}
        {isMobile &&
          (selectedCountries.length > 1 || shouldShowAddPlaceholder) && (
            <div className="fixed bottom-8 left-1/2 z-50 w-full max-w-[calc(100%-2rem)] -translate-x-1/2 md:hidden">
              <div className="flex items-center justify-between gap-1 rounded-full border border-neutral-200 bg-white/90 p-2 shadow-2xl backdrop-blur-md">
                {selectedCountries.map((country, index) => (
                  <button
                    type="button"
                    key={country.id}
                    onClick={() => {
                      setActiveMobileIndex(index);
                    }}
                    className={`flex flex-1 flex-col items-center gap-1.5 rounded-full py-3 transition-all ${
                      index === activeMobileIndex
                        ? "bg-primary text-white shadow-lg"
                        : "text-neutral-500 hover:bg-neutral-50"
                    }`}
                  >
                    <span className="px-2 text-[10px] font-bold whitespace-nowrap">
                      {country.name}
                    </span>
                  </button>
                ))}
                {shouldShowAddPlaceholder && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMobileIndex(selectedCountries.length);
                    }}
                    className={`flex size-11 items-center justify-center rounded-full transition-all ${
                      activeMobileIndex === selectedCountries.length
                        ? "bg-primary text-white shadow-lg"
                        : "text-neutral-400 hover:bg-neutral-50"
                    }`}
                  >
                    <Lucide.Plus className="size-5" />
                  </button>
                )}
              </div>
            </div>
          )}
      </div>
    </Page>
  );
}
```

```typescript
//coming soon
import { Footer } from "#/components/footer";
import { GlobalNavbar } from "#/components/global-navbar";

export function Compare() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-brand-surface">
      <GlobalNavbar />
      <section className="flex grow items-center justify-center">
        <header className="flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold text-brand-primary">Compare</h1>
        </header>
      </section>
      <Footer />
    </div>
  );
}
```
