import * as Lucide from "lucide-react";

export function Compare() {
  return (
    <section id="compare" className="mx-auto max-w-310 px-6 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        {/* Option 1 */}
        <div className="flex flex-col gap-6 rounded-xl border border-brand-base/10 bg-brand-surface-light p-6 py-8 lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-brand-text-lighter uppercase">
              Option 1
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-brand-text-light">
              Traditional directories & ads
            </h3>
          </div>
          <div className="flex flex-col gap-4">
            <Option1ListItem text="Buried in static alphabetical directories where money dictates visibility" />
            <Option1ListItem text="Inquiries from tire-kickers who haven't verified if they even qualify" />
            <Option1ListItem text="Cold consults where the first 30 minutes are wasted on basic intake" />
            <Option1ListItem text="Clients reaching out too late after making costly timing or tax mistakes" />
            <Option1ListItem text="Single-task transactional relationships with no ecosystem support" />
          </div>
        </div>

        {/* Option 2 */}
        <div className="flex flex-col gap-6 rounded-xl bg-brand-primary-light/50 p-6 py-8 text-brand-text shadow-2xl lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-brand-primary/70 uppercase">
              Option 2
            </span>
            <h3 className="text-2xl font-semibold tracking-tight">
              With Retireaway
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            <Option2ListItem text="Embedded directly on the specific checklist task your service solves" />
            <Option2ListItem text="Retirees pre-qualified by destination match, budget fit, and visa path" />
            <Option2ListItem text="Every inquiry arrives with context: target arrival date, route, and completed tasks" />
            <Option2ListItem text="Proactive timing: clients reach you before submitting forms or signing leases" />
            <Option2ListItem text="Part of an integrated network of origin advisers and destination specialists" />
          </div>

          <div className="h-0" />

          <a
            href="#apply"
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-brand-primary px-6 py-3 text-base font-semibold text-brand-surface no-underline transition-colors hover:bg-white"
          >
            Become a partner
          </a>
        </div>
      </div>
    </section>
  );
}

function Option1ListItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full">
        <Lucide.X className="size-4.5 shrink-0 stroke-accent" />
      </span>

      <p className="text-sm leading-relaxed text-brand-text-light lg:text-base">
        {text}
      </p>
    </div>
  );
}

function Option2ListItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full">
        <Lucide.Check className="size-4.5 shrink-0 stroke-brand-primary/70 stroke-3" />
      </div>

      <p className="text-sm leading-relaxed text-brand-primary lg:text-base">
        {text}
      </p>
    </div>
  );
}
