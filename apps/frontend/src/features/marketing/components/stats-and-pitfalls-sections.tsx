import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { buttonVariants } from "#/components/ui/button";
import { Eyebrow } from "#/components/ui/typography";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import { paths } from "#/config/paths";
import {
  getAllCountries,
  getAllResources,
  getAllSpecialists,
} from "#/data/catalog";

export function StatsSection() {
  const statsItems = [
    {
      value: String(getAllCountries().length),
      label: "Destination Guides",
      detail: "Living costs, ratings, visas, taxes & top cities",
    },
    {
      value: String(getAllSpecialists().length),
      label: "Vetted Specialists",
      detail: "Immigration lawyers, tax advisers & relocation firms",
    },
    {
      value: String(getAllResources().length),
      label: "Research Resources",
      detail: "Curated videos, expat dispatches & cost datasets",
    },
    {
      value: "4",
      label: "Planning Stages",
      detail: "Define, Prepare, Move & Settle checklists",
    },
  ] as const;

  return (
    <section className="border-b border-dashed border-brand-base/30 bg-brand-surface/40">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {statsItems.map((item, index) => {
          const isMobileRight = index % 2 === 1;
          const isDesktopLast = index === statsItems.length - 1;
          const isMobileTop = index < 2;

          return (
            <div
              key={item.label}
              className={`border-dashed border-brand-base/30 px-5 py-6 sm:px-8 ${
                isMobileRight ? "" : "border-r"
              } ${isDesktopLast ? "lg:border-r-0" : "lg:border-r"} ${
                isMobileTop ? "border-b lg:border-b-0" : ""
              }`}
            >
              <dt className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-primary uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 font-roboto-mono text-2xl font-medium tracking-tight text-brand-text sm:text-3xl">
                {item.value}
              </dd>
              <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                {item.detail}
              </p>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

type FeatureTileItem = {
  readonly icon: Lucide.LucideIcon;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly linkLabel: string;
};

function buildFeatureItems(destinationCount: number): readonly FeatureTileItem[] {
  return [
    {
      icon: Lucide.Telescope,
      eyebrow: "Explore Hub",
      title: `${String(destinationCount)} destination guides & research library`,
      description:
        "Filter destinations by budget, climate, visa ease, tax environment, healthcare, and English proficiency. Inspect full 10-metric ratings radars, visa pathways, tax rates, top cities, and curated resources.",
      href: paths.explore.hub.getHref(),
      linkLabel: "Explore destinations",
    },
    {
      icon: Lucide.Sparkles,
      eyebrow: "Matchmaker",
      title: `Personalised ${String(MATCHMAKER_QUESTION_COUNT)}-question ranking quiz`,
      description: `Build your retirement persona around household size, monthly budget, climate, tax preferences, and timeline. Instantly rank all ${String(destinationCount)} destinations with matched criteria and trade-offs.`,
      href: paths.matchmaker.quiz.getHref(),
      linkLabel: "Take matchmaker quiz",
    },
    {
      icon: Lucide.GitCompareArrows,
      eyebrow: "Head-to-Head Compare",
      title: "Editorial 2-country comparison",
      description:
        "Put two destinations side by side across 7 dedicated topics: overlaid radar chart, proportional cost bars, quality scorecard, visas and taxes, lifestyle, trade-offs, and popular cities.",
      href: paths.compare.getHref(),
      linkLabel: "Compare two countries",
    },
    {
      icon: Lucide.ClipboardList,
      eyebrow: "Plans & Tasks",
      title: "4-stage relocation checklists",
      description:
        "Turn any destination into an actionable plan seeded with tasks across Define, Prepare, Move, and Settle. Track status from Todo to Active to Done, set priorities, and add custom tasks.",
      href: paths.plans.getHref(),
      linkLabel: "Open plans",
    },
    {
      icon: Lucide.Calculator,
      eyebrow: "Financial Clarity",
      title: "30-year inflation-adjusted calculator",
      description:
        "Estimate monthly, annual, and 30-year inflated retirement costs tailored to your age, savings, and spending—displayed live in your preferred currency across the entire app.",
      href: paths.calculator.form.getHref("portugal"),
      linkLabel: "Try cost calculator",
    },
    {
      icon: Lucide.Briefcase,
      eyebrow: "Specialists & Shortlist",
      title: "Vetted local experts & saved bookmarks",
      description:
        "Browse immigration attorneys, cross-border tax advisers, and relocation firms by country and specialty, linked directly to plan tasks. Bookmark destinations, experts, and guides to your shortlist.",
      href: paths.explore.specialists.getHref(),
      linkLabel: "Browse specialists",
    },
  ];
}

function FeatureTileCard({
  feature,
  index,
  totalCount,
}: {
  readonly feature: FeatureTileItem;
  readonly index: number;
  readonly totalCount: number;
}) {
  const Icon = feature.icon;
  const isTabletRight = index % 2 === 1;
  const isDesktopRight = index % 3 === 2;
  const isMobileLast = index === totalCount - 1;
  const isTabletBottom = index >= totalCount - 2;
  const isDesktopBottom = index >= totalCount - 3;

  return (
    <article
      className={`flex flex-col border-dashed border-brand-base/30 p-6 sm:p-7 ${
        isTabletRight ? "md:border-r-0" : "md:border-r"
      } ${isDesktopRight ? "lg:border-r-0" : "lg:border-r"} ${
        isMobileLast ? "" : "border-b"
      } ${isTabletBottom ? "md:border-b-0" : "md:border-b"} ${
        isDesktopBottom ? "lg:border-b-0" : "lg:border-b"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <Eyebrow className="text-brand-primary">{feature.eyebrow}</Eyebrow>
        <div className="flex size-8 items-center justify-center border border-brand-base/20 bg-brand-surface/60 text-brand-primary">
          <Icon className="size-4" />
        </div>
      </div>

      <h3 className="mt-4 text-base font-semibold tracking-tight text-brand-text">
        {feature.title}
      </h3>

      <p className="mt-2.5 flex-1 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
        {feature.description}
      </p>

      <div className="mt-5 border-t border-brand-base/15 pt-3">
        <Wouter.Link
          href={feature.href}
          className={buttonVariants({ variant: "inlinePrimary", size: "inline" })}
        >
          <span>{feature.linkLabel}</span>
          <Lucide.ArrowRight className="size-3.5" />
        </Wouter.Link>
      </div>
    </article>
  );
}

export function FeaturesGridSection() {
  const features = buildFeatureItems(getAllCountries().length);

  return (
    <section
      id="features"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Platform Capabilities</Eyebrow>
            <h2 className="mt-1.5 max-w-xl text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              Everything you need to go from research to retirement
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Every tool shares your currency, matchmaker profile, and saved
            shortlist so research turns directly into action.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border border-dashed border-brand-base/30 bg-brand-surface-light md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureTileCard
              key={feature.title}
              feature={feature}
              index={index}
              totalCount={features.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
