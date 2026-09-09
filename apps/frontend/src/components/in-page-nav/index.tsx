import * as Wouter from "wouter";

export type NavItem = {
  readonly label: string;
  readonly href: string;
  readonly side?: "left" | "right";
};

type InPageNavProps = {
  readonly items: readonly NavItem[];
  readonly variant?: "primary" | "surface";
};

export function InPageNav({ items, variant = "primary" }: InPageNavProps) {
  const isPrimary = variant === "primary";
  const left = items.filter(
    (item) => item.side === "left" || item.side === undefined,
  );
  const right = items.filter((item) => item.side === "right");

  return (
    <nav
      aria-label="In-page navigation"
      className={`w-full ${
        isPrimary
          ? "bg-brand-primary text-brand-surface"
          : "border-b border-brand-base/10 bg-brand-surface-light text-brand-text"
      }`}
    >
      <div className="mx-auto flex h-8 max-w-310 items-center justify-between px-6 lg:px-8">
        <ul className="flex items-center gap-8 overflow-x-auto text-xs font-medium tracking-wide">
          {left.map((item) => (
            <li key={item.href} className="shrink-0">
              <Wouter.Link
                href={item.href}
                className={`transition-colors ${
                  isPrimary
                    ? "text-brand-surface/75 hover:text-brand-surface"
                    : "text-brand-text-muted hover:text-brand-primary"
                }`}
              >
                {item.label}
              </Wouter.Link>
            </li>
          ))}
        </ul>

        <ul className="flex items-center gap-8 overflow-x-auto text-xs font-medium tracking-wide">
          {right.map((item) => (
            <li key={item.href} className="shrink-0">
              <Wouter.Link
                href={item.href}
                className={`transition-colors ${
                  isPrimary
                    ? "text-brand-surface/75 hover:text-brand-surface"
                    : "text-brand-text-muted hover:text-brand-primary"
                }`}
              >
                {item.label}
              </Wouter.Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
