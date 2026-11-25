import * as React from "react";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import type { PlanTaskItemT } from "#/types/planning";
import { isValidEmail } from "#/utils";

type HeroProps = {
  readonly country: CountryT;
  readonly tasks: readonly PlanTaskItemT[];
};

export function Hero({ country, tasks }: HeroProps) {
  const [email, setEmail] = React.useState("");
  const [notifyStatus, setNotifyStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  function handleNotify(event: React.ChangeEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setNotifyStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setNotifyStatus("loading");
    setErrorMessage("");

    setTimeout(() => {
      setNotifyStatus("success");
      try {
        const raw = localStorage.getItem("retireaway_waitlist");
        const existing: Record<string, unknown> =
          raw === null ? {} : (JSON.parse(raw) as Record<string, unknown>);
        existing[country.slug] = { email, timestamp: new Date().toISOString() };
        localStorage.setItem("retireaway_waitlist", JSON.stringify(existing));
      } catch {
        // Ignore storage errors
      }
    }, 600);
  }

  const sampleTasks = tasks.slice(0, 3);

  return (
    <section id="overview" className="mx-auto max-w-310 px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))]">
        {/* Left Column: Text & Actions */}
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-medium text-brand-primary">
            <span className="size-1.5 rounded-full bg-brand-accent" />
            {country.name} roadmap
          </span>

          <h1 className="max-w-7xl text-4xl leading-10 font-semibold tracking-tighter text-balance md:text-5xl md:leading-14 lg:text-6xl lg:leading-16">
            Organise, track and manage{" "}
            <span className="text-brand-primary">
              your {country.name} retirement.
            </span>
          </h1>

          <p className="max-w-140 text-lg leading-relaxed text-brand-text-muted">
            Visas, income thresholds, healthcare and settlement logistics
            brought together into one dated plan. Know where you stand, what to
            do next, and move with confidence.
          </p>

          {/* Main Action: Notify Feature as Primary CTA */}
          <div className="w-full max-w-120">
            {notifyStatus === "success" ? (
              <div className="flex items-center gap-3 rounded-2xl border border-brand-primary/20 bg-brand-primary/10 p-4 text-sm font-medium text-brand-primary">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                  <Lucide.Check className="size-3.5" />
                </div>
                <div>
                  <div className="font-semibold text-brand-text">
                    You're on the priority list!
                  </div>
                  <div className="text-xs text-brand-text-muted">
                    We'll notify you at <strong>{email}</strong> the moment the
                    complete {country.name} roadmap and visa guides go live.
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNotify} className="flex flex-col gap-2">
                <div className="flex flex-col items-stretch gap-1.5 rounded-2xl border border-brand-base/20 bg-brand-surface-light p-1 shadow-xs transition-colors focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/10 sm:flex-row sm:items-center sm:rounded-full">
                  <div className="flex flex-1 items-center pl-3">
                    <Lucide.Mail className="size-4 shrink-0 text-brand-text-lighter" />
                    <label htmlFor="country-email-input" className="sr-only">
                      Email address for {country.name} roadmap launch
                    </label>
                    <input
                      id="country-email-input"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (notifyStatus === "error") setNotifyStatus("idle");
                      }}
                      placeholder={`Enter your email for ${country.name} launch`}
                      className="w-full bg-transparent px-2.5 py-2 text-sm text-brand-text placeholder:text-brand-text-lighter focus:outline-hidden"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={notifyStatus === "loading"}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-surface shadow-[0_8px_18px_-8px_rgba(28,59,48,0.75)] transition-colors hover:bg-brand-primary-dark disabled:opacity-75"
                  >
                    {notifyStatus === "loading" ? (
                      "Saving..."
                    ) : (
                      <>
                        <span>Notify me</span>
                        <Lucide.ArrowRight className="size-3.5" />
                      </>
                    )}
                  </button>
                </div>
                {notifyStatus === "error" && (
                  <span className="px-3 text-xs text-brand-accent">
                    {errorMessage}
                  </span>
                )}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3 pt-0.5 text-xs text-brand-text-muted">
                  <span className="flex items-center gap-1">
                    <Lucide.Check className="size-3 text-brand-primary" />
                    Priority roadmap access
                  </span>
                  <span className="flex items-center gap-1">
                    <Lucide.Check className="size-3 text-brand-primary" />
                    Visa pre-check summary
                  </span>
                  <span className="flex items-center gap-1">
                    <Lucide.Check className="size-3 text-brand-primary" />
                    No spam ever
                  </span>
                </div>
              </form>
            )}
          </div>

          <div className="pt-1">
            <a
              href="#roadmap"
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-brand-text-muted underline-offset-4 hover:text-brand-primary hover:underline"
            >
              <span>Explore milestone preview below</span>
              <Lucide.ArrowDown className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Visual card with floating checklist */}
        <div className="relative">
          <div className="relative flex min-h-95 items-start overflow-hidden rounded-2xl bg-black md:h-132">
            <img
              className="size-full object-cover object-center opacity-95"
              src={`/images/countries/${country.slug}/${country.slug}.webp`}
              onError={(event) => {
                // Fallback to general couple photography if country image is absent
                const target = event.currentTarget;
                if (!target.src.includes("couple.jpg")) {
                  target.src = "/images/couple.jpg";
                }
              }}
              alt={`${country.name} landscape`}
            />
            {/* Subtle country tag */}
            <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              <img
                src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                alt=""
                className="h-3 w-4 rounded-xs object-cover"
              />
              <span>
                {country.region} · {country.climate}
              </span>
            </div>
          </div>

          {/* Floating plan card matching home page */}
          <div className="absolute right-auto -bottom-4 -left-4 flex w-9/10 max-w-xs flex-col gap-4 rounded-lg border border-brand-base/20 bg-brand-surface-light p-4 shadow-xl lg:-bottom-4 lg:-left-8 lg:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold tracking-tight text-brand-text">
                Your {country.name} plan
              </span>
              <span className="text-xs tracking-wide text-brand-text-lighter uppercase">
                Stage 1 of 5
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              <span className="h-1.5 rounded-sm bg-brand-primary" />
              <span className="h-1.5 rounded-sm bg-brand-base/10" />
              <span className="h-1.5 rounded-sm bg-brand-base/10" />
              <span className="h-1.5 rounded-sm bg-brand-base/10" />
            </div>

            <div className="flex flex-col gap-3">
              {sampleTasks.map((task, index) => {
                const isCompleted = index === 0;

                if (isCompleted) {
                  return (
                    <div key={task.title} className="flex items-center gap-3">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                        <Lucide.Check className="size-3 shrink-0" />
                      </span>
                      <span className="line-clamp-1 text-sm text-brand-text-lighter line-through">
                        {task.title}
                      </span>
                    </div>
                  );
                }

                const isCurrent = index === 1;

                if (isCurrent) {
                  return (
                    <div
                      key={task.title}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="size-5 shrink-0 rounded-full border-2 border-brand-base/30" />
                        <span className="line-clamp-1 text-sm font-medium text-brand-text">
                          {task.title}
                        </span>
                      </span>
                      <span className="rounded-full bg-brand-accent/10 px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-brand-accent">
                        start by Oct 15
                      </span>
                    </div>
                  );
                }

                return (
                  <div key={task.title} className="flex items-center gap-3">
                    <span className="size-5 shrink-0 rounded-full border-[1.5px] border-brand-base/30" />
                    <span className="line-clamp-1 text-sm font-medium text-brand-text">
                      {task.title}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-1 border-t border-brand-base/10 pt-3 text-xs text-brand-text-muted">
              Next: Review visa eligibility &amp; documents
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
