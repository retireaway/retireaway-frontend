import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-310 px-6 py-16 lg:px-8 lg:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-dark p-8 text-brand-surface shadow-2xl sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column Text Content */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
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

          {/* Right Column: Disorganized / Scattered Photo Collage */}
          <div className="relative mx-auto flex h-[400px] w-full max-w-lg items-center justify-center sm:h-[450px] lg:col-span-6 lg:max-w-none">
            {/* Ambient subtle glow behind collage */}
            <div className="pointer-events-none absolute size-64 rounded-full bg-brand-primary-light/20 blur-3xl sm:size-80" />

            {/* Photo 1: Back-Left tilted */}
            <div className="group absolute top-2 left-0 z-10 w-48 -rotate-6 transition-all duration-300 hover:z-30 hover:scale-105 hover:rotate-0 sm:top-4 sm:left-4 sm:w-60 sm:-rotate-7">
              <div className="rounded-lg border border-brand-surface/40 bg-brand-surface p-1.5 pb-2.5 shadow-2xl shadow-black/50 transition-shadow duration-300 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.6)] sm:p-2 sm:pb-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-neutral-100">
                  <img
                    src="/images/retirement-plan-cta.jpg"
                    alt="Algarve, Portugal"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-1.5 px-1">
                  <span className="font-roboto-mono text-xs font-semibold tracking-tight text-brand-text">
                    Algarve, Portugal
                  </span>
                </div>
              </div>
            </div>

            {/* Photo 2: Back-Right tilted */}
            <div className="group absolute top-6 right-0 z-10 w-44 rotate-6 transition-all duration-300 hover:z-30 hover:scale-105 hover:rotate-0 sm:top-10 sm:right-4 sm:w-56 sm:rotate-7">
              <div className="rounded-lg border border-brand-surface/40 bg-brand-surface p-1.5 pb-2.5 shadow-2xl shadow-black/50 transition-shadow duration-300 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.6)] sm:p-2 sm:pb-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-neutral-100">
                  <img
                    src="/images/matcher/household/option_couple_wine_terrace.jpg"
                    alt="Tuscany, Italy"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-1.5 px-1">
                  <span className="font-roboto-mono text-xs font-semibold tracking-tight text-brand-text">
                    Tuscany, Italy
                  </span>
                </div>
              </div>
            </div>

            {/* Photo 3: Foreground Center, Dominant & overlapping */}
            <div className="group absolute bottom-0 left-1/2 z-20 w-56 -translate-x-1/2 -rotate-1 transition-all duration-300 hover:z-30 hover:scale-105 hover:rotate-0 sm:bottom-2 sm:w-72">
              <div className="rounded-lg border border-brand-surface/60 bg-brand-surface p-1.5 pb-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] transition-shadow duration-300 group-hover:shadow-[0_30px_70px_rgba(0,0,0,0.8)] sm:p-2 sm:pb-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-neutral-100">
                  <img
                    src="/images/retirement-village-stroll.jpg"
                    alt="Costa del Sol, Spain"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-1.5 px-1">
                  <span className="font-roboto-mono text-xs font-semibold tracking-tight text-brand-text">
                    Costa del Sol, Spain
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
