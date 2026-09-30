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

          {/* Right Column: Bento Grid of Retirement Moments */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Featured Dominant Tile */}
              <div className="group relative col-span-12 aspect-[4/3] overflow-hidden rounded-2xl border border-brand-surface/15 shadow-xl transition-all duration-300 hover:border-brand-surface/30 sm:col-span-7 sm:aspect-auto sm:h-96">
                <img
                  src="/images/retirement-plan-cta.jpg"
                  alt="Couple enjoying morning coffee on a Mediterranean coastal terrace"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium text-brand-surface backdrop-blur-md">
                  Coastal living
                </span>
              </div>

              {/* Stacked Right Tiles */}
              <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-5 sm:grid-cols-1 sm:gap-4">
                {/* Top Tile */}
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-surface/15 shadow-xl transition-all duration-300 hover:border-brand-surface/30 sm:aspect-auto sm:h-[184px]">
                  <img
                    src="/images/retirement-village-stroll.jpg"
                    alt="Couple strolling through a sunlit Mediterranean village"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-brand-surface backdrop-blur-md">
                    Local life
                  </span>
                </div>

                {/* Bottom Tile */}
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-surface/15 shadow-xl transition-all duration-300 hover:border-brand-surface/30 sm:aspect-auto sm:h-[184px]">
                  <img
                    src="/images/matcher/household/option_couple_wine_terrace.jpg"
                    alt="Couple enjoying sunset wine on a scenic terrace"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-brand-surface backdrop-blur-md">
                    Wine & dining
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
