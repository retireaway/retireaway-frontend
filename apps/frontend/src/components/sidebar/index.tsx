import { Dialog } from "@base-ui/react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { sidebarDialogHandle } from "./handle";
import { useSession } from "#/contexts/session";

export default function SidebarDialog() {
  const session = useSession();

  const name =
    session.tag === "Authenticated" ? session.profile?.name : undefined;

  return (
    <Dialog.Root handle={sidebarDialogHandle}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 h-dvh bg-black/30 backdrop-blur-xs">
          <Dialog.Popup className="fixed flex h-full w-8/10 flex-col bg-brand-surface">
            <div className="flex flex-row items-center justify-between p-4">
              <div className="flex items-center justify-center gap-1 rounded-md px-2 py-1 font-roboto-mono text-xs font-medium tracking-tight text-brand-text-lighter">
                {/* {__APP_CODENAME__}/{__APP_VERSION__} */}
                v26.39.0-dev
              </div>

              <Dialog.Close className="flex justify-end">
                <Lucide.X className="size-5 stroke-brand-primary stroke-3" />
              </Dialog.Close>
            </div>

            <div className="h-3" />

            <Wouter.Link href="/user">
              <Dialog.Close className="contents">
                <Item icon={Lucide.UserRoundCog} title={name ?? "User"} />
              </Dialog.Close>
            </Wouter.Link>

            <div className="h-3" />
            <div className="mx-6 h-px bg-brand-accent/10" />
            <div className="h-3" />

            <div className="">
              <Wouter.Link href="/plans">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.ClipboardList} title="Plans" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/explore">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Telescope} title="Explore" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/matchmaker">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Sparkles} title="Matchmaker" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/compare">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.GitCompareArrows} title="Compare" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/saved">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Bookmark} title="Saved" />
                </Dialog.Close>
              </Wouter.Link>
            </div>

            <div className="h-3" />
            <div className="mx-6 h-px bg-brand-accent/10" />
            <div className="my-auto" />

            <button
              type="button"
              onClick={() => {
                console.log("Sign out");
              }}
            >
              <Dialog.Close className="contents">
                <Item icon={Lucide.LogOut} title="Sign out" />
              </Dialog.Close>
            </button>

            <div className="h-3" />
          </Dialog.Popup>
        </Dialog.Backdrop>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Item({
  icon: Icon,
  iconOther: IconOther,
  title,
}: {
  icon: Lucide.LucideIcon;
  iconOther?: Lucide.LucideIcon;
  title: string;
}) {
  return (
    <div className="flex items-center justify-start gap-4 px-6 py-5">
      <div className="">
        <Icon className="size-4.5 stroke-brand-accent" />
      </div>
      <p className="text-sm leading-none font-semibold tracking-tight text-brand-primary">
        {title}
      </p>
      <div className="grow" />
      {IconOther && (
        <div className="">
          <IconOther className="size-4.5 stroke-brand-primary" />
        </div>
      )}
    </div>
  );
}
