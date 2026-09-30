import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Compare() {
  return (
    <section id="compare" className="mx-auto max-w-310 px-6 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-balance text-brand-text lg:text-4xl">
          From scattered planning to one organised plan
        </h2>

        <div className="h-4" />

        <p className="max-w-140 text-base leading-relaxed text-brand-text-light">
          Retirement decisions can end up spread across spreadsheets, notes,
          browser tabs and conversations. RetireAway helps you bring the
          pieces together.
        </p>
      </div>

      <div className="h-12" />

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-xl border border-brand-base/10 bg-brand-surface-light p-6 py-8 lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-brand-text-lighter uppercase">
              Without RetireAway
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-brand-text-light">
              Scattered planning
            </h3>
          </div>
          <div className="flex flex-col gap-4">
            <Option1ListItem text="Destination research saved across tabs and documents" />
            <Option1ListItem text="Tasks and important dates scattered across different tools" />
            <Option1ListItem text="Savings and retirement goals tracked separately" />
            <Option1ListItem text="Unclear what you’ve done or what to do next" />
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-xl bg-brand-primary p-6 py-8 text-brand-surface shadow-2xl lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-brand-surface/60 uppercase">
              With RetireAway
            </span>
            <h3 className="text-2xl font-semibold tracking-tight">
              One connected plan
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            <Option2ListItem text="Read destination profiles and compare places in one workspace" />
            <Option2ListItem text="Keep research, tasks and milestones connected" />
            <Option2ListItem text="Track financial progress alongside your retirement goals" />
            <Option2ListItem text="See your plan and the next steps you want to take" />
          </div>

          <div className="h-0" />

          <Wouter.Link href="/user/onboard">
            <span className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-brand-surface px-6 py-3 text-base font-semibold text-brand-primary no-underline transition-colors hover:bg-white">
              Start your plan <Lucide.MoveRight className="size-4" />
            </span>
          </Wouter.Link>
        </div>
      </div>
    </section>
  );
}

function Option1ListItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-base/10 text-brand-text-muted">
        <Lucide.X className="size-3 shrink-0" />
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
      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-surface/20 text-brand-surface">
        <Lucide.Check className="size-3 shrink-0" />
      </span>

      <p className="text-sm leading-relaxed text-brand-surface lg:text-base">
        {text}
      </p>
    </div>
  );
}
