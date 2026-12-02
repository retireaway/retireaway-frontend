import * as React from "react";
import { cn } from "./cn";

export type BreadcrumbEntry = {
  readonly label: string;
  readonly onClick?: () => void;
};

export function Breadcrumbs({
  items,
  className,
}: {
  readonly items: readonly BreadcrumbEntry[];
  readonly className?: string;
}) {
  if (items.length === 0) {
    return undefined;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "mb-5 flex flex-wrap items-center gap-2 font-roboto-mono text-[11px] text-brand-text-light",
        className,
      )}
    >
      {items.map((crumb, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={`${crumb.label}-${String(index)}`}>
            {index > 0 && (
              <span aria-hidden="true" className="text-brand-text-lighter">
                ›
              </span>
            )}
            {isLast || crumb.onClick === undefined ? (
              <span className="text-brand-text">{crumb.label}</span>
            ) : (
              <button
                type="button"
                onClick={crumb.onClick}
                className="cursor-pointer text-brand-text-light transition-colors hover:text-brand-text hover:underline"
              >
                {crumb.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
