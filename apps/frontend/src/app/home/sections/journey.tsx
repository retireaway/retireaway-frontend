import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Journey() {
  return (
    <section id="journey" className="bg-brand-text">
      <div className="mx-auto max-w-310 px-6 py-20 lg:px-8 lg:py-24">
        <p className="text-xs font-normal tracking-widest text-brand-surface/50 uppercase">
          The journey
        </p>

        <div className="h-2" />

        <div className="flex flex-wrap items-start justify-between gap-6 lg:gap-8">
          <h2 className="max-w-140 text-2xl leading-snug font-semibold tracking-tight text-brand-surface lg:text-4xl">
            Your retirement journey, all in one place
          </h2>

          <p className="max-w-120 text-sm leading-relaxed text-brand-surface/70 lg:mt-2 lg:text-base">
            From choosing a place to preparing for retirement and settling in,
            keep your decisions and next steps connected.
          </p>
        </div>

        <div className="h-12 lg:h-16" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <JourneyCardChooseYourPlace
            number="01"
            title="Choose your place"
            description="Compare destinations, check how they fit your priorities, plan a visit and talk to people who know them. From London to Dorset, New York to Florida, or the UK to Thailand."
          />
          <JourneyCard
            number="02"
            title="Plan your finances"
            description="Organise your savings, investments, pensions and income. Keep track of the financial goals and questions connected to your retirement plans."
          />
          <JourneyCard
            number="03"
            title="Get ready"
            description="Bring together the tasks involved in preparing: housing, healthcare, banking and insurance. Add visa or residency steps where they apply."
          />
          <JourneyCard
            number="04"
            title="Retire and settle in"
            description="Put your plan into action. Manage the move if you’re relocating, set up your home and essential services, and keep track of your finances and ongoing tasks as you settle into retirement."
          />
        </div>

        <div className="h-12 lg:h-16" />

        <div className="flex flex-wrap items-center gap-6 rounded-xl bg-brand-surface/5 p-6 lg:gap-8 lg:p-8">
          <p className="min-w-70 grow text-lg font-medium tracking-tight text-brand-surface lg:text-xl">
            Already know where you want to live? Start building your plan. Still
            exploring? Compare your options.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Wouter.Link href="/explore">
              <div className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-surface px-6 py-3.5">
                <span className="text-sm font-semibold text-brand-text lg:text-base">
                  I know where I want to live
                </span>
                <Lucide.MoveRight className="size-4 shrink-0" />
              </div>
            </Wouter.Link>

            <Wouter.Link href="/compare">
              <span className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-surface/30 px-6 py-3.5">
                <span className="text-sm font-semibold text-brand-surface lg:text-base">
                  Help me compare places
                </span>

                <Lucide.MoveRight className="size-4 shrink-0 stroke-brand-surface" />
              </span>
            </Wouter.Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyCardChooseYourPlace({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-brand-primary-light/70 bg-brand-surface/7 p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-surface/40">
          {number}
        </span>
        <span className="text-xs font-medium tracking-wider text-brand-primary-light uppercase">
          Free
        </span>
      </div>

      <h3 className="text-lg leading-tight font-medium tracking-tight text-brand-surface lg:text-lg">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-brand-surface/70">
        {description}
      </p>

      <div className="grow" />

      <Wouter.Link
        href="/explore"
        className="inline-flex cursor-pointer items-center justify-between gap-4"
      >
        <p className="text-base font-semibold text-brand-primary-light">
          Start free
        </p>
        <Lucide.MoveRight className="size-5 stroke-brand-primary-light" />
      </Wouter.Link>
    </div>
  );
}

function JourneyCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-brand-surface/10 bg-brand-surface/5 p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-surface/40">
          {number}
        </span>
      </div>

      <h3 className="text-lg leading-tight font-medium tracking-tight text-brand-surface lg:text-lg">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-brand-surface/70">
        {description}
      </p>

      <div className="grow" />

      <Wouter.Link
        href="/user/onboard"
        className="inline-flex cursor-pointer items-center justify-between gap-4"
      >
        <p className="text-base font-semibold text-brand-surface/70">
          Get started
        </p>
        <Lucide.MoveRight className="size-5 stroke-brand-surface/70" />
      </Wouter.Link>
    </div>
  );
}
