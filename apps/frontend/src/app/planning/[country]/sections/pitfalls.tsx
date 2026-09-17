import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";

type PitfallsProps = {
  country: CountryT;
};

export function Pitfalls({ country }: PitfallsProps) {
  const traps = [
    {
      icon: Lucide.FileClock,
      title: "Collecting documents in the wrong order",
      problem: `Police background checks, medical clearances, and apostilles for ${country.name} have strict shelf lives (typically 90 to 180 days). Start them too early and they expire before your consulate appointment.`,
      solution: `Retireaway automatically calculates start dates backwards from your targeted visa appointment, ensuring every document is fresh.`,
    },
    {
      icon: Lucide.Receipt,
      title: "Assuming your pension travels tax-free",
      problem: `How foreign pensions, annuities, and capital gains are taxed in ${country.name} depends strictly on double-tax treaties and the exact day you establish local tax residency.`,
      solution: `We map the cross-border tax implications early and introduce vetted tax advisers before you make irreversible financial moves.`,
    },
    {
      icon: Lucide.MapPinCheckInside,
      title: "The post-arrival void & missed deadlines",
      problem: `The most common reason relocations falter isn't the visa — it's the chaotic first 90 days after landing: registering with local health centres, converting driving licenses, and residency card pickups.`,
      solution: `Our Settle In stage provides a month-by-month checklist and vetted settling-in partners so you are never left guessing.`,
    },
  ];

  return (
    <section className="mx-auto max-w-310 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-3">
        <span className="text-xs font-bold tracking-widest text-brand-accent uppercase">
          Avoidable Relocation Traps
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-brand-text sm:text-4xl">
          4 in 5 retirees hit preventable delays in {country.name}.
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-brand-text-muted sm:text-base">
          Moving abroad is complicated when done through scattered forum threads. Here are the three most common pitfalls Retireaway prevents.
        </p>
      </div>

      {/* 3 Trap Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {traps.map((t, idx) => {
          const Icon = t.icon;
          return (
            <div
              key={t.title}
              className="flex flex-col gap-4 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-6 shadow-sm transition-all hover:border-brand-primary/30 hover:shadow-md"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                <Icon className="size-5" />
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-wider text-brand-accent uppercase">
                  Trap 0{idx + 1}
                </span>
                <h3 className="mt-1 text-lg font-bold text-brand-text">
                  {t.title}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
                {t.problem}
              </p>

              <div className="mt-auto border-t border-brand-base/8 pt-4">
                <div className="flex items-start gap-2 text-xs font-semibold text-brand-primary">
                  <Lucide.CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                  <span>How Retireaway solves it: {t.solution}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
