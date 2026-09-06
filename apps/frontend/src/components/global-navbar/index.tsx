import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { useSession } from "#/contexts/session";
import { sidebarDialogHandle } from "#/components/sidebar/handle";

export function GlobalNavbar() {
  const session = useSession();

  return (
    <header className="w-full border-b border-brand-base/10 bg-brand-surface">
      <div className="mx-auto grid h-16 max-w-310 grid-cols-3 gap-8 px-6 lg:px-8">
        <div className="flex items-center justify-start">
          <Wouter.Link href="/">
            <div className="flex cursor-pointer items-center gap-0 text-brand-text">
              <Lucide.Bird className="size-5 stroke-brand-primary" />
              <span className="text-lg font-semibold tracking-tighter">
                Retire<span className="text-brand-primary">Away</span>
              </span>
            </div>
          </Wouter.Link>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          <NavItem label="Explore" href="/explore" icon={Lucide.Telescope} />

          <NavItem
            label="Plan"
            href="/planning/portugal"
            icon={Lucide.NotepadText}
          />

          <NavItem
            label="Matchmaker"
            href="/matchmaker"
            icon={Lucide.Sparkles}
          />

          <NavItem
            label="Compare"
            href="/compare"
            icon={Lucide.GitCompareArrows}
          />
        </nav>

        <div className="flex items-center justify-end gap-6">
          <button type="button" title="Select currency">
            <div className="flex cursor-pointer items-center gap-1 rounded-md bg-brand-primary-light/40 px-1.5 py-1">
              <Lucide.Wallet className="size-3.5 shrink-0 stroke-brand-text" />
              <span className="text-xs font-semibold tracking-tight text-brand-text">
                USD
              </span>
            </div>
          </button>

          {session.tag === "Authenticated" ? (
            <Wouter.Link href="/user/dashboard">
              <div className="hidden cursor-pointer items-center gap-2 rounded-full border border-brand-base/20 bg-brand-surface px-3.5 py-1.5 transition-colors hover:border-brand-primary lg:flex">
                <Lucide.UserRound className="size-4 stroke-brand-primary" />
                <span className="text-sm font-medium whitespace-nowrap text-brand-text">
                  {session.profile?.name ?? "Dashboard"}
                </span>
              </div>
            </Wouter.Link>
          ) : (
            <Wouter.Link href="/auth/login">
              <span className="hidden cursor-pointer rounded-full bg-brand-primary px-5 py-2 text-sm font-medium whitespace-nowrap text-brand-surface transition-colors hover:bg-brand-primary-dark lg:inline-block">
                Sign in
              </span>
            </Wouter.Link>
          )}

          <div className="lg:hidden">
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
          <Icon className="size-3.5 stroke-brand-text-muted transition-colors group-hover:stroke-brand-primary" />
        )}
        <span className="text-sm font-semibold tracking-tight text-brand-text-muted transition-colors group-hover:text-brand-primary">
          {label}
        </span>
      </div>
    </Wouter.Link>
  );
}
