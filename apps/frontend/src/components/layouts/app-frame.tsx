import { Menu } from "@base-ui/react/menu";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { MobileTopbarWithDialog } from "#/components/layouts/mobile-nav-dialog";
import { type BreadcrumbEntry, Breadcrumbs } from "#/components/ui/breadcrumbs";
import { Flag } from "#/components/ui/flag";
import { Frame } from "#/components/ui/frame";
import { paths } from "#/config/paths";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrencies, useCurrency } from "#/lib/contexts/currency-context";
import { useSession } from "#/lib/contexts/session-context";

export type FrameSection =
  | "Workspace"
  | "Plans"
  | "Explore"
  | "Matchmaker"
  | "Compare"
  | "Saved"
  | "User";

export type FrameCrumb = BreadcrumbEntry;

function CurrencySelectorMenu() {
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <Menu.Root>
      <Menu.Trigger
        title="Select currency"
        className="flex cursor-pointer items-center gap-1.5 px-3.5 font-roboto-mono text-xs font-medium text-brand-text-muted transition-colors hover:text-brand-text"
      >
        <Flag
          code={selectedCurrency.country}
          label={selectedCurrency.code}
          size="xs"
        />
        <span>{selectedCurrency.code.toUpperCase()}</span>
        <Lucide.ChevronDown className="size-3 text-brand-text-lighter" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner align="start" sideOffset={6}>
          <Menu.Popup className="z-50 max-h-72 min-w-32 overflow-y-auto border border-brand-base/25 bg-brand-surface-light p-1 shadow-sm outline-none">
            {currencies.map((currency) => (
              <Menu.Item
                key={currency.code}
                onClick={() => {
                  setSelectedCurrency(currency);
                }}
                className="flex cursor-pointer items-center gap-2 px-2.5 py-1.5 font-roboto-mono text-xs text-brand-text-muted outline-none select-none data-highlighted:bg-brand-surface data-highlighted:text-brand-text"
              >
                <Flag code={currency.country} label={currency.code} size="xs" />
                <span>{currency.code.toUpperCase()}</span>
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function navItemClass(isActive: boolean, isFirstItem = false): string {
  const borderClass = isFirstItem
    ? "md:border-l md:border-dashed md:border-brand-base/30"
    : "border-l border-dashed border-brand-base/30";
  const stateClass = isActive
    ? "bg-brand-surface text-brand-text"
    : "text-brand-text-muted hover:text-brand-text";
  return `flex shrink-0 items-center gap-2 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:py-0 ${borderClass} ${stateClass}`;
}

function AppTopbarSessionLink({
  isWorkspaceActive,
}: {
  readonly isWorkspaceActive: boolean;
}) {
  const session = useSession();

  if (session.tag === "Authenticated") {
    return (
      <Wouter.Link
        href={paths.workspace.getHref()}
        className={`ml-auto md:ml-0 ${navItemClass(isWorkspaceActive)}`}
      >
        <Lucide.Birdhouse className="size-3.5" />
        <span>Workspace</span>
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

function AuthenticatedTopbarLinks({
  activeSection,
}: {
  readonly activeSection?: FrameSection | undefined;
}) {
  return (
    <>
      <Wouter.Link
        href={paths.plans.getHref()}
        className={navItemClass(activeSection === "Plans", true)}
      >
        <Lucide.ClipboardList className="size-3.5" />
        Plans
      </Wouter.Link>

      <Wouter.Link
        href={paths.matchmaker.rankings.getHref()}
        className={navItemClass(activeSection === "Matchmaker")}
      >
        <Lucide.Sparkles className="size-3.5" />
        Matchmaker
      </Wouter.Link>

      <Wouter.Link
        href={paths.explore.hub.getHref()}
        className={navItemClass(activeSection === "Explore")}
      >
        <Lucide.Telescope className="size-3.5" />
        Explore
      </Wouter.Link>
    </>
  );
}

function UnauthenticatedTopbarLinks({
  activeSection,
  compareCount,
}: {
  readonly activeSection?: FrameSection | undefined;
  readonly compareCount: number;
}) {
  return (
    <>
      <Wouter.Link
        href={paths.explore.hub.getHref()}
        className={navItemClass(activeSection === "Explore", true)}
      >
        <Lucide.Telescope className="size-3.5" />
        Explore
      </Wouter.Link>

      <Wouter.Link
        href={paths.compare.getHref()}
        className={navItemClass(activeSection === "Compare")}
      >
        <Lucide.GitCompareArrows className="size-3.5" />
        <span>Compare</span>
        {compareCount > 0 && (
          <span className="inline-flex size-4 items-center justify-center rounded-full bg-brand-accent font-roboto-mono text-[10px] font-medium text-white">
            {compareCount}
          </span>
        )}
      </Wouter.Link>
    </>
  );
}

function AppTopbarNav({
  activeSection,
}: {
  readonly activeSection?: FrameSection | undefined;
}) {
  const session = useSession();
  const compare = useCompare();

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden md:flex md:w-auto md:items-stretch"
    >
      {session.tag === "Authenticated" ? (
        <AuthenticatedTopbarLinks activeSection={activeSection} />
      ) : (
        <UnauthenticatedTopbarLinks
          activeSection={activeSection}
          compareCount={compare.selectedCountries.length}
        />
      )}

      <AppTopbarSessionLink
        isWorkspaceActive={activeSection === "Workspace"}
      />
    </nav>
  );
}

export function AppFrame({
  activeSection,
  crumbs,
  isWide = false,
  children,
}: {
  readonly activeSection?: FrameSection | undefined;
  readonly crumbs?: readonly FrameCrumb[] | undefined;
  readonly isWide?: boolean | undefined;
  readonly children: React.ReactNode;
}) {
  return (
    <Frame.Shell>
      <Frame.Topbar>
        <MobileTopbarWithDialog activeSection={activeSection} />

        <div className="hidden items-stretch md:flex">
          <div className="flex items-center border-r border-dashed border-brand-base/30 px-5">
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

          <div className="flex shrink-0 items-stretch border-r border-dashed border-brand-base/30">
            <CurrencySelectorMenu />
          </div>
        </div>

        <div className="hidden flex-1 md:block" />

        <AppTopbarNav activeSection={activeSection} />
      </Frame.Topbar>

      <Frame.Main width={isWide ? "wide" : "standard"}>
        {crumbs !== undefined && <Breadcrumbs items={crumbs} />}
        {children}
      </Frame.Main>
    </Frame.Shell>
  );
}
