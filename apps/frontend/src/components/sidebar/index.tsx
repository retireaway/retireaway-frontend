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
          <Dialog.Popup className="fixed flex h-full w-8/10 flex-col bg-white">
            <div className="flex flex-row items-center justify-between p-4">
              <div className="flex items-center justify-center gap-1 rounded-md bg-neutral-100 px-2 py-1 text-[10px] font-medium tracking-tight text-neutral-400">
                {/* {__APP_CODENAME__}/{__APP_VERSION__} */}
                v0.0.0
              </div>

              <Dialog.Close className="flex justify-end">
                <Lucide.X className="size-5 stroke-neutral-800 stroke-3" />
              </Dialog.Close>
            </div>

            <div className="h-3" />

            <Wouter.Link href="/user/dashboard">
              <Dialog.Close className="contents">
                <Item icon={Lucide.UserRoundCog} title={name ?? "Dashboard"} />
              </Dialog.Close>
            </Wouter.Link>

            <div className="h-3" />
            <div className="mx-6 h-px bg-neutral-200" />
            <div className="h-3" />

            <div className="">
              <Wouter.Link href="/">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.Birdhouse} title="Home" />
                </Dialog.Close>
              </Wouter.Link>

              <Wouter.Link href="/user/dashboard">
                <Dialog.Close className="contents">
                  <Item icon={Lucide.LayoutDashboard} title="Dashboard" />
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
            </div>

            <div className="h-3" />
            <div className="mx-6 h-px bg-neutral-200" />
            <div className="my-auto" />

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
        <Icon className="size-4.5 stroke-neutral-800" />
      </div>
      <p className="text-sm leading-none font-semibold tracking-tight text-neutral-800">
        {title}
      </p>
      <div className="grow" />
      {IconOther && (
        <div className="">
          <IconOther className="size-4.5 stroke-neutral-800" />
        </div>
      )}
    </div>
  );
}
