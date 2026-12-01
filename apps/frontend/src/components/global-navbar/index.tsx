import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { Menu } from "@base-ui/react/menu";
import { useSession } from "#/contexts/session";
import { useCurrency, useCurrencies } from "#/contexts/currency";
import { sidebarDialogHandle } from "#/components/sidebar/handle";

export function GlobalNavbar() {
  const session = useSession();
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <header className="w-full border-b border-brand-base/10">
      <div className="mx-auto grid h-16 max-w-310 grid-cols-2 gap-8 px-6 lg:grid-cols-3 lg:px-8">
        <div className="flex items-center justify-start">
          <Wouter.Link href="~/">
            <div className="flex cursor-pointer items-center gap-0 text-brand-text">
              <Lucide.Bird className="size-5 stroke-brand-primary" />
              <span className="text-lg font-semibold tracking-tighter">
                Retire<span className="text-brand-primary">Away</span>
              </span>
            </div>
          </Wouter.Link>
        </div>

        <nav className="hidden items-center justify-center gap-6 lg:flex">
          <NavItem label="Plans" href="~/plans" icon={Lucide.ClipboardList} />

          <NavItem label="Explore" href="~/explore" icon={Lucide.Telescope} />

          <NavItem
            label="Matchmaker"
            href="~/matchmaker"
            icon={Lucide.Sparkles}
          />

          <NavItem
            label="Compare"
            href="~/compare"
            icon={Lucide.GitCompareArrows}
          />

          <NavItem label="Saved" href="~/saved" icon={Lucide.Bookmark} />
        </nav>

        <div className="flex items-center justify-end gap-2 lg:gap-6">
          <Menu.Root>
            <Menu.Trigger title="Select currency">
              <div className="flex cursor-pointer items-center rounded-s-full rounded-e-full bg-brand-primary-light/40 p-1">
                <div className="relative size-5 overflow-hidden rounded-full border border-brand-primary">
                  <img
                    src={`https://flagcdn.com/w40/${selectedCurrency.country}.png`}
                    srcSet={`https://flagcdn.com/w80/${selectedCurrency.country}.png 2x`}
                    width="40"
                    alt={selectedCurrency.code}
                    className="absolute top-0 left-0 size-full object-cover object-center"
                  />
                </div>
                <span className="px-1 text-sm font-semibold tracking-tight text-brand-primary">
                  {selectedCurrency.code}
                </span>
              </div>
            </Menu.Trigger>

            <Menu.Portal>
              <Menu.Positioner align="end" sideOffset={8}>
                <Menu.Popup>
                  <div className="z-50 max-h-72 min-w-28 overflow-y-auto rounded-lg border border-brand-base/20 bg-brand-surface-light p-1 shadow-lg outline-none">
                    {currencies.map((currency) => (
                      <Menu.Item
                        key={currency.code}
                        onClick={() => {
                          setSelectedCurrency(currency);
                        }}
                      >
                        <div className="flex cursor-pointer flex-row items-center gap-1.5 rounded-lg p-1 transition-colors outline-none select-none data-highlighted:bg-brand-primary-light/40">
                          <div className="relative size-5 overflow-hidden rounded-full border border-brand-primary">
                            <img
                              src={`https://flagcdn.com/w40/${currency.country}.png`}
                              srcSet={`https://flagcdn.com/w80/${currency.country}.png 2x`}
                              width="40"
                              alt={currency.code}
                              className="absolute top-0 left-0 size-full object-cover object-center"
                            />
                          </div>
                          <span className="px-1 text-sm font-semibold tracking-tight text-brand-primary">
                            {currency.code.toUpperCase()}
                          </span>
                        </div>
                      </Menu.Item>
                    ))}
                  </div>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>

          {session.tag === "Authenticated" ? (
            <Wouter.Link href="~/user">
              <div className="hidden size-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-brand-base/20 text-base font-semibold text-brand-primary lg:flex">
                {session.profile?.name === undefined ? (
                  <Lucide.UserRound className="size-5 stroke-brand-primary" />
                ) : (
                  session.profile.name
                    .split(" ")
                    .slice(0, 2)
                    .map((item) => item.at(0))
                    .join("")
                )}
              </div>
            </Wouter.Link>
          ) : (
            <Wouter.Link href="~/auth/login">
              <span className="hidden cursor-pointer rounded-full bg-brand-primary px-5 py-2 text-sm font-medium whitespace-nowrap text-brand-surface transition-colors hover:bg-brand-primary-dark lg:inline-block">
                Sign in
              </span>
            </Wouter.Link>
          )}

          <div className="flex items-center lg:hidden">
            <Dialog.Trigger handle={sidebarDialogHandle}>
              <Lucide.Menu className="size-6 stroke-brand-text" />
            </Dialog.Trigger>
          </div>
        </div>
      </div>
    </header>
  );
}

export type NavItemProps = {
  readonly label: string;
  readonly href: string;
  readonly icon?: Lucide.LucideIcon;
};

function NavItem({ label, href, icon: Icon }: NavItemProps) {
  return (
    <Wouter.Link href={href}>
      <div className="group flex cursor-pointer items-center gap-0.5">
        {Icon && (
          <Icon className="size-3.5 stroke-brand-accent transition-colors group-hover:stroke-brand-accent" />
        )}
        <span className="text-sm font-semibold tracking-tight text-brand-text-muted transition-colors group-hover:text-brand-primary">
          {label}
        </span>
      </div>
    </Wouter.Link>
  );
}
