import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useSession } from "#/contexts/session";

const WITHOUT_ITEMS = [
  "Destination research scattered across bookmarks, notes, and outdated forums",
  "Cost estimates disconnected from local inflation, currency rates, and tax rules",
  "Visa requirements, healthcare steps, and deadlines tracked in separate spreadsheets",
  "Unclear which local advisers to trust or what step to take next",
] as const;

const WITH_ITEMS = [
  "62 structured destination guides and head-to-head comparisons in one place",
  "Live multi-currency 30-year cost projections alongside visa and tax snapshots",
  "4-stage retirement plans with prioritised tasks connected to vetted specialists",
  "One calm workspace showing your progress, persona, shortlist, and next task",
] as const;

export function Compare() {
  const session = useSession();
  const startHref =
    session.tag === "Authenticated" ? "/workspace" : "/auth/login";

  return (
    <section
      id="why"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Why RetireAway
          </span>
          <h2 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            From scattered tabs to one organised plan
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Retirement planning spans months of research, financial checks, and
            paperwork. RetireAway connects every piece in one workspace.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Without RetireAway */}
          <div className="flex flex-col border border-brand-base/20 bg-brand-surface/50 p-6 sm:p-8">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Without RetireAway
            </span>
            <h3 className="mt-1.5 text-xl font-medium tracking-tight text-brand-text-muted">
              Scattered planning
            </h3>

            <ul className="mt-6 flex flex-col gap-4">
              {WITHOUT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border border-brand-base/20 bg-brand-surface-light text-brand-text-light">
                    <Lucide.X className="size-3" />
                  </span>
                  <span className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* With RetireAway */}
          <div className="flex flex-col border border-brand-primary bg-brand-primary p-6 text-brand-surface sm:p-8">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-surface/65 uppercase">
              With RetireAway
            </span>
            <h3 className="mt-1.5 text-xl font-medium tracking-tight text-brand-surface">
              One connected workspace
            </h3>

            <ul className="mt-6 flex flex-1 flex-col gap-4">
              {WITH_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-brand-surface/15 text-brand-surface">
                    <Lucide.Check className="size-3" />
                  </span>
                  <span className="text-xs leading-relaxed text-brand-surface/90 sm:text-sm">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-brand-surface/15 pt-5">
              <Wouter.Link
                href={startHref}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-surface px-5 text-xs font-semibold text-brand-primary transition-colors hover:bg-white"
              >
                <span>
                  {session.tag === "Authenticated"
                    ? "Open workspace"
                    : "Start your plan"}
                </span>
                <Lucide.ArrowRight className="size-3.5" />
              </Wouter.Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
