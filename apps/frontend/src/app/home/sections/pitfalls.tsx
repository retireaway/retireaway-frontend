import * as Lucide from "lucide-react";
import * as Wouter from "wouter";

const FEATURES = [
  {
    icon: Lucide.Telescope,
    eyebrow: "Explore Hub",
    title: "62 destination guides & research library",
    description:
      "Filter destinations by budget, climate, visa ease, tax environment, healthcare, and English proficiency. Inspect full 10-metric ratings radars, visa pathways, tax rates, top cities, and curated resources.",
    href: "/explore",
    linkLabel: "Explore destinations",
  },
  {
    icon: Lucide.Sparkles,
    eyebrow: "Matchmaker",
    title: "Personalised 17-question ranking quiz",
    description:
      "Build your retirement persona around household size, monthly budget, climate, tax preferences, and timeline. Instantly rank all 62 destinations with matched criteria and trade-offs.",
    href: "/matchmaker/quiz",
    linkLabel: "Take matchmaker quiz",
  },
  {
    icon: Lucide.GitCompareArrows,
    eyebrow: "Head-to-Head Compare",
    title: "Editorial 2-country comparison",
    description:
      "Put two destinations side by side across 7 dedicated topics: overlaid radar chart, proportional cost bars, quality scorecard, visas and taxes, lifestyle, trade-offs, and popular cities.",
    href: "/compare",
    linkLabel: "Compare two countries",
  },
  {
    icon: Lucide.ClipboardList,
    eyebrow: "Plans & Tasks",
    title: "4-stage relocation checklists",
    description:
      "Turn any destination into an actionable plan seeded with tasks across Define, Prepare, Move, and Settle. Track status from Todo to Active to Done, set priorities, and add custom tasks.",
    href: "/plans",
    linkLabel: "Open plans",
  },
  {
    icon: Lucide.Calculator,
    eyebrow: "Financial Clarity",
    title: "30-year inflation-adjusted calculator",
    description:
      "Estimate monthly, annual, and 30-year inflated retirement costs tailored to your age, savings, and spending—displayed live in your preferred currency across the entire app.",
    href: "/calculator/portugal",
    linkLabel: "Try cost calculator",
  },
  {
    icon: Lucide.Briefcase,
    eyebrow: "Specialists & Shortlist",
    title: "Vetted local experts & saved bookmarks",
    description:
      "Browse immigration attorneys, cross-border tax advisers, and relocation firms by country and specialty, linked directly to plan tasks. Bookmark destinations, experts, and guides to your shortlist.",
    href: "/explore/specialists",
    linkLabel: "Browse specialists",
  },
] as const;

export function Pitfalls() {
  return (
    <section
      id="features"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Platform Capabilities
            </span>
            <h2 className="mt-1.5 max-w-xl text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              Everything you need to go from research to retirement
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Every tool shares your currency, matchmaker profile, and saved
            shortlist so research turns directly into action.
          </p>
        </div>

        {/* 6-cell architectural dashed grid */}
        <div className="mt-10 grid grid-cols-1 border border-dashed border-brand-base/30 bg-brand-surface-light md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const isTabletRight = index % 2 === 1;
            const isDesktopRight = index % 3 === 2;
            const isMobileLast = index === FEATURES.length - 1;
            const isTabletBottom = index >= FEATURES.length - 2;
            const isDesktopBottom = index >= FEATURES.length - 3;

            return (
              <article
                key={feature.title}
                className={`flex flex-col border-dashed border-brand-base/30 p-6 sm:p-7 ${
                  isTabletRight ? "md:border-r-0" : "md:border-r"
                } ${isDesktopRight ? "lg:border-r-0" : "lg:border-r"} ${
                  isMobileLast ? "" : "border-b"
                } ${isTabletBottom ? "md:border-b-0" : "md:border-b"} ${
                  isDesktopBottom ? "lg:border-b-0" : "lg:border-b"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
                    {feature.eyebrow}
                  </span>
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

                <div className="mt-5 pt-3 border-t border-brand-base/15">
                  <Wouter.Link
                    href={feature.href}
                    className="inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
                  >
                    <span>{feature.linkLabel}</span>
                    <Lucide.ArrowRight className="size-3.5" />
                  </Wouter.Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
