import * as Lucide from "lucide-react";

export function Hero() {
  return (
    <section id="overview" className="mx-auto max-w-310 px-8">
      <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))]">
        <div className="flex flex-col items-start gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-medium text-brand-primary">
            <span className="size-1.5 rounded-full bg-brand-primary"></span>
            Retireaway Partner Network
          </span>

          <h1 className="max-w-7xl text-4xl leading-10 font-semibold tracking-tighter text-balance md:text-5xl md:leading-14 lg:text-5xl lg:leading-14">
            Meet retirees at the exact moment{" "}
            <span className="text-brand-primary">they need your service.</span>
          </h1>

          <p className="max-w-120 text-base leading-relaxed text-brand-text-muted">
            Retireaway connects vetted relocation, legal, tax, and property
            specialists with retirees actively working through their move
            abroad. No cold leads or passive directories—just high-intent
            clients with a verified timeline and a defined need.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#apply"
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-7 py-4 text-base font-semibold text-brand-surface no-underline shadow-[0_12px_26px_-14px_rgba(28,59,48,0.75)] transition-colors hover:bg-brand-primary-dark"
            >
              Become a partner
              <Lucide.ArrowUpRight className="size-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-brand-base/20 bg-brand-surface-light px-7 py-4 text-base font-semibold text-brand-text no-underline transition-colors hover:border-brand-primary"
            >
              How it works
            </a>
          </div>

          <div className="flex items-center gap-2 pt-1 text-xs text-brand-text-lighter">
            <Lucide.ShieldCheck className="size-4 text-brand-primary" />
            <span>
              List free · Reach retirees at the right time · Context-rich
              inquiries
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[515px] lg:mr-0 lg:ml-auto">
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-brand-base/15 bg-brand-surface-light p-6 shadow-xl lg:p-7">
            {/* Top task context in retiree workflow */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold tracking-tight text-brand-text">
                  Your Portugal plan
                </div>
                <div className="text-right text-sm font-semibold text-brand-text-muted">
                  Thomas M.
                </div>
              </div>

              {/* Progress bar */}
              <div className="my-1 grid grid-cols-4 gap-1.5">
                <span className="h-1.5 rounded-full bg-brand-primary" />
                <span className="h-1.5 rounded-full bg-brand-primary" />
                <span className="h-1.5 rounded-full bg-brand-primary" />
                <span className="h-1.5 rounded-full bg-brand-base/15" />
              </div>

              {/* Checklist items with dividers in between */}
              <div className="mt-1 divide-y divide-brand-base/10">
                <div className="flex items-center justify-between gap-2 py-3 text-sm text-brand-text-muted">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                      <Lucide.Check className="size-3" />
                    </span>
                    <span className="line-through">
                      Confirm passive income eligibility & budget
                    </span>
                  </div>
                  <span className="shrink-0 rounded bg-emerald-700/15 px-2 py-1 text-[10px] font-semibold text-emerald-800 uppercase">
                    Done
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 py-3 text-sm text-brand-text-muted">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                      <Lucide.Check className="size-3" />
                    </span>
                    <span className="line-through">
                      Proof of income & NIF tax number
                    </span>
                  </div>
                  <span className="shrink-0 rounded bg-emerald-700/15 px-2 py-1 text-[10px] font-semibold text-emerald-800 uppercase">
                    Done
                  </span>
                </div>

                {/* ACTIVE CRITICAL TASK WITH PROMINENT PARTNER */}
                <div className="pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="size-4.5 shrink-0 rounded-full border-2 border-brand-primary" />
                      <h4 className="text-sm font-medium text-brand-text">
                        Submit D7 visa application
                      </h4>
                      {/* <span className="text-xs font-medium text-brand-accent"> */}
                      {/*   · Due in 18 days */}
                      {/* </span> */}
                    </div>
                    <span className="shrink-0 rounded bg-brand-accent/15 px-2 py-1 text-[10px] font-bold text-brand-accent uppercase">
                      Critical
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-brand-text-muted">
                    Processing time: ~60–90 days. Consulate filing requires
                    certified income letters and clean criminal background
                    check.
                  </p>

                  {/* SIDE-BY-SIDE PANORAMA PARTNER CARD */}
                  <div className="mt-3.5 flex flex-col gap-3.5 rounded-xl border border-brand-primary-light/40 bg-brand-primary-light/15 p-3 shadow-sm sm:flex-row sm:items-stretch">
                    {/* Left Portrait Image */}
                    <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-lg bg-brand-base/10 sm:h-auto sm:w-44">
                      <img
                        src="/images/lamares-capela-cover.jpg"
                        alt="Lamares, Capela e Associados offices"
                        className="size-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                      <span className="absolute top-2 left-2 rounded-full bg-brand-primary px-2 py-0.5 text-[9px] font-bold tracking-wide text-brand-surface uppercase shadow-xs">
                        ★ Recommended
                      </span>

                      <div className="absolute bottom-2 left-2 size-8 overflow-hidden rounded-md border border-white bg-white shadow-xs">
                        <img
                          src="/images/lamares-capela-logo.jpg"
                          alt="Logo"
                          className="size-full object-contain p-0.5"
                        />
                      </div>
                    </div>

                    {/* Right Details Column */}
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <div>
                            <span className="text-[10px] font-bold tracking-wider text-brand-primary uppercase">
                              Recommended Partner
                            </span>
                            <h5 className="text-sm font-bold text-brand-text">
                              Lamares, Capela e Associados
                            </h5>
                          </div>
                          <div className="flex items-center gap-1 text-xs font-bold text-brand-text">
                            <Lucide.Star className="size-3 fill-amber-500 text-amber-500" />
                            <span>4.9</span>
                          </div>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-brand-text-muted">
                          Specialized in Portuguese D7 residency filings.
                          Pre-screened financial dossier attached.
                        </p>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          <span className="rounded bg-brand-primary/10 px-2 py-0.5 text-[10px] font-semibold text-brand-primary">
                            98% Approval
                          </span>
                          <span className="rounded bg-brand-primary/10 px-2 py-0.5 text-[10px] font-semibold text-brand-primary">
                            Lisbon Bar Registered
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary py-2 text-xs font-semibold text-brand-surface shadow-xs transition hover:bg-brand-primary-dark"
                      >
                        Connect with Specialist
                        <Lucide.ArrowRight className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
