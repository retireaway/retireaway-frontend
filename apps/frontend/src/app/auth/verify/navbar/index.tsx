import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Navbar() {
  return (
    <nav className="py-4">
      <Wouter.Link href="/">
        <div className="flex cursor-pointer items-center gap-0.5 text-brand-text no-underline">
          <Lucide.Bird className="size-5 stroke-brand-primary" />
          <span className="text-lg font-semibold tracking-tight">
            Retire<span className="text-brand-primary">Away</span>
          </span>
        </div>
      </Wouter.Link>
    </nav>
  );
}
