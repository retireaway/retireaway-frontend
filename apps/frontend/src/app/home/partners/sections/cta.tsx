import { type SyntheticEvent, useState } from "react";
import * as Lucide from "lucide-react";

export function CallToAction() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    contactEmail: "",
    firmName: "",
    country: "",
  });

  const handleSubmit = (event_: SyntheticEvent) => {
    event_.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="apply" className="mx-auto max-w-310 px-6 py-12 lg:px-8">
      <div className="overflow-hidden rounded-2xl bg-brand-primary p-8 text-brand-surface shadow-2xl lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column Text */}
          <div className="flex flex-col items-start gap-4 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-surface/10 px-3 py-1 text-xs font-semibold tracking-wider text-brand-primary-light uppercase">
              <span className="size-1.5 rounded-full bg-brand-primary-light"></span>
              Join the partner network
            </span>

            <h2 className="text-3xl leading-tight font-semibold tracking-tight text-balance text-brand-surface sm:text-4xl">
              Be there when it matters most.
            </h2>

            <p className="text-base leading-relaxed text-brand-surface/80">
              List free, connect with retirees at the exact moment they need your
              expertise, and receive qualified inquiries backed by a concrete
              plan and timeline.
            </p>

            <div className="flex flex-col gap-2.5 pt-2 text-sm text-brand-surface/90">
              <div className="flex items-center gap-2.5">
                <Lucide.Check className="size-4 shrink-0 text-brand-primary-light" />
                <span>Zero listing fees or upfront commitments</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Lucide.Check className="size-4 shrink-0 text-brand-primary-light" />
                <span>Inquiries include timeline, budget, and route data</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Lucide.Check className="size-4 shrink-0 text-brand-primary-light" />
                <span>Featured directly in country-specific workflows</span>
              </div>
            </div>
          </div>

          {/* Right Column Application Form */}
          <div className="rounded-xl border border-brand-surface/15 bg-brand-surface-light p-6 text-brand-text shadow-lg lg:col-span-6 lg:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                  <Lucide.CheckCircle2 className="size-8" />
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-brand-text">
                  Application received
                </h3>
                <p className="mt-2 max-w-sm text-sm text-brand-text-muted">
                  Thank you for applying to the Retireaway Partner Network. Our
                  partnerships team will review your details and be in touch
                  within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                  }}
                  className="mt-6 text-xs font-semibold text-brand-primary underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-brand-text">
                    Become a partner
                  </h3>
                  <p className="mt-1 text-xs text-brand-text-muted">
                    Drop your email below and our partnerships team will reach out
                    with network access details.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-text-muted">
                    Work email <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="adviser@firm.com"
                    value={formData.contactEmail}
                    onChange={(event_) => {
                      setFormData((previous) => ({
                        ...previous,
                        contactEmail: event_.target.value,
                      }));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-brand-base/20 px-3.5 py-2.5 text-sm text-brand-text outline-none transition focus:border-brand-primary"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-brand-text-muted">
                      Firm name <span className="text-[10px] text-brand-text-lighter font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lisbon Law Group"
                      value={formData.firmName}
                      onChange={(event_) => {
                        setFormData((previous) => ({
                          ...previous,
                          firmName: event_.target.value,
                        }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-brand-base/20 px-3.5 py-2.5 text-sm text-brand-text outline-none transition focus:border-brand-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-brand-text-muted">
                      Country or region <span className="text-[10px] text-brand-text-lighter font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Portugal, Spain, UK"
                      value={formData.country}
                      onChange={(event_) => {
                        setFormData((previous) => ({
                          ...previous,
                          country: event_.target.value,
                        }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-brand-base/20 px-3.5 py-2.5 text-sm text-brand-text outline-none transition focus:border-brand-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary py-3.5 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-dark"
                >
                  Submit application
                  <Lucide.ArrowRight className="size-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
