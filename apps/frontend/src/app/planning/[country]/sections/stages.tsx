import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";

type StagesProps = {
  country: CountryT;
};

export function Stages({ country }: StagesProps) {
  const stageList = [
    {
      num: "01",
      name: "Choose Your Place",
      badge: "Free Match",
      description: `Evaluate ${country.name} against your monthly budget, healthcare priorities, climate preference, and family status.`,
      icon: Lucide.Compass,
    },
    {
      num: "02",
      name: "Plan Your Finances",
      badge: "Tax & Budget",
      description: `Understand the real landing costs in ${country.name}, foreign pension taxation treaties, and currency transfers before you move funds.`,
      icon: Lucide.Coins,
    },
    {
      num: "03",
      name: "Get Ready",
      badge: "Docs & Visas",
      description: `Your ${country.name} visa requirements in chronological order with exact dates, apostille sequencing, and background checks.`,
      icon: Lucide.ClipboardCheck,
    },
    {
      num: "04",
      name: "Make the Move",
      badge: "Flights & Entry",
      description: `We track your visa submission window, tell you the exact optimal date to fly, and connect you with local arrival support.`,
      icon: Lucide.Plane,
    },
    {
      num: "05",
      name: "Settle In",
      badge: "12-Mo Support",
      description: `Permit collection, registering with local clinics, driver's license conversion, and introductions to expat communities.`,
      icon: Lucide.Home,
    },
  ];

  return (
    <section className="bg-brand-text py-16 text-brand-surface sm:py-20">
      <div className="mx-auto max-w-310 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-brand-primary-light uppercase">
              The Complete Relocation Journey
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Five stages. Beside you for all of them.
            </h2>
          </div>
          <p className="max-w-md text-sm text-stone-300 sm:text-base">
            Most resources stop the moment you pick a destination. Retireaway stays with you until {country.name} feels like home.
          </p>
        </div>

        {/* 5 Stage Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stageList.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs transition-all hover:border-brand-primary-light/40 hover:bg-white/8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-primary-light">
                    {st.num}
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-stone-300 uppercase">
                    {st.badge}
                  </span>
                </div>

                <div className="flex size-9 items-center justify-center rounded-lg bg-brand-primary/40 text-brand-primary-light">
                  <Icon className="size-4.5" />
                </div>

                <h3 className="text-base font-bold text-white">
                  {st.name}
                </h3>

                <p className="text-xs leading-relaxed text-stone-300">
                  {st.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
