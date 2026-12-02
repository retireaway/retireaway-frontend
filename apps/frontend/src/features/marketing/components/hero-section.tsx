import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import { paths } from "#/config/paths";
import { getAllCountries } from "#/data/catalog";
import { useSession } from "#/lib/contexts/session-context";

function HeroPlanPreviewCard() {
  return (
    <div className="border border-brand-base/20 bg-brand-surface-light p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Flag code="pt" label="Portugal" size="xs" />
          <span className="text-sm font-semibold tracking-tight text-brand-text">
            My Portugal Plan
          </span>
        </div>
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
          Stage 2 of 4 · Prepare
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        <div className="h-1.5 bg-brand-primary" />
        <div className="h-1.5 bg-brand-primary/45" />
        <div className="h-1.5 bg-brand-base/15" />
        <div className="h-1.5 bg-brand-base/15" />
      </div>

      <ul className="mt-4 divide-y divide-dashed divide-brand-base/25 border-t border-dashed border-brand-base/25 text-xs">
        <li className="flex items-center justify-between gap-3 py-2">
          <span className="flex items-center gap-2.5 text-brand-text-lighter line-through">
            <Lucide.Check className="size-3.5 shrink-0 stroke-brand-primary" />
            Confirm passive income threshold
          </span>
          <span className="font-roboto-mono text-[10px] text-brand-text-lighter">
            Done
          </span>
        </li>
        <li className="flex items-center justify-between gap-3 py-2">
          <span className="flex items-center gap-2.5 font-medium text-brand-text">
            <span className="size-2 shrink-0 rounded-full bg-brand-primary" />
            Apply for NIF &amp; Portuguese bank account
          </span>
          <span className="font-roboto-mono text-[10px] text-brand-primary">
            Active
          </span>
        </li>
        <li className="flex items-center justify-between gap-3 py-2">
          <span className="flex items-center gap-2.5 text-brand-text-muted">
            <span className="size-2 shrink-0 rounded-full border border-brand-base/40" />
            Assemble D7 visa dossier &amp; insurance
          </span>
          <span className="font-roboto-mono text-[10px] text-brand-accent">
            High
          </span>
        </li>
      </ul>

      <div className="mt-2 flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3 font-roboto-mono text-[10px] text-brand-text-muted">
        <span>Linked specialist: FRESH Portugal</span>
        <span className="text-brand-primary">Immigration &amp; Tax</span>
      </div>
    </div>
  );
}

function HeroCopyColumn({ isSignedIn }: { readonly isSignedIn: boolean }) {
  const primaryHref = isSignedIn
    ? paths.workspace.getHref()
    : paths.auth.login.getHref();
  const primaryLabel = isSignedIn ? "Open workspace" : "Start your plan";
  const destinationCount = getAllCountries().length;

  return (
    <div className="flex flex-col items-start">
      <span className="inline-flex items-center gap-2 border border-brand-primary/25 bg-brand-primary/5 px-3 py-1 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-primary uppercase">
        <span className="size-1.5 rounded-full bg-brand-primary" />
        Your retirement, in one workspace
      </span>

      <h1 className="mt-5 text-3xl leading-[1.12] font-normal tracking-tight text-balance text-brand-text sm:text-4xl lg:text-5xl">
        Organise, compare and manage{" "}
        <span className="text-brand-primary">your retirement plan.</span>
      </h1>

      <p className="mt-5 max-w-xl text-sm leading-relaxed text-brand-text-muted sm:text-base">
        Retirement involves big decisions across living costs, visas, taxes,
        healthcare, and where to live. RetireAway brings {destinationCount}{" "}
        destination guides, head-to-head comparisons, 30-year cost projections,
        vetted local specialists, and a 4-stage planning workspace into one
        place.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Wouter.Link
          href={primaryHref}
          className={buttonVariants({
            variant: "primary",
            size: "lg",
            className: "gap-2",
          })}
        >
          <span>{primaryLabel}</span>
          <Lucide.ArrowRight className="size-4" />
        </Wouter.Link>

        <Wouter.Link
          href={paths.explore.hub.getHref()}
          className={buttonVariants({
            variant: "secondary",
            size: "lg",
            className: "gap-2",
          })}
        >
          <Lucide.Telescope className="size-4" />
          <span>Explore destinations</span>
        </Wouter.Link>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 font-roboto-mono text-xs text-brand-text-muted">
        <Wouter.Link
          href={paths.matchmaker.quiz.getHref()}
          className={buttonVariants({ variant: "inlinePrimary", size: "inline" })}
        >
          <Lucide.Sparkles className="size-3.5" />
          <span>
            Take the {MATCHMAKER_QUESTION_COUNT}-question matchmaker quiz
          </span>
        </Wouter.Link>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <span>No password required</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const session = useSession();

  return (
    <section
      id="overview"
      className="border-b border-dashed border-brand-base/30 px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <HeroCopyColumn isSignedIn={session.tag === "Authenticated"} />

        <div className="flex flex-col gap-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-brand-base/20 bg-brand-surface">
            <img
              src="/images/retireaway-home-primary.png"
              alt="Couple planning retirement abroad"
              className="size-full object-cover object-[70%_center]"
            />
          </div>
          <HeroPlanPreviewCard />
        </div>
      </div>
    </section>
  );
}
