import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { useSession } from "#/contexts/session";
import { sidebarDialogHandle } from "#/components/sidebar/handle";

export function Topbar() {
  const session = useSession();

  return (
    <>
      <div className="h-15" />

      <div className="fixed top-0 left-0 z-20 w-full border-b border-neutral-200 bg-white">
        <nav className="mx-auto grid h-15 max-w-280 grow grid-cols-[min-content_auto_min-content] gap-8 px-6">
          <Wouter.Link href="~/" className="contents">
            <div className="flex items-center justify-start">
              <div className="flex items-center lg:gap-0.5">
                <Lucide.Bird className="size-5 stroke-neutral-900 lg:size-6.5" />
                <div className="text-lg leading-none font-bold tracking-tight text-neutral-900 lg:text-2xl">
                  Retire<span className="text-primary">Away</span>
                </div>
              </div>
            </div>
          </Wouter.Link>

          <div />

          <div className="flex items-center justify-end gap-4 lg:hidden">
            <Wouter.Link href="/matchmaker">
              <div className="flex flex-row items-center gap-1 rounded-s-full rounded-e-full border border-neutral-600 bg-primary-light px-3 py-2 shadow-sm">
                <Lucide.Sparkles className="size-3.5 fill-amber-400 stroke-neutral-900" />
                <p className="text-xs font-medium">Matchmaker</p>
              </div>
            </Wouter.Link>

            <Dialog.Trigger handle={sidebarDialogHandle}>
              <Lucide.Menu className="size-5 text-neutral-900" />
            </Dialog.Trigger>
          </div>

          <div className="hidden items-center justify-end gap-8 lg:flex">
            <GenericLink
              href="~/explore"
              icon={Lucide.Telescope}
              text="Explore"
            />

            <Wouter.Link href="~/matchmaker" className="contents">
              <div className="flex cursor-pointer items-center gap-1">
                <Lucide.Sparkles className="size-4 fill-amber-400 stroke-neutral-900" />
                <span className="text-sm leading-none font-semibold tracking-tight text-neutral-900">
                  Match<span className="text-primary">maker</span>
                </span>
              </div>
            </Wouter.Link>

            {session.tag === "NotAuthenticated" && (
              <Wouter.Link href="~/auth/login">
                <div className="flex rounded-s-full rounded-e-full border border-neutral-700 bg-primary/10 px-4 py-3 shadow-md">
                  <span className="text-sm leading-none font-semibold tracking-tight whitespace-nowrap text-neutral-900">
                    Sign in
                  </span>
                </div>
              </Wouter.Link>
            )}

            {session.tag === "Loading" && (
              <div>
                <div className="flex rounded-s-full rounded-e-full border border-neutral-700 bg-primary/10 px-4 py-3 shadow-md">
                  <span className="text-sm leading-none font-semibold tracking-tight whitespace-nowrap text-neutral-900">
                    Sign in
                  </span>
                </div>
              </div>
            )}

            {session.tag === "Authenticated" && (
              <Wouter.Link href="~/user/dashboard">
                <div className="flex size-8 items-center justify-center rounded-full border border-neutral-600 bg-white shadow-md">
                  <Lucide.UserRound className="size-4 stroke-neutral-900" />
                </div>
              </Wouter.Link>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}

type GenericLinkProps = Readonly<{
  icon: Lucide.LucideIcon;
  text: string;
  href: string;
}>;

function GenericLink({ icon: Icon, text, href }: GenericLinkProps) {
  return (
    <Wouter.Link href={href} className="contents">
      <div className="flex items-center gap-1">
        <Icon className="size-4 stroke-neutral-900" />
        <span className="text-sm leading-none font-semibold tracking-tight text-neutral-900">
          {text}
        </span>
      </div>
    </Wouter.Link>
  );
}
