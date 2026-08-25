import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Compare() {
  return (
    <section id="compare" className="mx-auto max-w-310 px-6 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-balance text-brand-text lg:text-4xl">
          The same move, <br /> two very different years
        </h2>

        <div className="h-4" />

        <p className="max-w-120 text-base leading-relaxed text-brand-text-light">
          You've done more research than most people ever will. Research isn't a
          plan.
        </p>
      </div>

      <div className="h-12" />

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-xl border border-brand-base/10 bg-brand-surface-light p-6 py-8 lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-brand-text-lighter uppercase">
              Option 1
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-brand-text-light">
              On your own
            </h3>
          </div>
          <div className="flex flex-col gap-4">
            <Option1ListItem text="A shortlist from forums and videos, with no idea if you'd qualify" />
            <Option1ListItem text="Twelve tabs of conflicting visa requirements, none of them dated" />
            <Option1ListItem text="Searching for an adviser and hoping the first one who answers is good" />
            <Option1ListItem text="A pension and tax position you're guessing at" />
            <Option1ListItem text="Renewals, day counts and rule changes, all on you once you land" />
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-xl bg-brand-primary p-6 py-8 text-brand-surface shadow-2xl lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-brand-surface/60 uppercase">
              Option 2
            </span>
            <h3 className="text-2xl font-semibold tracking-tight">
              With RetireAway
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            <Option2ListItem text="Countries matched to your money, health and family — only ones that will say yes" />
            <Option2ListItem text="One requirement list for your exact route, in order, with start dates" />
            <Option2ListItem text="Vetted specialists introduced at the stage each one matters" />
            <Option2ListItem text="Cross-border tax and currency advice before the expensive decisions" />
            <Option2ListItem text="We stay after you land: reminders, alerts and people who moved there too" />
          </div>

          <div className="h-0" />

          <Wouter.Link href="/explore">
            <span className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-brand-surface px-6 py-3 text-base font-semibold text-brand-primary no-underline transition-colors hover:bg-white">
              Start free <Lucide.MoveRight className="size-4" />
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
