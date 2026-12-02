import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Frame } from "#/components/ui/frame";
import { paths } from "#/config/paths";

function AuthEditorialAside() {
  return (
    <aside className="hidden flex-col justify-between border-l border-dashed border-brand-base/30 bg-brand-surface/45 p-8 lg:flex xl:p-10">
      <div className="flex items-center justify-between font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        <span>RetireAway Workspace</span>
        <span>62 Destinations</span>
      </div>

      <div className="my-6 flex flex-1 flex-col justify-center">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-brand-base/20 bg-brand-surface">
          <img
            src="/images/couple.jpg"
            alt="Retiring abroad"
            className="size-full object-cover object-[center_25%]"
          />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-brand-text-muted">
          Organize destination research, retirement cost projections, vetted
          local specialists, and your 4-stage relocation checklist in one calm
          workspace.
        </p>
      </div>

      <dl className="grid grid-cols-3 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/30 bg-brand-surface-light font-roboto-mono">
        <div className="px-3 py-2.5">
          <dt className="text-[9px] tracking-wider text-brand-text-light uppercase">
            Guides
          </dt>
          <dd className="mt-0.5 text-xs font-medium text-brand-text">62</dd>
        </div>
        <div className="px-3 py-2.5">
          <dt className="text-[9px] tracking-wider text-brand-text-light uppercase">
            Specialists
          </dt>
          <dd className="mt-0.5 text-xs font-medium text-brand-text">12</dd>
        </div>
        <div className="px-3 py-2.5">
          <dt className="text-[9px] tracking-wider text-brand-text-light uppercase">
            Plan Stages
          </dt>
          <dd className="mt-0.5 text-xs font-medium text-brand-text">4</dd>
        </div>
      </dl>
    </aside>
  );
}

export function AuthFrame({
  hasAside = true,
  topRight,
  children,
}: {
  readonly hasAside?: boolean | undefined;
  readonly topRight?: React.ReactNode | undefined;
  readonly children: React.ReactNode;
}) {
  return (
    <Frame.Shell>
      <Frame.Topbar className="h-14 flex-nowrap justify-between md:h-auto">
        <div className="flex items-center border-r border-dashed border-brand-base/30 px-4 md:px-5">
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

        <div className="flex items-stretch">
          {topRight ?? (
            <Wouter.Link
              href={paths.explore.hub.getHref()}
              className="flex items-center gap-1.5 border-l border-dashed border-brand-base/30 px-4 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text"
            >
              <Lucide.Telescope className="size-3.5" />
              <span>Explore</span>
            </Wouter.Link>
          )}
        </div>
      </Frame.Topbar>

      <Frame.Body
        className={
          hasAside
            ? "grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]"
            : "grid grid-cols-1"
        }
      >
        <div className="flex flex-col justify-between">
          <main className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8 sm:py-14">
            {children}
          </main>

          <footer className="flex items-center justify-between border-t border-brand-base/15 px-5 py-3.5 font-roboto-mono text-[10px] text-brand-text-lighter sm:px-8">
            <span>&copy; 2026 RetireAway</span>
            <span>Privacy policy</span>
          </footer>
        </div>

        {hasAside && <AuthEditorialAside />}
      </Frame.Body>
    </Frame.Shell>
  );
}
