import { cn } from "./cn";
import { assertFiniteNumber } from "#/utils/assert";

export type ProgressBarProps = {
  readonly percent: number;
  readonly tone?: "primary" | "accent";
  readonly size?: "sm" | "md";
  readonly className?: string;
};

export function ProgressBar({
  percent,
  tone = "primary",
  size = "sm",
  className,
}: ProgressBarProps) {
  assertFiniteNumber(percent, "ProgressBar percent");
  const clampedPercent = Math.min(100, Math.max(0, Math.round(percent)));

  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-brand-base/15",
        size === "sm" ? "h-1" : "h-1.5",
        className,
      )}
    >
      <div
        className={cn(
          "h-full transition-all",
          tone === "primary" ? "bg-brand-primary" : "bg-brand-accent",
        )}
        style={{ width: `${String(clampedPercent)}%` }}
      />
    </div>
  );
}
