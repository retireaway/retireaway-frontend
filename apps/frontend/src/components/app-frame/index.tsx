import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Menu } from "@base-ui/react/menu";
import { useCompare } from "#/contexts/compare";
import { useCurrencies, useCurrency } from "#/contexts/currency";
import { useSession } from "#/contexts/session";

export type FrameSection =
  | "Workspace"
  | "Plans"
  | "Explore"
  | "Matchmaker"
  | "Compare"
  | "Saved"
  | "User";

export type FrameCrumb = {
  readonly label: string;
  readonly onClick?: () => void;
};

type AppFrameProps = {
  readonly activeSection?: FrameSection;
  readonly crumbs?: readonly FrameCrumb[];
  readonly wide?: boolean;
  readonly children: React.ReactNode;
};

export function AppFrame({
  activeSection,
  crumbs,
  wide = false,
  children,
}: AppFrameProps) {
  const session = useSession();
  const compare = useCompare();
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  const compareCount = compare.selectedCountries.length;

  return (
    <div className="min-h-svh bg-brand-surface-light text-brand-text antialiased">
      <div className="grid min-h-svh grid-cols-1 grid-rows-[auto_1fr] md:grid-cols-[28px_1fr_28px] md:grid-rows-[28px_56px_1fr_28px]">
        {/* Top gutters */}
        <div className="hidden border-r border-b border-dashed border-brand-base/30 md:col-start-1 md:row-start-1 md:block" />
        <div className="hidden border-b border-dashed border-brand-base/30 md:col-start-2 md:row-start-1 md:block" />
        <div className="hidden border-b border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-1 md:block" />

        {/* Uniform Topbar: [logo] [currency] ... [plans] [explore] [matchmaker] [compare] [saved] [user] */}
        <header className="flex flex-wrap items-stretch border-b border-dashed border-brand-base/30 bg-brand-surface-light md:col-start-2 md:row-start-2 md:flex-nowrap">
          {/* Left group: Workspace + Currency */}
          <div className="flex h-14 items-stretch md:h-auto">
            <div className="flex items-center border-r border-dashed border-brand-base/30 px-4 md:px-5">
              <Wouter.Link
                href="/workspace"
                className="flex items-center gap-0.5 text-brand-text transition-opacity hover:opacity-80"
              >
                <Lucide.Birdhouse className="size-5 shrink-0 stroke-brand-primary" />
                <span className="text-base font-semibold tracking-tight">
                  Work<span className="text-brand-primary">space</span>
                </span>
              </Wouter.Link>
            </div>

            <div className="flex shrink-0 items-stretch border-r border-dashed border-brand-base/30">
              <Menu.Root>
                <Menu.Trigger
                  title="Select currency"
                  className="flex cursor-pointer items-center gap-1.5 px-3.5 font-roboto-mono text-xs font-medium text-brand-text-muted transition-colors hover:text-brand-text"
                >
                  <img
                    src={`https://flagcdn.com/${selectedCurrency.country}.svg`}
                    alt={selectedCurrency.code}
                    className="size-3.5 rounded-full border border-brand-base/25 object-cover"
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
                          <img
                            src={`https://flagcdn.com/${currency.country}.svg`}
                            alt={currency.code}
                            className="size-3.5 rounded-full border border-brand-base/25 object-cover"
                          />
                          <span>{currency.code.toUpperCase()}</span>
                        </Menu.Item>
                      ))}
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.Root>
            </div>
          </div>

          <div className="hidden flex-1 md:block" />

          {/* Right group: Plans | Explore | Matchmaker | Compare | Saved | User */}
          <nav
            aria-label="Primary navigation"
            className="flex w-full items-stretch overflow-x-auto border-t border-dashed border-brand-base/25 md:w-auto md:border-t-0"
          >
            <Wouter.Link
              href="/plans"
              className={`flex shrink-0 items-center gap-2 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:border-l md:border-dashed md:border-brand-base/30 md:py-0 ${
                activeSection === "Plans"
                  ? "bg-brand-surface text-brand-text"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
            >
              <Lucide.ClipboardList className="size-3.5" />
              Plans
            </Wouter.Link>

            <Wouter.Link
              href="/explore"
              className={`flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:py-0 ${
                activeSection === "Explore"
                  ? "bg-brand-surface text-brand-text"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
            >
              <Lucide.Telescope className="size-3.5" />
              Explore
            </Wouter.Link>

            <Wouter.Link
              href="/matchmaker"
              className={`flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:py-0 ${
                activeSection === "Matchmaker"
                  ? "bg-brand-surface text-brand-text"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
            >
              <Lucide.Sparkles className="size-3.5" />
              Matchmaker
            </Wouter.Link>

            <Wouter.Link
              href="/compare"
              className={`flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:py-0 ${
                activeSection === "Compare"
                  ? "bg-brand-surface text-brand-text"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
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
              href="/saved"
              className={`flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:py-0 ${
                activeSection === "Saved"
                  ? "bg-brand-surface text-brand-text"
                  : "text-brand-text-muted hover:text-brand-text"
              }`}
            >
              <Lucide.Bookmark className="size-3.5" />
              Saved
            </Wouter.Link>

            {session.tag === "Authenticated" ? (
              <Wouter.Link
                href="/user"
                className={`flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 px-4 py-3 font-roboto-mono text-xs font-medium transition-colors md:py-0 ${
                  activeSection === "User"
                    ? "bg-brand-surface text-brand-text"
                    : "text-brand-text-muted hover:text-brand-text"
                }`}
              >
                <Lucide.User className="size-3.5" />
                <span className="max-w-28 truncate">
                  {session.profile?.name ?? "User"}
                </span>
              </Wouter.Link>
            ) : (
              <Wouter.Link
                href="/auth/login"
                className="flex shrink-0 items-center gap-2 border-l border-dashed border-brand-base/30 bg-brand-primary px-4 py-3 font-roboto-mono text-xs font-medium text-brand-surface transition-opacity hover:opacity-90 md:py-0"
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

        {/* Center content */}
        <main
          className={`mx-auto flex w-full flex-col px-5 pt-10 pb-16 sm:px-8 md:col-start-2 md:row-start-3 md:pt-14 ${
            wide ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          {crumbs !== undefined && crumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 font-roboto-mono text-[11px] text-brand-text-light"
            >
              {crumbs.map((crumb, index) => {
                const isLast = index === crumbs.length - 1;
                return (
                  <React.Fragment key={`${crumb.label}-${String(index)}`}>
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-brand-text-lighter"
                      >
                        ›
                      </span>
                    )}
                    {isLast || crumb.onClick === undefined ? (
                      <span className="text-brand-text">{crumb.label}</span>
                    ) : (
                      <button
                        type="button"
                        onClick={crumb.onClick}
                        className="cursor-pointer text-brand-text-light transition-colors hover:text-brand-text hover:underline"
                      >
                        {crumb.label}
                      </button>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          )}

          {children}
        </main>

        {/* Bottom gutters */}
        <div className="hidden border-t border-r border-dashed border-brand-base/30 md:col-start-1 md:row-start-4 md:block" />
        <div className="hidden border-t border-dashed border-brand-base/30 md:col-start-2 md:row-start-4 md:block" />
        <div className="hidden border-t border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-4 md:block" />
      </div>
    </div>
  );
}
