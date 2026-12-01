import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import {
  Compare,
  FinalCta,
  Hero,
  Journey,
  Pitfalls,
  Stats,
  WorkspacePreview,
} from "./sections";
import { useSession } from "#/contexts/session";

const FEATURED_LINKS = [
  { label: "Portugal", href: "/explore/destinations/portugal" },
  { label: "Spain", href: "/explore/destinations/spain" },
  { label: "Thailand", href: "/explore/destinations/thailand" },
  { label: "Greece", href: "/explore/destinations/greece" },
  { label: "Panama", href: "/explore/destinations/panama" },
] as const;

const PRODUCT_LINKS = [
  { label: "Explore Hub", href: "/explore" },
  { label: "All Destinations", href: "/explore/destinations" },
  { label: "Vetted Specialists", href: "/explore/specialists" },
  { label: "Matchmaker Quiz", href: "/matchmaker/quiz" },
  { label: "Head-to-Head Compare", href: "/compare" },
  { label: "Cost Calculator", href: "/calculator/portugal" },
] as const;

const WORKSPACE_LINKS = [
  { label: "Workspace Overview", href: "/workspace" },
  { label: "Retirement Plans", href: "/plans" },
  { label: "Saved Shortlist", href: "/saved" },
  { label: "Account", href: "/user" },
] as const;

export function Home() {
  const session = useSession();
  const isSignedIn = session.tag === "Authenticated";

  return (
    <div className="min-h-svh bg-brand-surface-light text-brand-text antialiased">
      <div className="grid min-h-svh grid-cols-1 grid-rows-[auto_1fr] md:grid-cols-[28px_1fr_28px] md:grid-rows-[28px_56px_1fr_28px]">
        {/* Top gutters */}
        <div className="hidden border-r border-b border-dashed border-brand-base/30 md:col-start-1 md:row-start-1 md:block" />
        <div className="hidden border-b border-dashed border-brand-base/30 md:col-start-2 md:row-start-1 md:block" />
        <div className="hidden border-b border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-1 md:block" />

        {/* Marketing Topbar */}
        <header className="flex flex-wrap items-stretch justify-between border-b border-dashed border-brand-base/30 bg-brand-surface-light md:col-start-2 md:row-start-2 md:flex-nowrap">
          <div className="flex h-14 items-center border-r border-dashed border-brand-base/30 px-4 md:h-auto md:px-5">
            <Wouter.Link
              href="/"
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
              href="/explore"
              className="flex shrink-0 items-center gap-1.5 px-4 py-3 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text md:border-l md:border-dashed md:border-brand-base/30 md:py-0"
            >
              <Lucide.Telescope className="size-3.5" />
              Explore
            </Wouter.Link>

            <Wouter.Link
              href="/matchmaker"
              className="flex shrink-0 items-center gap-1.5 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text md:py-0"
            >
              <Lucide.Sparkles className="size-3.5" />
              Matchmaker
            </Wouter.Link>

            {isSignedIn ? (
              <Wouter.Link
                href="/workspace"
                className="ml-auto flex shrink-0 items-center gap-1.5 border-l border-dashed border-brand-base/30 bg-brand-primary px-4 py-3 font-roboto-mono text-xs font-medium text-brand-surface transition-opacity hover:opacity-90 md:ml-0 md:py-0"
              >
                <Lucide.Birdhouse className="size-3.5" />
                Open workspace
              </Wouter.Link>
            ) : (
              <Wouter.Link
                href="/auth/login"
                className="ml-auto flex shrink-0 items-center gap-1.5 border-l border-dashed border-brand-base/30 bg-brand-primary px-4 py-3 font-roboto-mono text-xs font-medium text-brand-surface transition-opacity hover:opacity-90 md:ml-0 md:py-0"
              >
                <Lucide.LogIn className="size-3.5" />
                Sign in
              </Wouter.Link>
            )}
          </nav>
        </header>

        {/* Left & right side gutters */}
        <div className="hidden border-r border-dashed border-brand-base/30 md:col-start-1 md:row-span-2 md:row-start-2 md:block" />
        <div className="hidden border-l border-dashed border-brand-base/30 md:col-start-3 md:row-span-2 md:row-start-2 md:block" />

        {/* Main Content */}
        <div className="flex flex-col md:col-start-2 md:row-start-3">
          <main className="flex-1">
            <Hero />
            <Stats />
            <Pitfalls />
            <WorkspacePreview />
            <Compare />
            <Journey />
            <FinalCta />
          </main>

          {/* Architectural Footer */}
          <footer className="border-t border-dashed border-brand-base/30 bg-brand-surface/45 px-5 py-10 sm:px-8 lg:px-12">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
              <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
                <Wouter.Link
                  href="/"
                  className="inline-flex items-center gap-0.5 text-brand-text"
                >
                  <Lucide.Bird className="size-5 stroke-brand-primary" />
                  <span className="text-base font-semibold tracking-tight">
                    Retire<span className="text-brand-primary">Away</span>
                  </span>
                </Wouter.Link>
                <p className="max-w-xs text-xs leading-relaxed text-brand-text-muted">
                  Destination research, financial clarity, vetted specialists,
                  and 4-stage planning in one calm workspace.
                </p>
              </div>

              <div>
                <h3 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
                  Destinations
                </h3>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-brand-text-muted">
                  {FEATURED_LINKS.map((item) => (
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

              <div>
                <h3 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
                  Tools
                </h3>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-brand-text-muted">
                  {PRODUCT_LINKS.map((item) => (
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

              <div>
                <h3 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
                  Workspace
                </h3>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-brand-text-muted">
                  {WORKSPACE_LINKS.map((item) => (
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
            </div>

            <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-brand-base/15 pt-5 font-roboto-mono text-[10px] text-brand-text-lighter">
              <span>&copy; 2026 RetireAway</span>
              <span>Plan your retirement with clarity</span>
            </div>
          </footer>
        </div>

        {/* Bottom gutters */}
        <div className="hidden border-t border-r border-dashed border-brand-base/30 md:col-start-1 md:row-start-4 md:block" />
        <div className="hidden border-t border-dashed border-brand-base/30 md:col-start-2 md:row-start-4 md:block" />
        <div className="hidden border-t border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-4 md:block" />
      </div>
    </div>
  );
}
