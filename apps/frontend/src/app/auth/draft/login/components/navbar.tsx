import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function AuthNavbar() {
  return (
    <header className="border-b border-brand-base/10 bg-brand-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-310 items-center justify-between px-6 lg:px-8">
        <Wouter.Link href="/home">
          <div className="flex cursor-pointer items-center gap-0.5 text-brand-text no-underline">
            <Lucide.Bird className="size-6 stroke-brand-primary" />
            <span className="text-xl font-semibold tracking-tight">
              Retire<span className="text-brand-primary">Away</span>
            </span>
          </div>
        </Wouter.Link>

        <div className="flex items-center gap-4">
          <Wouter.Link
            href="/explore"
            className="flex items-center gap-1 text-sm font-medium text-brand-text-muted no-underline transition-colors hover:text-brand-primary"
          >
            <span>Explore destinations</span>
            <Lucide.ArrowUpRight className="size-4" />
          </Wouter.Link>
        </div>
      </div>
    </header>
  );
}
