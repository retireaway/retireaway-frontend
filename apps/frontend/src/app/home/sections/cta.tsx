import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useSession } from "#/contexts/session";

const POSTCARDS = [
  {
    src: "/images/retirement-plan-cta.jpg",
    label: "Algarve, Portugal",
    slug: "portugal",
  },
  {
    src: "/images/matcher/household/option_couple_wine_terrace.jpg",
    label: "Tuscany, Italy",
    slug: "italy",
  },
  {
    src: "/images/retirement-village-stroll.jpg",
    label: "Costa del Sol, Spain",
    slug: "spain",
  },
] as const;

export function FinalCta() {
  const session = useSession();
  const isSignedIn = session.tag === "Authenticated";

  return (
    <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-6xl border border-brand-primary bg-brand-primary p-7 text-brand-surface sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-2 border border-brand-surface/20 bg-brand-surface/10 px-3 py-1 font-roboto-mono text-[10px] tracking-wider text-brand-primary-light uppercase">
              <span className="size-1.5 rounded-full bg-brand-primary-light" />
              Ready when you are
            </span>

            <h2 className="mt-4 text-2xl font-normal tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Bring your retirement plan together
            </h2>

            <p className="mt-3 max-w-lg text-xs leading-relaxed text-brand-surface/80 sm:text-sm">
              Start by exploring destinations, scoring your matchmaker fit, or
              setting up your workspace to track tasks from Define to Settle.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Wouter.Link
                href={isSignedIn ? "/workspace" : "/auth/login"}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-surface px-6 text-sm font-semibold text-brand-primary transition-colors hover:bg-white"
              >
                <span>
                  {isSignedIn ? "Open workspace" : "Start your plan"}
                </span>
                <Lucide.ArrowRight className="size-4" />
              </Wouter.Link>

              <Wouter.Link
                href="/explore"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-surface/30 px-6 text-sm font-medium text-brand-surface transition-colors hover:border-brand-surface hover:bg-brand-surface/10"
              >
                <span>Browse destinations</span>
              </Wouter.Link>
            </div>
          </div>

          {/* Clean architectural postcard strip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {POSTCARDS.map((card) => (
              <Wouter.Link
                key={card.slug}
                href={`/explore/destinations/${card.slug}`}
                className="group flex flex-col border border-brand-surface/25 bg-brand-surface p-2 transition-transform hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-surface-light">
                  <img
                    src={card.src}
                    alt={card.label}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 px-0.5 font-roboto-mono text-[10px] font-medium text-brand-text">
                  {card.label}
                </span>
              </Wouter.Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
