import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";

type MetricsProps = {
  country: CountryT;
};

export function Metrics({ country }: MetricsProps) {
  function getGradeBg(grade: string) {
    const letter = grade.charAt(0).toUpperCase();
    if (letter === "A") return "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (letter === "B") return "bg-sky-100 text-sky-800 border-sky-200";
    if (letter === "C") return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-rose-100 text-rose-800 border-rose-200";
  }

  return (
    <section className="mx-auto max-w-310 px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {/* Metric 1: Monthly Cost of Living */}
        <div className="flex flex-col gap-1.5 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-brand-text-lighter uppercase">
              Est. Monthly Budget
            </span>
            <Lucide.Wallet className="size-4 text-brand-primary" />
          </div>
          <div className="text-xl font-bold tracking-tight text-brand-text sm:text-2xl">
            {`$${country.expenditure.single.toLocaleString()}`}
            <span className="text-xs font-normal text-brand-text-muted"> / mo</span>
          </div>
          <div className="text-xs text-brand-text-muted">
            {`Couple: ~$${country.expenditure.couple.toLocaleString()}/mo`}
          </div>
        </div>

        {/* Metric 2: Healthcare Rating */}
        <div className="flex flex-col gap-1.5 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-brand-text-lighter uppercase">
              Healthcare
            </span>
            <Lucide.HeartPulse className="size-4 text-brand-primary" />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex size-7 items-center justify-center rounded-lg border text-sm font-bold shadow-xs ${getGradeBg(
                country.ratings.healthcareQuality.grade
              )}`}
            >
              {country.ratings.healthcareQuality.grade}
            </span>
            <span className="text-base font-semibold text-brand-text sm:text-lg">
              {country.ratings.healthcareQuality.label}
            </span>
          </div>
          <div className="text-xs text-brand-text-muted">
            Public &amp; Private facilities
          </div>
        </div>

        {/* Metric 3: Visa Pathways & Ease */}
        <div className="flex flex-col gap-1.5 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-brand-text-lighter uppercase">
              Visa Pathway
            </span>
            <Lucide.FileCheck className="size-4 text-brand-primary" />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex size-7 items-center justify-center rounded-lg border text-sm font-bold shadow-xs ${getGradeBg(
                country.ratings.visaEase.grade
              )}`}
            >
              {country.ratings.visaEase.grade}
            </span>
            <span className="truncate text-base font-semibold text-brand-text sm:text-lg">
              {country.ratings.visaEase.label}
            </span>
          </div>
          <div className="truncate text-xs text-brand-text-muted">
            Mapped in {country.name} roadmap
          </div>
        </div>

        {/* Metric 4: Safety & Quality of Life */}
        <div className="flex flex-col gap-1.5 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-brand-text-lighter uppercase">
              Safety &amp; Stability
            </span>
            <Lucide.ShieldCheck className="size-4 text-brand-primary" />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex size-7 items-center justify-center rounded-lg border text-sm font-bold shadow-xs ${getGradeBg(
                country.ratings.personalSafety.grade
              )}`}
            >
              {country.ratings.personalSafety.grade}
            </span>
            <span className="text-base font-semibold text-brand-text sm:text-lg">
              {country.ratings.personalSafety.label}
            </span>
          </div>
          <div className="text-xs text-brand-text-muted">
            {country.ratings.politicalStability.label} Governance
          </div>
        </div>
      </div>
    </section>
  );
}
