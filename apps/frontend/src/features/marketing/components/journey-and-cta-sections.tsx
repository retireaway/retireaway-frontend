import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { buttonVariants } from "#/components/ui/button";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import { paths } from "#/config/paths";
import { getAllCountries } from "#/data/catalog";
import { useSession } from "#/lib/contexts/session-context";

type JourneyStageCard = {
  readonly number: string;
  readonly name: string;
  readonly badge: string | undefined;
  readonly description: string;
  readonly href: string;
  readonly cta: string;
  readonly isHighlighted: boolean;
};

function buildJourneyStages(destinationCount: number): readonly JourneyStageCard[] {
  return [
    {
      number: "01",
      name: "Define",
      badge: "Free",
      description: `Explore ${String(destinationCount)} destination guides, answer the ${String(MATCHMAKER_QUESTION_COUNT)}-question matchmaker quiz, compare two favourites head to head, and build your shortlist.`,
      href: paths.explore.hub.getHref(),
      cta: "Start exploring",
      isHighlighted: true,
    },
    {
      number: "02",
      name: "Prepare",
      badge: undefined,
      description:
        "Model 30-year inflation-adjusted costs in your currency, review residency visas and tax rules, and connect with vetted local specialists.",
      href: paths.compare.getHref(),
      cta: "Compare options",
      isHighlighted: false,
    },
    {
      number: "03",
      name: "Move",
      badge: undefined,
      description:
        "Turn your chosen destination into an actionable plan with document, visa, banking, insurance, and housing tasks tracked step by step.",
      href: paths.plans.getHref(),
      cta: "View planning",
      isHighlighted: false,
    },
    {
      number: "04",
      name: "Settle",
      badge: undefined,
      description:
        "Complete local registrations, healthcare enrollment, and ongoing financial check-ins as you settle into life in your new home.",
      href: paths.workspace.getHref(),
      cta: "Open workspace",
      isHighlighted: false,
    },
  ];
}

function JourneyStageCell({
  stage,
  index,
  totalCount,
}: {
  readonly stage: JourneyStageCard;
  readonly index: number;
  readonly totalCount: number;
}) {
  const isTabletRight = index % 2 === 1;
  const isDesktopLast = index === totalCount - 1;
  const isTabletTop = index < 2;

  return (
    <div
      className={`flex flex-col border-dashed border-brand-surface/20 p-6 ${
        stage.isHighlighted ? "bg-brand-surface/10" : "bg-brand-surface/3"
      } ${isTabletRight ? "md:border-r-0" : "md:border-r"} ${
        isDesktopLast ? "lg:border-r-0" : "lg:border-r"
      } ${index === totalCount - 1 ? "" : "border-b"} ${
        isTabletTop ? "md:border-b lg:border-b-0" : "md:border-b-0"
      }`}
    >
      <div className="flex items-center justify-between font-roboto-mono text-[11px]">
        <span className="text-brand-surface/45">{stage.number}</span>
        {stage.badge !== undefined && (
          <span className="text-[10px] tracking-wider text-brand-primary-light uppercase">
            {stage.badge}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-medium tracking-tight text-brand-surface">
        {stage.name}
      </h3>

      <p className="mt-2.5 flex-1 text-xs leading-relaxed text-brand-surface/70 sm:text-sm">
        {stage.description}
      </p>

      <div className="mt-6 border-t border-brand-surface/15 pt-4">
        <Wouter.Link
          href={stage.href}
          className={`inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium underline underline-offset-4 transition-colors ${
            stage.isHighlighted
              ? "text-brand-primary-light hover:text-white"
              : "text-brand-surface/80 hover:text-white"
          }`}
        >
          <span>{stage.cta}</span>
          <Lucide.ArrowRight className="size-3.5" />
        </Wouter.Link>
      </div>
    </div>
  );
}

export function JourneyStagesSection() {
  const stages = buildJourneyStages(getAllCountries().length);

  return (
    <section
      id="journey"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 bg-brand-text px-5 py-16 text-brand-surface sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-surface/55 uppercase">
              The 4 Stages
            </span>
            <h2 className="mt-1.5 max-w-xl text-2xl font-normal tracking-tight text-brand-surface sm:text-3xl">
              Your retirement journey, structured from day one
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-brand-surface/70 sm:text-sm">
            Every plan inside RetireAway follows four clear stages so big
            decisions break down into manageable steps.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border border-dashed border-brand-surface/20 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, index) => (
            <JourneyStageCell
              key={stage.number}
              stage={stage}
              index={index}
              totalCount={stages.length}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-brand-surface/15 bg-brand-surface/5 p-6 lg:flex-row lg:items-center">
          <p className="max-w-xl text-sm leading-relaxed font-medium text-brand-surface sm:text-base">
            Already have a destination in mind? Create your plan right away.
            Still narrowing down options? Run the matchmaker or compare places.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Wouter.Link
              href={paths.plans.getHref()}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-surface px-5 text-xs font-semibold text-brand-text transition-colors hover:bg-white"
            >
              <span>Build a plan</span>
              <Lucide.ArrowRight className="size-3.5" />
            </Wouter.Link>

            <Wouter.Link
              href={paths.matchmaker.quiz.getHref()}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-surface/30 px-5 text-xs font-medium text-brand-surface transition-colors hover:border-brand-surface hover:bg-brand-surface/10"
            >
              <span>Take matchmaker quiz</span>
              <Lucide.Sparkles className="size-3.5" />
            </Wouter.Link>
          </div>
        </div>
      </div>
    </section>
  );
}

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

export function FinalCtaSection() {
  const session = useSession();
  const isSignedIn = session.tag === "Authenticated";
  const actionHref = isSignedIn
    ? paths.workspace.getHref()
    : paths.auth.login.getHref();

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
                href={actionHref}
                className={buttonVariants({
                  variant: "inverse",
                  size: "lg",
                  className: "gap-2",
                })}
              >
                <span>{isSignedIn ? "Open workspace" : "Start your plan"}</span>
                <Lucide.ArrowRight className="size-4" />
              </Wouter.Link>

              <Wouter.Link
                href={paths.explore.hub.getHref()}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-surface/30 px-6 text-sm font-medium text-brand-surface transition-colors hover:border-brand-surface hover:bg-brand-surface/10"
              >
                <span>Browse destinations</span>
              </Wouter.Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {POSTCARDS.map((card) => (
              <Wouter.Link
                key={card.slug}
                href={paths.explore.destination.getHref(card.slug)}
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
