import * as React from "react";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import { isValidEmail } from "#/utils";

type WaitlistCtaProps = {
  country: CountryT;
};

export function WaitlistCta({ country }: WaitlistCtaProps) {
  const [email, setEmail] = React.useState("");
  const [timeline, setTimeline] = React.useState("1-2-years");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  const timelineOptions = [
    { id: "within-12-months", label: "Within 12 months" },
    { id: "1-2-years", label: "1 – 2 years" },
    { id: "3-5-years", label: "3 – 5 years" },
    { id: "exploring", label: "Just exploring" },
  ];

  function handleSubmit(event_: React.SubmitEvent<HTMLFormElement>) {
    event_.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    setTimeout(() => {
      setStatus("success");
      try {
        const key = `retireaway_waitlist_${country.slug}`;
        const raw = localStorage.getItem("retireaway_waitlist");
        const existing: Record<string, unknown> =
          raw === null ? {} : (JSON.parse(raw) as Record<string, unknown>);
        existing[country.slug] = { email, timeline, timestamp: new Date().toISOString() };
        localStorage.setItem("retireaway_waitlist", JSON.stringify(existing));
        localStorage.setItem(key, email);
      } catch (error) {
        console.error("Local storage error:", error);
      }
    }, 700);
  }

  return (
    <section className="mx-auto max-w-310 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-brand-primary p-8 text-white shadow-2xl sm:p-12 lg:p-16">
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-emerald-600/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-teal-600/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-surface">
            <Lucide.Sparkles className="size-3.5 text-amber-300" />
            <span>Priority Access &amp; Early Release</span>
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Be the first to plan your move to {country.name}.
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-stone-200 sm:text-base">
            Get early access to the dated checklist, document templates, and direct introductions to verified specialists the moment we launch.
          </p>

          {status === "success" ? (
            <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-white/10 p-6 text-white backdrop-blur-md">
              <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Lucide.Check className="size-6 stroke-[3]" />
              </div>
              <h3 className="text-xl font-bold">You're on the list!</h3>
              <p className="max-w-md text-xs text-stone-200 sm:text-sm">
                We'll email you at <strong className="font-semibold text-white">{email}</strong> as soon as the {country.name} roadmap is live.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setEmail("");
                }}
                className="mt-2 text-xs font-semibold text-stone-300 underline hover:text-white"
              >
                Register another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6 text-left">
              {/* Optional 1-question Survey: Relocation Timeline */}
              <div>
                <label className="text-xs font-bold tracking-wider text-stone-300 uppercase">
                  When are you hoping to move to {country.name}?
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {timelineOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setTimeline(opt.id);
                      }}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all ${
                        timeline === opt.id
                          ? "border-white bg-white text-brand-primary shadow-md"
                          : "border-white/20 bg-white/5 text-stone-200 hover:bg-white/10"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email Form */}
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Lucide.Mail className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(event_) => {
                      setEmail(event_.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className="w-full rounded-full border border-white/20 bg-white/10 py-3.5 pr-4 pl-11 text-sm text-white placeholder:text-stone-300 backdrop-blur-xs focus:border-white focus:bg-white/20 focus:ring-2 focus:ring-white/30 focus:outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-primary shadow-lg transition-all hover:bg-stone-100 hover:shadow-xl disabled:opacity-75 sm:whitespace-nowrap"
                >
                  {status === "loading" ? (
                    <>
                      <Lucide.Loader2 className="size-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <span>Notify Me When Ready</span>
                      <Lucide.ArrowRight className="size-4" />
                    </>
                  )}
                </button>
              </div>

              {status === "error" && (
                <p className="text-center text-xs font-medium text-amber-300">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs text-stone-300">
                <span className="flex items-center gap-1.5">
                  <Lucide.ShieldCheck className="size-4 text-emerald-400" />
                  100% Privacy. No spam.
                </span>
                <span className="flex items-center gap-1.5">
                  <Lucide.Zap className="size-4 text-amber-300" />
                  Instant notification on launch
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
