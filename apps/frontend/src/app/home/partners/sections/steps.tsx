import * as Lucide from "lucide-react";

export function Steps() {
  return (
    <section id="how-it-works" className="bg-brand-text">
      <div className="mx-auto max-w-310 px-6 py-20 lg:px-8 lg:py-24">
        <p className="text-xs font-normal tracking-widest text-brand-surface/50 uppercase">
          How it works
        </p>

        <div className="h-2" />

        <div className="flex flex-wrap items-start justify-between gap-6 lg:gap-8">
          <h2 className="max-w-150 text-2xl leading-snug font-semibold tracking-tight text-brand-surface lg:text-4xl">
            Embedded directly in your customer's workflow.
          </h2>

          <p className="max-w-120 text-sm leading-relaxed text-brand-surface/70 lg:mt-2 lg:text-base">
            We don't sell banner ads or sell user data. We place vetted
            specialists directly on the actionable tasks retirees must solve.
          </p>
        </div>

        <div className="h-12 lg:h-16" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StepCard
            number="01"
            title="Join the network"
            description="Apply to become a Retireaway partner. Specify your jurisdictions, services, language capabilities, and which part of the journey you support."
            icon={Lucide.FileSignature}
          />
          <StepCard
            number="02"
            title="Matched at the right moment"
            description="When a retiree reaches the exact task you solve—from D7 document pre-checks to international shipping quotes—your service appears right on their checklist."
            icon={Lucide.Crosshair}
          />
          <StepCard
            number="03"
            title="Receive qualified inquiries"
            description="Members already have a validated plan, confirmed budget, and target arrival window. Conversations begin with rich context, never cold outreach."
            icon={Lucide.UserCheck2}
          />
          <StepCard
            number="04"
            title="Support clients more fully"
            description="Work as part of a trusted cross-border ecosystem, coordinating with domestic advisers and destination partners to guide the client from move to settling in."
            icon={Lucide.Handshake}
          />
        </div>

        <div className="h-12 lg:h-16" />

        <div className="flex flex-wrap items-center gap-6 rounded-xl bg-brand-surface/5 p-6 lg:gap-8 lg:p-8">
          <p className="min-w-70 grow text-lg font-medium tracking-tight text-brand-surface lg:text-xl">
            Ready to show up when clients need you most?
          </p>

          <a
            href="#apply"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-surface px-6 py-3.5 no-underline transition-colors hover:bg-white"
          >
            <span className="text-sm font-semibold text-brand-text lg:text-base">
              Apply to become a partner
            </span>
            <Lucide.MoveRight className="size-4 shrink-0 text-brand-text" />
          </a>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  number,
  title,
  description,
  icon: Icon,
}: {
  number: string;
  title: string;
  description: string;
  icon: Lucide.LucideIcon;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-brand-surface/10 bg-brand-surface/5 p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-surface/40">
          {number}
        </span>
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand-surface/10 text-brand-primary-light">
          <Icon className="size-4" />
        </span>
      </div>

      <h3 className="text-lg leading-tight font-medium tracking-tight text-brand-surface">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-brand-surface/70">
        {description}
      </p>
    </div>
  );
}
