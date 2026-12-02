import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Frame } from "#/components/ui/frame";
import { paths } from "#/config/paths";
import { useSession } from "#/lib/contexts/session-context";

type FooterLink = {
  readonly label: string;
  readonly href: string;
};

const FEATURED_DESTINATION_LINKS: readonly FooterLink[] = [
  { label: "Portugal", href: paths.explore.destination.getHref("portugal") },
  { label: "Spain", href: paths.explore.destination.getHref("spain") },
  { label: "Thailand", href: paths.explore.destination.getHref("thailand") },
  { label: "Greece", href: paths.explore.destination.getHref("greece") },
  { label: "Panama", href: paths.explore.destination.getHref("panama") },
];

const PRODUCT_TOOL_LINKS: readonly FooterLink[] = [
  { label: "Explore Hub", href: paths.explore.hub.getHref() },
  { label: "All Destinations", href: paths.explore.destinations.getHref() },
  { label: "Vetted Specialists", href: paths.explore.specialists.getHref() },
  { label: "Matchmaker Quiz", href: paths.matchmaker.quiz.getHref() },
  { label: "Head-to-Head Compare", href: paths.compare.getHref() },
  { label: "Cost Calculator", href: paths.calculator.form.getHref("portugal") },
];

const WORKSPACE_AREA_LINKS: readonly FooterLink[] = [
  { label: "Workspace Overview", href: paths.workspace.getHref() },
  { label: "Retirement Plans", href: paths.plans.getHref() },
  { label: "Saved Shortlist", href: paths.saved.getHref() },
  { label: "Account", href: paths.user.getHref() },
];

function FooterLinkColumn({
  heading,
  links,
}: {
  readonly heading: string;
  readonly links: readonly FooterLink[];
}) {
  return (
    <div>
      <h3 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        {heading}
      </h3>
      <ul className="mt-3 flex flex-col gap-2 text-xs text-brand-text-muted">
        {links.map((item) => (
          <li key={item.href}>
            <Wouter.Link
              href={item.href}
              className="transition-colors hover:text-brand-primary"
            >
              {item.label}
            </Wouter.Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MarketingTopbarAuthLink({
  isSignedIn,
}: {
  readonly isSignedIn: boolean;
}) {
  if (isSignedIn) {
    return (
      <Wouter.Link
        href={paths.workspace.getHref()}
        className="ml-auto flex shrink-0 items-center gap-1.5 border-l border-dashed border-brand-base/30 bg-brand-primary px-4 py-3 font-roboto-mono text-xs font-medium text-brand-surface transition-opacity hover:opacity-90 md:ml-0 md:py-0"
      >
        <Lucide.Birdhouse className="size-3.5" />
        Open workspace
      </Wouter.Link>
    );
  }

  return (
    <Wouter.Link
      href={paths.auth.login.getHref()}
      className="ml-auto flex shrink-0 items-center gap-1.5 border-l border-dashed border-brand-base/30 bg-brand-primary px-4 py-3 font-roboto-mono text-xs font-medium text-brand-surface transition-opacity hover:opacity-90 md:ml-0 md:py-0"
    >
      <Lucide.LogIn className="size-3.5" />
      Sign in
    </Wouter.Link>
  );
}

function MarketingTopbar({ isSignedIn }: { readonly isSignedIn: boolean }) {
  return (
    <Frame.Topbar className="justify-between">
      <div className="flex h-14 items-center border-r border-dashed border-brand-base/30 px-4 md:h-auto md:px-5">
        <Wouter.Link
          href={paths.home.getHref()}
          className="flex items-center gap-0.5 text-brand-text transition-opacity hover:opacity-80"
        >
          <Lucide.Bird className="size-5 shrink-0 stroke-brand-primary" />
          <span className="text-base font-semibold tracking-tight">
            Retire<span className="text-brand-primary">Away</span>
          </span>
        </Wouter.Link>
      </div>

      <div className="hidden flex-1 md:block" />

      <nav
        aria-label="Landing navigation"
        className="flex w-full items-stretch overflow-x-auto border-t border-dashed border-brand-base/25 md:w-auto md:border-t-0"
      >
        <a
          href="#features"
          className="hidden shrink-0 items-center border-l border-dashed border-brand-base/30 px-4 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text lg:flex"
        >
          Features
        </a>
        <a
          href="#workspace-preview"
          className="hidden shrink-0 items-center border-l border-dashed border-brand-base/30 px-4 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text lg:flex"
        >
          Workspace
        </a>
        <a
          href="#journey"
          className="hidden shrink-0 items-center border-l border-dashed border-brand-base/30 px-4 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text xl:flex"
        >
          4 Stages
        </a>

        <Wouter.Link
          href={paths.explore.hub.getHref()}
          className="flex shrink-0 items-center gap-1.5 px-4 py-3 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text md:border-l md:border-dashed md:border-brand-base/30 md:py-0"
        >
          <Lucide.Telescope className="size-3.5" />
          Explore
        </Wouter.Link>

        <Wouter.Link
          href={paths.matchmaker.rankings.getHref()}
          className="flex shrink-0 items-center gap-1.5 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text md:py-0"
        >
          <Lucide.Sparkles className="size-3.5" />
          Matchmaker
        </Wouter.Link>

        <MarketingTopbarAuthLink isSignedIn={isSignedIn} />
      </nav>
    </Frame.Topbar>
  );
}

export function MarketingFrame({ children }: React.PropsWithChildren) {
  const session = useSession();
  const isSignedIn = session.tag === "Authenticated";

  return (
    <Frame.Shell>
      <MarketingTopbar isSignedIn={isSignedIn} />

      <Frame.Body className="flex flex-col">
        <main className="flex-1">{children}</main>

        <footer className="border-t border-dashed border-brand-base/30 bg-brand-surface/45 px-5 py-10 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
            <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
              <Wouter.Link
                href={paths.home.getHref()}
                className="inline-flex items-center gap-0.5 text-brand-text"
              >
                <Lucide.Bird className="size-5 stroke-brand-primary" />
                <span className="text-base font-semibold tracking-tight">
                  Retire<span className="text-brand-primary">Away</span>
                </span>
              </Wouter.Link>
              <p className="max-w-xs text-xs leading-relaxed text-brand-text-muted">
                Destination research, financial clarity, vetted specialists, and
                4-stage planning in one calm workspace.
              </p>
            </div>

            <FooterLinkColumn
              heading="Destinations"
              links={FEATURED_DESTINATION_LINKS}
            />
            <FooterLinkColumn heading="Tools" links={PRODUCT_TOOL_LINKS} />
            <FooterLinkColumn
              heading="Workspace"
              links={WORKSPACE_AREA_LINKS}
            />
          </div>

          <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-brand-base/15 pt-5 font-roboto-mono text-[10px] text-brand-text-lighter">
            <span>&copy; 2026 RetireAway</span>
            <span>Plan your retirement with clarity</span>
          </div>
        </footer>
      </Frame.Body>
    </Frame.Shell>
  );
}
