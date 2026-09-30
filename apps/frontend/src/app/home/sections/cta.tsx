import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-310 px-6 py-16 lg:px-8 lg:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-dark p-8 text-brand-surface shadow-2xl sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column Text Content */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-surface/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-primary-light uppercase">
              <span className="size-1.5 rounded-full bg-brand-primary-light"></span>
              One Workspace
            </span>

            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl leading-tight">
              Bring your retirement plan together
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-brand-surface/85 lg:text-lg">
              Organise your research and tasks. Track your progress. Get expert
              guidance and support. All in one place.
            </p>

            <div className="pt-2">
              <Wouter.Link href="/user/onboard">
                <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-surface px-8 py-4 text-base font-semibold text-brand-primary no-underline shadow-lg transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-surface focus-visible:outline-none">
                  Start your plan
                  <Lucide.ArrowRight className="size-4 shrink-0 stroke-brand-primary" />
                </span>
              </Wouter.Link>
            </div>
          </div>

          {/* Right Column Framed Photograph */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand-surface/15 shadow-2xl sm:aspect-[16/10] lg:aspect-auto lg:h-88">
              <img
                src="/images/retirement-plan-cta.jpg"
                alt="Couple planning their retirement together on a sunny Mediterranean terrace"
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
