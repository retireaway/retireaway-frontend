import { Eyebrow } from "./typography";
import { assertNonNegativeFinite } from "#/utils/assert";

export type ComparisonBarProps = {
  readonly title: string;
  readonly firstLabel: string;
  readonly secondLabel: string;
  readonly firstAmount: number;
  readonly secondAmount: number;
  readonly firstDisplay: string;
  readonly secondDisplay: string;
};

export function ComparisonBar({
  title,
  firstLabel,
  secondLabel,
  firstAmount,
  secondAmount,
  firstDisplay,
  secondDisplay,
}: ComparisonBarProps) {
  assertNonNegativeFinite(firstAmount, "ComparisonBar firstAmount");
  assertNonNegativeFinite(secondAmount, "ComparisonBar secondAmount");

  const maxAmount = Math.max(firstAmount, secondAmount, 1);
  const firstPercent = Math.max(10, Math.round((firstAmount / maxAmount) * 100));
  const secondPercent = Math.max(
    10,
    Math.round((secondAmount / maxAmount) * 100),
  );

  return (
    <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 p-4">
      <Eyebrow>{title}</Eyebrow>

      <div className="mt-4 flex flex-col gap-3.5">
        <BarItem
          label={firstLabel}
          display={firstDisplay}
          percent={firstPercent}
          barClass="bg-brand-primary"
        />
        <BarItem
          label={secondLabel}
          display={secondDisplay}
          percent={secondPercent}
          barClass="bg-brand-accent"
        />
      </div>
    </div>
  );
}

function BarItem({
  label,
  display,
  percent,
  barClass,
}: {
  readonly label: string;
  readonly display: string;
  readonly percent: number;
  readonly barClass: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="truncate font-medium text-brand-text">{label}</span>
        <span className="shrink-0 font-roboto-mono font-medium text-brand-text">
          {display}
        </span>
      </div>
      <div className="mt-1.5 h-2 w-full bg-brand-base/10">
        <div
          className={`h-full ${barClass}`}
          style={{ width: `${String(percent)}%` }}
        />
      </div>
    </div>
  );
}
