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
          <h2 className="max-w-120 text-2xl leading-snug font-semibold tracking-tight text-brand-surface lg:text-4xl">
            Five stages. We're beside you for all of them.
          </h2>

          <p className="max-w-120 text-sm leading-relaxed text-brand-surface/70 lg:mt-2 lg:text-base">
            Most services stop at the decision. That's the easy part — and the
            first of five.
          </p>
        </div>

        <div className="h-12 lg:h-16" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <JourneyCardChooseYourPlace
            number="01"
            title="Choose your place"
            description="Countries that fit your money, health and family — and that you'll actually qualify for."
          />
          <JourneyCard
            number="02"
            title="Plan your finances"
            description="What the move really costs, where your pension gets taxed, and the currency decisions to make early."
          />
          <JourneyCard
            number="03"
            title="Get ready"
            description="Your visa requirements in order with dates, the house, and thirty years of belongings. We hold the checklist."
          />
          <JourneyCard
            number="04"
            title="Make the move"
            description="We track your submission and tell you when to fly, and who'll meet you at the other end."
          />
          <JourneyCard
            number="05"
            title="Settle in"
            description="Renewals, day counts, policy alerts — and people who moved to the same place a year ahead of you."
          />
        </div>

        <div className="h-12 lg:h-16" />

        <div className="flex flex-wrap items-center gap-6 rounded-xl bg-brand-surface/5 p-6 lg:gap-8 lg:p-8">
          <p className="min-w-70 grow text-lg font-medium tracking-tight text-brand-surface lg:text-xl">
            Stage one takes four minutes. It's the one nobody starts.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Wouter.Link href="/explore">
              <div className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-surface px-6 py-3.5">
                <span className="text-sm font-semibold text-brand-text lg:text-base">
                  I know where I'm going
                </span>
                <Lucide.MoveRight className="size-4 shrink-0" />
              </div>
            </Wouter.Link>

            <Wouter.Link href="/matchmaker">
              <span className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-surface/30 px-6 py-3.5">
                <span className="text-sm font-semibold text-brand-surface lg:text-base">
                  Help me choose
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
        href="/matchmaker"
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
        href="#"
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
