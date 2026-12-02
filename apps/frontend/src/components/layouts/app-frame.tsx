import { Menu } from "@base-ui/react/menu";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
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
  isUserActive,
}: {
  readonly isUserActive: boolean;
}) {
  const session = useSession();

  if (session.tag === "Authenticated") {
    return (
      <Wouter.Link
        href={paths.user.getHref()}
        className={`ml-auto md:ml-0 ${navItemClass(isUserActive)}`}
      >
        <Lucide.User className="size-3.5" />
        <span>{session.profile?.name.split(" ", 1)[0] ?? "Account"}</span>
      </Wouter.Link>
    );
  }

  return (
    <Wouter.Link
      href={paths.auth.login.getHref()}
      className="ml-auto flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs font-medium text-brand-primary transition-colors hover:bg-brand-surface md:ml-0 md:py-0"
    >
      <Lucide.LogIn className="size-3.5" />
      Sign in
    </Wouter.Link>
  );
}

function AppTopbarNav({
  activeSection,
}: {
  readonly activeSection?: FrameSection | undefined;
}) {
  const compare = useCompare();
  const compareCount = compare.selectedCountries.length;

  return (
    <nav
      aria-label="Primary navigation"
      className="flex w-full items-stretch overflow-x-auto border-t border-dashed border-brand-base/25 md:w-auto md:border-t-0"
    >
      <Wouter.Link
        href={paths.plans.getHref()}
        className={navItemClass(activeSection === "Plans", true)}
      >
        <Lucide.ClipboardList className="size-3.5" />
        Plans
      </Wouter.Link>

      <Wouter.Link
        href={paths.explore.hub.getHref()}
        className={navItemClass(activeSection === "Explore")}
      >
        <Lucide.Telescope className="size-3.5" />
        Explore
      </Wouter.Link>

      <Wouter.Link
        href={paths.matchmaker.rankings.getHref()}
        className={navItemClass(activeSection === "Matchmaker")}
      >
        <Lucide.Sparkles className="size-3.5" />
        Matchmaker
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

      <Wouter.Link
        href={paths.saved.getHref()}
        className={navItemClass(activeSection === "Saved")}
      >
        <Lucide.Bookmark className="size-3.5" />
        Saved
      </Wouter.Link>

      <AppTopbarSessionLink isUserActive={activeSection === "User"} />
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
        <div className="flex h-14 items-stretch md:h-auto">
          <div className="flex items-center border-r border-dashed border-brand-base/30 px-4 md:px-5">
            <Wouter.Link
              href={paths.workspace.getHref()}
              className="flex items-center gap-0.5 text-brand-text transition-opacity hover:opacity-80"
            >
              <Lucide.Birdhouse className="size-5 shrink-0 stroke-brand-primary" />
              <span className="text-base font-semibold tracking-tight">
                Work<span className="text-brand-primary">space</span>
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
