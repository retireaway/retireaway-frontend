import { Dialog } from "@base-ui/react/dialog";
import { Select } from "@base-ui/react/select";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import type { FrameSection } from "#/components/layouts/app-frame";
import { Flag } from "#/components/ui/flag";
import { paths } from "#/config/paths";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrencies, useCurrency } from "#/lib/contexts/currency-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CurrencyT } from "#/types/currency";

type MobileNavItem = {
  readonly section?: FrameSection;
  readonly label: string;
  readonly href: string;
  readonly icon: React.ComponentType<{ readonly className?: string }>;
  readonly badgeCount?: number;
  readonly isPrimaryCta?: boolean;
};

function buildMobileNavItems(
  isSignedIn: boolean,
  compareCount: number,
): readonly MobileNavItem[] {
  if (isSignedIn) {
    return [
      {
        section: "Plans",
        label: "Plans",
        href: paths.plans.getHref(),
        icon: Lucide.ClipboardList,
      },
      {
        section: "Matchmaker",
        label: "Matchmaker",
        href: paths.matchmaker.rankings.getHref(),
        icon: Lucide.Sparkles,
      },
      {
        section: "Explore",
        label: "Explore",
        href: paths.explore.hub.getHref(),
        icon: Lucide.Telescope,
      },
      {
        section: "Workspace",
        label: "Workspace",
        href: paths.workspace.getHref(),
        icon: Lucide.Birdhouse,
      },
    ];
  }

  return [
    {
      section: "Explore",
      label: "Explore",
      href: paths.explore.hub.getHref(),
      icon: Lucide.Telescope,
    },
    {
      section: "Compare",
      label: "Compare",
      href: paths.compare.getHref(),
      icon: Lucide.GitCompareArrows,
      badgeCount: compareCount,
    },
    {
      label: "Sign in",
      href: paths.auth.login.getHref(),
      icon: Lucide.LogIn,
      isPrimaryCta: true,
    },
  ];
}

function MobileDialogHeader({ onClose }: { readonly onClose: () => void }) {
  return (
    <div className="flex h-14 shrink-0 items-stretch justify-between border-b border-dashed border-brand-base/30">
      <Wouter.Link
        href={paths.home.getHref()}
        onClick={onClose}
        className="flex items-center gap-0.5 border-r border-dashed border-brand-base/30 px-4 text-brand-text transition-opacity hover:opacity-80"
      >
        <Lucide.Bird className="size-5 shrink-0 stroke-brand-primary" />
        <span className="text-base font-semibold tracking-tight">
          Retire<span className="text-brand-primary">Away</span>
        </span>
      </Wouter.Link>

      <Dialog.Close
        aria-label="Close navigation menu"
        className="flex w-14 shrink-0 cursor-pointer items-center justify-center border-l border-dashed border-brand-base/30 text-brand-text-muted transition-colors hover:bg-brand-surface hover:text-brand-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-accent"
      >
        <Lucide.X className="size-5" />
      </Dialog.Close>
    </div>
  );
}

function MobileNavLinkRow({
  item,
  isActive,
  onClose,
}: {
  readonly item: MobileNavItem;
  readonly isActive: boolean;
  readonly onClose: () => void;
}) {
  const IconComponent = item.icon;
  const toneClass =
    item.isPrimaryCta === true
      ? "bg-brand-primary text-brand-surface hover:opacity-90"
      : isActive
        ? "bg-brand-surface text-brand-text"
        : "text-brand-text-muted hover:bg-brand-surface/50 hover:text-brand-text";

  return (
    <li>
      <Wouter.Link
        href={item.href}
        onClick={onClose}
        className={`flex w-full items-center justify-between gap-3 px-5 py-4 font-roboto-mono text-sm font-medium transition-colors ${toneClass}`}
      >
        <span className="flex items-center gap-3">
          <IconComponent className="size-4 shrink-0" />
          <span>{item.label}</span>
        </span>

        {item.badgeCount !== undefined && item.badgeCount > 0 && (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand-accent font-roboto-mono text-[11px] font-medium text-white">
            {item.badgeCount}
          </span>
        )}
      </Wouter.Link>
    </li>
  );
}

function MobileNavLinksList({
  isSignedIn,
  compareCount,
  activeSection,
  onClose,
}: {
  readonly isSignedIn: boolean;
  readonly compareCount: number;
  readonly activeSection?: FrameSection | undefined;
  readonly onClose: () => void;
}) {
  const items = buildMobileNavItems(isSignedIn, compareCount);

  return (
    <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto">
      <ul className="flex flex-col divide-y divide-dashed divide-brand-base/30 border-b border-dashed border-brand-base/30">
        {items.map((item) => (
          <MobileNavLinkRow
            key={item.href}
            item={item}
            isActive={
              item.section !== undefined && activeSection === item.section
            }
            onClose={onClose}
          />
        ))}
      </ul>
    </nav>
  );
}

