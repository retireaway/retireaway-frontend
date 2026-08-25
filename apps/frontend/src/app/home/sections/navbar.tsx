import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { sidebarDialogHandle } from "#/components/sidebar/handle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-base/10 bg-brand-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-310 flex-wrap items-center justify-between gap-4 px-8">
        <Wouter.Link href="/">
          <div className="flex cursor-pointer items-center gap-0.5 text-brand-text no-underline">
            <Lucide.Bird className="size-6 stroke-brand-primary" />
            <span className="text-xl font-semibold tracking-tight">
              Retire<span className="text-brand-primary">Away</span>
            </span>
          </div>
        </Wouter.Link>

        <nav className="flex lg:hidden">
          <Dialog.Trigger handle={sidebarDialogHandle}>
            <Lucide.Menu className="size-6 stroke-brand-text" />
          </Dialog.Trigger>
        </nav>

        <nav className="hidden flex-wrap items-center justify-end gap-5 lg:flex">
          <a
            href="#compare"
            className="text-sm text-brand-text-muted no-underline transition-colors hover:text-brand-primary-dark"
          >
            Why us
          </a>

          <Wouter.Link
            href="/explore"
            className="text-sm text-brand-text-muted no-underline transition-colors hover:text-brand-primary-dark"
          >
            Destinations
          </Wouter.Link>

          <a
            href="#journey"
            className="text-sm text-brand-text-muted no-underline transition-colors hover:text-brand-primary-dark"
          >
            The 5 stages
          </a>

          <a
            href="#faq"
            className="text-sm text-brand-text-muted no-underline transition-colors hover:text-brand-primary-dark"
          >
            FAQ
          </a>

          <Wouter.Link href="/auth/login">
            <span className="cursor-pointer rounded-full bg-brand-primary px-5 py-2.5 text-sm font-medium text-brand-surface no-underline transition-colors hover:bg-brand-primary-dark">
              Login
            </span>
          </Wouter.Link>
        </nav>
      </div>
    </header>
  );
}
