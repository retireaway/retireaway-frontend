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
      <div className="grid min-h-svh grid-cols-1 grid-rows-[auto_1fr] md:grid-cols-[28px_1fr_28px] md:grid-rows-[28px_56px_1fr_28px]">
        {/* Top gutters */}
        <div className="hidden border-r border-b border-dashed border-brand-base/30 md:col-start-1 md:row-start-1 md:block" />
        <div className="hidden border-b border-dashed border-brand-base/30 md:col-start-2 md:row-start-1 md:block" />
        <div className="hidden border-b border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-1 md:block" />

        {/* Left & right side gutters */}
        <div className="hidden border-r border-dashed border-brand-base/30 md:col-start-1 md:row-span-2 md:row-start-2 md:block" />
        <div className="hidden border-l border-dashed border-brand-base/30 md:col-start-3 md:row-span-2 md:row-start-2 md:block" />

        {children}

        {/* Bottom gutters */}
        <div className="hidden border-t border-r border-dashed border-brand-base/30 md:col-start-1 md:row-start-4 md:block" />
        <div className="hidden border-t border-dashed border-brand-base/30 md:col-start-2 md:row-start-4 md:block" />
        <div className="hidden border-t border-l border-dashed border-brand-base/30 md:col-start-3 md:row-start-4 md:block" />
      </div>
    </div>
  );
}

function FrameTopbar({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-stretch border-b border-dashed border-brand-base/30 bg-brand-surface-light md:col-start-2 md:row-start-2 md:flex-nowrap",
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
  return (
    <div
      className={cn("md:col-start-2 md:row-start-3", className)}
      {...props}
    />
  );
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
      className={cn(
        "flex w-full flex-col md:col-start-2 md:row-start-3",
        widthClass,
        className,
      )}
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