function MobileCurrencyOptionRow({
  currency,
}: {
  readonly currency: CurrencyT;
}) {
  return (
    <Select.Item
      value={currency.code}
      className="flex cursor-pointer items-center justify-between gap-2 px-2.5 py-2 font-roboto-mono text-xs text-brand-text-muted outline-none select-none data-highlighted:bg-brand-surface data-highlighted:text-brand-text"
    >
      <span className="flex min-w-0 items-center gap-2">
        <Flag code={currency.country} label={currency.code} size="xs" />
        <Select.ItemText className="truncate">
          {currency.code.toUpperCase()} — {currency.name}
        </Select.ItemText>
      </span>
      <Select.ItemIndicator className="shrink-0 text-brand-primary">
        <Lucide.Check className="size-3.5" />
      </Select.ItemIndicator>
    </Select.Item>
  );
}

function MobileCurrencyFooter() {
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <div className="shrink-0 border-t border-dashed border-brand-base/30 bg-brand-surface/40 p-5">
      <span className="mb-2 block font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        Preferred currency
      </span>

      <Select.Root
        value={selectedCurrency.code}
        onValueChange={(nextCode) => {
          const matched = currencies.find((item) => item.code === nextCode);
          if (matched !== undefined) {
            setSelectedCurrency(matched);
          }
        }}
      >
        <Select.Trigger className="flex h-11 w-full cursor-pointer items-center justify-between gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text transition-colors outline-none hover:border-brand-base/50 focus-visible:border-brand-primary">
          <span className="flex min-w-0 items-center gap-2.5">
            <Flag
              code={selectedCurrency.country}
              label={selectedCurrency.code}
              size="xs"
            />
            <span className="truncate">
              {selectedCurrency.code.toUpperCase()} — {selectedCurrency.name}
            </span>
          </span>
          <Select.Icon className="shrink-0 text-brand-text-lighter">
            <Lucide.ChevronUp className="size-3.5" />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Positioner
            side="top"
            align="start"
            sideOffset={6}
            alignItemWithTrigger={false}
            className="z-60 w-(--anchor-width)"
          >
            <Select.Popup className="max-h-64 w-full overflow-y-auto border border-brand-base/25 bg-brand-surface-light p-1 shadow-sm outline-none">
              <Select.List>
                {currencies.map((currency) => (
                  <MobileCurrencyOptionRow
                    key={currency.code}
                    currency={currency}
                  />
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

function useCloseDialogOnDesktopBreakpoint(
  isOpen: boolean,
  onOpenChange: (isNextOpen: boolean) => void,
): void {
  React.useEffect(() => {
    if (!isOpen) {
      return;
    }

    const mediaQuery = globalThis.matchMedia("(min-width: 768px)");
    function handleBreakpointChange(event: MediaQueryListEvent): void {
      if (event.matches) {
        onOpenChange(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [isOpen, onOpenChange]);
}

export function MobileTopbarWithDialog({
  activeSection,
}: {
  readonly activeSection?: FrameSection | undefined;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const session = useSession();
  const compare = useCompare();

  useCloseDialogOnDesktopBreakpoint(isOpen, setIsOpen);

  function closeDialog(): void {
    setIsOpen(false);
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen} modal>
      <div className="flex h-14 w-full items-stretch justify-between md:hidden">
        <Wouter.Link
          href={paths.home.getHref()}
          className="flex items-center gap-0.5 border-r border-dashed border-brand-base/30 px-4 text-brand-text transition-opacity hover:opacity-80"
        >
          <Lucide.Bird className="size-5 shrink-0 stroke-brand-primary" />
          <span className="text-base font-semibold tracking-tight">
            Retire<span className="text-brand-primary">Away</span>
          </span>
        </Wouter.Link>

        <Dialog.Trigger
          aria-label="Open navigation menu"
          className="flex w-14 shrink-0 cursor-pointer items-center justify-center border-l border-dashed border-brand-base/30 text-brand-text-muted transition-colors hover:bg-brand-surface hover:text-brand-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-accent"
        >
          <Lucide.PanelRight className="size-5" />
        </Dialog.Trigger>
      </div>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-brand-text/20 md:hidden" />
        <Dialog.Popup className="fixed inset-0 z-50 flex h-svh w-screen flex-col bg-brand-surface-light text-brand-text outline-none md:hidden">
          <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
          <MobileDialogHeader onClose={closeDialog} />
          <MobileNavLinksList
            isSignedIn={session.tag === "Authenticated"}
            compareCount={compare.selectedCountries.length}
            activeSection={activeSection}
            onClose={closeDialog}
          />
          <MobileCurrencyFooter />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
