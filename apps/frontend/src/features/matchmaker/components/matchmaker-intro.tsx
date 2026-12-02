import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { buttonVariants } from "#/components/ui/button";
import { MetricGrid } from "#/components/ui/metric-grid";
import { MutedText, PageTitle } from "#/components/ui/typography";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import { paths } from "#/config/paths";

const INTRO_PILLARS = [
  {
    step: "01 · Persona",
    description:
      "Capture household size, monthly budget, climate, and dealbreakers.",
  },
  {
    step: "02 · Rankings",
    description:
      "See transparent pass/trade-off breakdowns and 30-year cost estimates.",
  },
  {
    step: "03 · Plans",
    description:
      "Turn any top match into a 34-step relocation checklist in one click.",
  },
] as const;

export function MatchmakerIntro() {
  return (
    <div className="max-w-2xl">
      <PageTitle>Retirement Matchmaker</PageTitle>
      <MutedText className="mt-3">
        Build your retirement persona in {MATCHMAKER_QUESTION_COUNT} quick
        questions. RetireAway scores destinations against your budget, climate,
        language, tax, and visa preferences.
      </MutedText>

      <MetricGrid.Root className="mt-8 grid-cols-1 bg-transparent sm:grid-cols-3">
        {INTRO_PILLARS.map((pillar, index) => (
          <MetricGrid.Cell
            key={pillar.step}
            className={
              index < INTRO_PILLARS.length - 1
                ? "border-b px-4 py-3.5 sm:border-r sm:border-b-0"
                : "px-4 py-3.5"
            }
          >
            <MetricGrid.Label className="text-[10px]">
              {pillar.step}
            </MetricGrid.Label>
            <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
              {pillar.description}
            </p>
          </MetricGrid.Cell>
        ))}
      </MetricGrid.Root>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Wouter.Link
          href={paths.matchmaker.quiz.getHref()}
          className={buttonVariants({
            variant: "primary",
            size: "md",
            className: "h-10 px-6",
          })}
        >
          <Lucide.Sparkles className="size-3.5" />
          Start Matchmaker Quiz
        </Wouter.Link>

        <Wouter.Link
          href={paths.explore.hub.getHref()}
          className={buttonVariants({ variant: "inlineMuted", size: "inline" })}
        >
          Or browse all destinations
        </Wouter.Link>
      </div>
    </div>
  );
}
