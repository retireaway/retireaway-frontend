import * as React from "react";
import { cn } from "./cn";

// Architectural outer engineering-frame shell shared across App, Auth, and Marketing.
// Stateless layout primitives keep gutter geometry in one place.

function FrameShell({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-h-svh bg-brand-surface-light text-brand-text antialiased",
        className,
      )}
    >
      <div className="grid min-h-svh grid-cols-1 md:grid-cols-[28px_1fr_28px] md:grid-rows-[28px_1fr_28px]">
        {/* Top gutters */}
        <div className="hidden border-r border-b border-dashed border-brand-base/30 md:col-start-1 md:row-start-1 md:block" />
        <div className="hidden border-b border-dashed border-brand-base/30 md:col-start-2 md:row-start-1 md:block" />
        <div className="hidden border-b border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-1 md:block" />

        {/* Left & right side gutters */}
        <div className="hidden border-r border-dashed border-brand-base/30 md:col-start-1 md:row-start-2 md:block" />
        <div className="hidden border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-2 md:block" />

        {/* Center content column: holds sticky Topbar + flexible Body/Main */}
        <div className="flex min-h-svh min-w-0 flex-col md:col-start-2 md:row-start-2 md:min-h-0">
          {children}
        </div>

        {/* Bottom gutters */}
        <div className="hidden border-t border-r border-dashed border-brand-base/30 md:col-start-1 md:row-start-3 md:block" />
        <div className="hidden border-t border-dashed border-brand-base/30 md:col-start-2 md:row-start-3 md:block" />
        <div className="hidden border-t border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-3 md:block" />
      </div>
    </div>
  );
}

function FrameTopbar({
  isSticky = true,
  className,
  ...props
}: React.ComponentProps<"header"> & {
  readonly isSticky?: boolean;
}) {
  return (
    <header
      className={cn(
        "flex min-h-(--frame-topbar-height) shrink-0 flex-wrap items-stretch border-b border-dashed border-brand-base/30 bg-brand-surface-light md:flex-nowrap",
        isSticky && "sticky top-0 z-40",
        className,
      )}
      {...props}
    />
  );
}

function FrameBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex-1", className)} {...props} />;
}

function FrameMain({
  width = "standard",
  className,
  ...props
}: React.ComponentProps<"main"> & {
  readonly width?: "standard" | "wide" | "full";
}) {
  const widthClass =
    width === "full"
      ? "max-w-none"
      : width === "wide"
        ? "mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 md:pt-14"
        : "mx-auto max-w-4xl px-5 pt-10 pb-16 sm:px-8 md:pt-14";

  return (
    <main
      className={cn("flex w-full flex-1 flex-col", widthClass, className)}
      {...props}
    />
  );
}

export const Frame = {
  Shell: FrameShell,
  Topbar: FrameTopbar,
  Body: FrameBody,
  Main: FrameMain,
} as const;
