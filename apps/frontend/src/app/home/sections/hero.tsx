import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Hero() {
  return (
    <section id="overview" className="mx-auto max-w-310 px-8">
      <div className="grid grid-cols-1 items-center gap-20 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))]">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-medium text-brand-primary">
            <span className="size-1.5 rounded-full bg-brand-primary"></span>
            Your retirement, in one place
          </span>

          <h1 className="max-w-7xl text-4xl leading-10 font-semibold tracking-tighter text-balance md:text-5xl md:leading-14 lg:text-6xl lg:leading-16">
            Organise, track and manage{" "}
            <span className="text-brand-primary">your retirement plan.</span>
          </h1>

          <p className="max-w-140 text-base leading-relaxed text-brand-text-muted">
            Retirement involves big decisions about money, health, lifestyle and
            where you want to live. RetireAway brings your destination research,
            planning, tracking and communications together in one workspace, so
            you can see where you are, stay on track and retire with confidence.
          </p>

          <div className="flex flex-wrap gap-3">
            <Wouter.Link href="/user/onboard">
              <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-7 py-4 text-base font-semibold text-brand-surface no-underline shadow-[0_12px_26px_-14px_rgba(28,59,48,0.75)] transition-colors hover:bg-brand-primary-dark">
                Start your plan
              </span>
            </Wouter.Link>
            <Wouter.Link href="/explore">
              <span className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-brand-base/20 bg-brand-surface-light px-7 py-4 text-base font-semibold text-brand-text no-underline transition-colors hover:border-brand-primary">
                Explore places
              </span>
            </Wouter.Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative min-h-95 overflow-hidden rounded-2xl bg-black md:h-132">
            <img
              className="absolute top-0 left-0 size-full object-cover object-[70%_center] opacity-95 lg:object-[start_center]"
              src="/images/retireaway-home-primary.png"
            />
          </div>

          <div className="absolute right-auto -bottom-1/3 -left-4 flex w-9/10 max-w-xs flex-col gap-4 rounded-lg border border-brand-base/20 bg-brand-surface-light p-4 shadow-xl lg:-bottom-12 lg:-left-12 lg:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold tracking-tight text-brand-text">
                Your Portugal plan
              </span>
              <span className="text-xs tracking-wide text-brand-text-lighter uppercase">
                Stage 2 of 5
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              <span className="h-1.5 rounded-sm bg-brand-primary"></span>
              <span className="h-1.5 rounded-sm bg-brand-base/10"></span>
              <span className="h-1.5 rounded-sm bg-brand-base/10"></span>
              <span className="h-1.5 rounded-sm bg-brand-base/10"></span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                  <Lucide.Check className="size-3 shrink-0" />
                </span>
                <span className="text-sm text-brand-text-lighter line-through">
                  Proof of income — uploaded
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                  <Lucide.Check className="size-3 shrink-0" />
                </span>
                <span className="text-sm text-brand-text-lighter line-through">
                  NIF number — appointment booked
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="size-5 rounded-full border-2 border-brand-base/30"></span>
                  <span className="text-sm font-medium text-brand-text">
                    Police certificate
                  </span>
                </span>

                <span className="rounded-full bg-brand-accent/10 px-2 py-1 text-xs font-semibold whitespace-nowrap text-brand-accent">
                  start by Sep 14
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="size-5 rounded-full border-[1.5px] border-brand-base/30"></span>
                <span className="text-sm font-medium text-brand-text">
                  Health insurance certificate
                </span>
              </div>
            </div>
            <div className="mt-1 border-t border-brand-base/10 pt-3 text-xs text-brand-text-muted">
              Next: intro call with your immigration adviser
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
