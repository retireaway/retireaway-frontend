import * as React from "react";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import type { PlanTaskItemT } from "#/types/planning";
import { isValidEmail } from "#/utils";

type HeroProps = {
  country: CountryT;
  tasks: readonly PlanTaskItemT[];
};

export function Hero({ country, tasks }: HeroProps) {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  // Seeded mock waitlist count for realistic social proof
  const waitlistCount = React.useMemo(() => {
    const hash = country.name
      .split("")
      .reduce((acc, char) => acc + (char.codePointAt(0) ?? 0), 0);
    return 320 + (hash % 280);
  }, [country.name]);

  function handleSubmit(event_: React.SubmitEvent<HTMLFormElement>) {
    event_.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    // Simulate save to waitlist
    setTimeout(() => {
      setStatus("success");
      // Store in localStorage for persistence across reloads
      try {
        const key = `retireaway_waitlist_${country.slug}`;
        const raw = localStorage.getItem("retireaway_waitlist");
        const existing: Record<string, unknown> =
          raw === null ? {} : (JSON.parse(raw) as Record<string, unknown>);
        existing[country.slug] = { email, timestamp: new Date().toISOString() };
        localStorage.setItem("retireaway_waitlist", JSON.stringify(existing));
        localStorage.setItem(key, email);
      } catch (error) {
        console.error("Local storage error:", error);
      }
    }, 800);
  }

  const sampleTasks = tasks.slice(0, 3);

  return (
    <section id="notify-form" className="mx-auto max-w-310 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Headline, Value Prop & Email Capture */}
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          {/* Kicker Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-primary/15 bg-brand-primary/8 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-brand-primary"></span>
            </span>
            <span>{country.name} Retirement Roadmap · Coming Soon</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl font-bold tracking-tight text-brand-text sm:text-5xl sm:leading-[1.1] lg:text-5xl">
            Retiring in {country.name}?{" "}
            <span className="text-brand-primary">Stop guessing the steps.</span>
          </h1>

          {/* Description */}
          <p className="max-w-xl text-base leading-relaxed text-brand-text-muted sm:text-lg">
            We are building the definitive step-by-step relocation workflow for{" "}
            <strong className="font-semibold text-brand-text">{country.name}</strong>. Visas, tax milestones, scouting trips, and vetted local partners — turned into one dated plan that stays with you until you are settled.
          </p>

          {/* Email Capture Card */}
          <div className="w-full max-w-xl rounded-2xl border border-brand-base/12 bg-brand-surface-light p-5 shadow-lg sm:p-6">
            {status === "success" ? (
              <div className="flex flex-col items-start gap-3 rounded-xl bg-brand-primary/10 p-5 text-brand-primary">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-7 items-center justify-center rounded-full bg-brand-primary text-white">
                    <Lucide.Check className="size-4" />
                  </div>
                  <span className="text-base font-bold text-brand-text">
                    You're on the priority list!
                  </span>
                </div>
                <p className="text-sm text-brand-text-muted">
                  We'll notify you at <strong className="font-semibold text-brand-text">{email}</strong> the minute the {country.name} roadmap goes live. You'll also receive our early-bird specialist directory and visa pre-check guide.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setEmail("");
                  }}
                  className="mt-1 text-xs font-semibold text-brand-primary underline"
                >
                  Register another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <label htmlFor="hero-email" className="text-xs font-bold tracking-wider text-brand-text-lighter uppercase">
                  Get priority access when {country.name} launches
                </label>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Lucide.Mail className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-brand-text-lighter" />
                    <input
                      id="hero-email"
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(event_) => {
                        setEmail(event_.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      className="w-full rounded-full border border-brand-base/20 bg-white py-3.5 pr-4 pl-10 text-sm text-brand-text placeholder:text-brand-text-lighter focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-hidden"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-primary-dark hover:shadow-lg disabled:opacity-75 sm:whitespace-nowrap"
                  >
                    {status === "loading" ? (
                      <>
                        <Lucide.Loader2 className="size-4 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <span>Notify Me</span>
                        <Lucide.ArrowRight className="size-4" />
                      </>
                    )}
                  </button>
                </div>

                {status === "error" && (
                  <p className="text-xs font-medium text-brand-accent">
                    {errorMessage}
                  </p>
                )}

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11.5px] text-brand-text-muted">
                  <span className="flex items-center gap-1">
                    <Lucide.CheckCircle2 className="size-3.5 text-brand-primary" />
                    Free visa pre-check summary
                  </span>
                  <span className="flex items-center gap-1">
                    <Lucide.CheckCircle2 className="size-3.5 text-brand-primary" />
                    Early specialist discounts
                  </span>
                  <span className="flex items-center gap-1">
                    <Lucide.CheckCircle2 className="size-3.5 text-brand-primary" />
                    No spam ever
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Social Proof Counter */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-brand-text-muted">
            <div className="flex -space-x-2">
              <span className="size-7 rounded-full border-2 border-brand-surface bg-gradient-to-tr from-stone-400 to-stone-200" />
              <span className="size-7 rounded-full border-2 border-brand-surface bg-gradient-to-tr from-amber-400 to-amber-200" />
              <span className="size-7 rounded-full border-2 border-brand-surface bg-gradient-to-tr from-emerald-500 to-teal-200" />
              <span className="size-7 rounded-full border-2 border-brand-surface bg-gradient-to-tr from-blue-400 to-indigo-200" />
            </div>
            <span>
              <strong className="font-semibold text-brand-text">+{waitlistCount} retirees</strong> are waiting for the {country.name} roadmap
            </span>
          </div>
        </div>

        {/* Right Column: Country Teaser Card & Roadmap Preview */}
        <div className="relative flex flex-col items-center lg:col-span-5">
          {/* Main Visual Card */}
          <div className="relative w-full overflow-hidden rounded-2xl border border-brand-base/12 bg-white shadow-xl">
            {/* Country Cover Banner */}
            <div className="relative h-44 w-full bg-neutral-800 sm:h-48">
              <img
                src={`/images/countries/${country.slug}/${country.slug}.webp`}
                alt={country.name}
                className="size-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

              {/* Top Banner Tag */}
              <div className="absolute top-3 right-3 rounded-full bg-brand-surface-light/95 px-3 py-1 text-[11px] font-bold tracking-wider text-brand-primary uppercase shadow-md backdrop-blur-xs">
                Stage 1 of 5 Preview
              </div>

              {/* Country Flag & Title overlay */}
              <div className="absolute bottom-3.5 left-4 flex items-center gap-3">
                <div className="size-11 overflow-hidden rounded-full border-2 border-white shadow-md">
                  <img
                    src={`https://flagcdn.com/w80/${country.code.toLowerCase()}.png`}
                    alt={`${country.name} flag`}
                    className="size-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white drop-shadow-xs sm:text-2xl">
                    {country.name}
                  </h2>
                  <div className="text-xs text-white/80">
                    {country.region} · {country.climate}
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live Roadmap Checklist */}
            <div className="flex flex-col gap-3 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-brand-base/8 pb-3">
                <span className="text-xs font-bold tracking-wider text-brand-text uppercase">
                  Stage 01: Plan & Qualify
                </span>
                <span className="rounded-full bg-brand-primary/10 px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                  In Progress
                </span>
              </div>

              {/* Sample Tasks */}
              <div className="flex flex-col gap-2.5">
                {sampleTasks.map((t) => (
                  <div
                    key={t.title}
                    className="flex items-start gap-2.5 rounded-lg border border-brand-base/8 bg-brand-surface/60 p-2.5 transition-colors hover:bg-brand-surface"
                  >
                    <div className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-md border border-brand-primary/40 bg-brand-primary/10 text-brand-primary">
                      <Lucide.Check className="size-3" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-brand-text">
                        {t.title}
                      </div>
                      <div className="line-clamp-1 text-[11px] text-brand-text-muted">
                        {t.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Lock notice indicator */}
              <div className="mt-1 flex items-center justify-between rounded-xl bg-neutral-900 px-3.5 py-2.5 text-xs text-brand-surface shadow-xs">
                <div className="flex items-center gap-2">
                  <Lucide.Lock className="size-3.5 text-amber-300" />
                  <span className="text-[11.5px] font-medium text-stone-200">
                    Stages 2–5 + 20+ dated tasks
                  </span>
                </div>
                <span className="text-[10.5px] font-bold text-amber-300 uppercase">
                  Unlocks Soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
