import * as React from "react";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import type { SpecialistT } from "#/types/specialist";
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };

type SpecialistsProps = {
  country: CountryT;
};

export function Specialists({ country }: SpecialistsProps) {
  // Find directly matched specialists for this country
  const matchedSpecialists = React.useMemo(
    () =>
      (SPECIALISTS as SpecialistT[]).filter(
        (s) => s.country?.toLowerCase() === country.slug.toLowerCase()
      ),
    [country.slug]
  );

  const defaultCategories = [
    {
      title: "Immigration & Visa Counsel",
      desc: `Specialists in ${country.name} retiree visa filings, consulate appointments, income verification, and renewals.`,
      icon: Lucide.Landmark,
      tag: "Visas & Permits",
    },
    {
      title: "Cross-Border Tax Advisory",
      desc: `Certified advisers on bilateral tax treaties, pension transfers, and local tax residency rules in ${country.name}.`,
      icon: Lucide.Calculator,
      tag: "Tax & Wealth",
    },
    {
      title: "Retiree-Friendly Housing",
      desc: `Local relocation agents assisting with 12-month lease contracts compliant with ${country.name} immigration requirements.`,
      icon: Lucide.Building2,
      tag: "Long-term Rentals",
    },
    {
      title: "Expat Health Cover",
      desc: `Specialized international health insurers providing comprehensive policies compliant with visa filing rules.`,
      icon: Lucide.HeartHandshake,
      tag: "Health & Care",
    },
  ];

  return (
    <section className="mx-auto max-w-310 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-3">
        <span className="text-xs font-bold tracking-widest text-brand-primary uppercase">
          Vetted Partner Network
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-brand-text sm:text-4xl">
          Your vetted specialist network in {country.name}
        </h2>
        <p className="max-w-2xl text-sm text-brand-text-muted sm:text-base">
          No cold-searching Google hoping an adviser is reputable. We vet every partner and introduce them at the exact milestone each one matters.
        </p>
      </div>

      {matchedSpecialists.length > 0 ? (
        /* Real Matched Specialists Grid */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {matchedSpecialists.map((specialist) => (
            <div
              key={specialist.id}
              className="flex flex-col gap-4 rounded-2xl border border-brand-base/12 bg-brand-surface-light p-5 shadow-xs transition-all hover:border-brand-primary/40 hover:shadow-md"
            >
              {/* Specialist Image / Logo */}
              <div className="relative h-36 w-full overflow-hidden rounded-xl bg-neutral-100">
                {specialist.coverImage === "" ? (
                  <div className="flex size-full items-center justify-center bg-brand-surface text-brand-primary">
                    <Lucide.Briefcase className="size-8" />
                  </div>
                ) : (
                  <img
                    src={specialist.coverImage}
                    alt={specialist.name}
                    className="size-full object-cover"
                  />
                )}
                {specialist.partnered && (
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-brand-primary px-2.5 py-0.5 text-[10px] font-bold text-white uppercase shadow-sm">
                    Verified Partner
                  </span>
                )}
              </div>

              {/* Title & Tags */}
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {specialist.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-brand-base/5 px-2 py-0.5 text-[10px] font-semibold text-brand-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-2 text-base font-bold text-brand-text">
                  {specialist.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-brand-text-muted">
                  {specialist.description}
                </p>
              </div>

              {/* Action */}
              <div className="mt-auto flex items-center justify-between border-t border-brand-base/8 pt-3 text-xs">
                <span className="text-brand-text-lighter">
                  {specialist.location}
                </span>
                <span className="font-semibold text-brand-primary">
                  Available in Roadmap →
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Curated Categories for Country */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {defaultCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="flex flex-col gap-3 rounded-2xl border border-brand-base/12 bg-brand-surface-light p-5 shadow-xs transition-all hover:border-brand-primary/30 hover:shadow-md"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Icon className="size-5" />
                </div>
                <span className="text-[10px] font-bold tracking-wider text-brand-primary uppercase">
                  {cat.tag}
                </span>
                <h3 className="text-base font-bold text-brand-text">
                  {cat.title}
                </h3>
                <p className="text-xs leading-relaxed text-brand-text-muted">
                  {cat.desc}
                </p>
                <div className="mt-auto border-t border-brand-base/8 pt-3 text-xs font-semibold text-brand-primary">
                  Introduced at your target milestone
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
