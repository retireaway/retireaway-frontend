import { Popover } from "@base-ui/react/popover";
import * as Lucide from "lucide-react";
import { cn } from "./cn";

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

export type DatePickerDayCell = {
  readonly isoDate: string;
  readonly day: number;
  readonly isCurrentMonth: boolean;
};

export type DatePickerProps = {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly selectedIsoDate: string | undefined;
  readonly todayIsoDate: string;
  readonly displayValue: string;
  readonly placeholder?: string | undefined;
  readonly monthLabel: string;
  readonly cells: readonly DatePickerDayCell[];
  readonly isDisabled?: boolean | undefined;
  readonly onSelectDate: (isoDate: string) => void;
  readonly onClear: () => void;
  readonly onSelectToday: () => void;
  readonly onPreviousMonth: () => void;
  readonly onNextMonth: () => void;
};

function getDayCellClass({
  isSelected,
  isToday,
  isCurrentMonth,
}: {
  readonly isSelected: boolean;
  readonly isToday: boolean;
  readonly isCurrentMonth: boolean;
}): string {
  if (isSelected) {
    return "bg-brand-primary font-medium text-brand-surface";
  }

  if (isToday) {
    return "border border-dashed border-brand-primary font-medium text-brand-primary hover:bg-brand-surface";
  }

  if (isCurrentMonth) {
    return "text-brand-text hover:bg-brand-surface";
  }

  return "text-brand-text-lighter hover:bg-brand-surface/50";
}

function DatePickerCalendarHeader({
  monthLabel,
  onPreviousMonth,
  onNextMonth,
}: {
  readonly monthLabel: string;
  readonly onPreviousMonth: () => void;
  readonly onNextMonth: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-b border-dashed border-brand-base/25 pb-2.5">
      <button
        type="button"
        aria-label="Previous month"
        onClick={onPreviousMonth}
        className="flex size-7 cursor-pointer items-center justify-center border border-brand-base/25 text-brand-text-muted transition-colors hover:border-brand-base/50 hover:text-brand-text"
      >
        <Lucide.ChevronLeft className="size-3.5" />
      </button>

      <span className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
        {monthLabel}
      </span>

      <button
        type="button"
        aria-label="Next month"
        onClick={onNextMonth}
        className="flex size-7 cursor-pointer items-center justify-center border border-brand-base/25 text-brand-text-muted transition-colors hover:border-brand-base/50 hover:text-brand-text"
      >
        <Lucide.ChevronRight className="size-3.5" />
      </button>
    </div>
  );
}

function DatePickerCalendarGrid({
  cells,
  selectedIsoDate,
  todayIsoDate,
  onSelectDate,
}: {
  readonly cells: readonly DatePickerDayCell[];
  readonly selectedIsoDate: string | undefined;
  readonly todayIsoDate: string;
  readonly onSelectDate: (isoDate: string) => void;
}) {
  return (
    <div className="mt-2.5">
      <div className="grid grid-cols-7 gap-1 text-center font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label} className="py-1">
            {label}
          </span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          const isSelected = cell.isoDate === selectedIsoDate;
          const isToday = cell.isoDate === todayIsoDate;

          return (
            <button
              key={cell.isoDate}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onSelectDate(cell.isoDate);
              }}
              className={cn(
                "flex h-8 cursor-pointer items-center justify-center font-roboto-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-accent",
                getDayCellClass({
                  isSelected,
                  isToday,
                  isCurrentMonth: cell.isCurrentMonth,
                }),
              )}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DatePickerFooter({
  hasSelection,
  onSelectToday,
  onClear,
}: {
  readonly hasSelection: boolean;
  readonly onSelectToday: () => void;
  readonly onClear: () => void;
}) {
  return (
    <div className="mt-3 flex items-center justify-between border-t border-dashed border-brand-base/25 pt-2.5 font-roboto-mono text-[11px]">
      <button
        type="button"
        onClick={onSelectToday}
        className="cursor-pointer text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
      >
        Today
      </button>
      {hasSelection && (
        <button
          type="button"
          onClick={onClear}
          className="cursor-pointer text-brand-text-muted underline underline-offset-4 hover:text-brand-accent"
        >
          Clear
        </button>
      )}
    </div>
  );
}

function DatePickerClearButton({
  isDisabled,
  onClear,
}: {
  readonly isDisabled: boolean;
  readonly onClear: () => void;
}) {
  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-label="Clear deadline"
      onClick={onClear}
      className="flex cursor-pointer items-center justify-center border border-brand-base/30 bg-brand-surface-light px-3 text-brand-text-muted transition-colors hover:border-brand-accent/60 hover:text-brand-accent disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Lucide.X className="size-3.5" />
    </button>
  );
}

export function DatePicker({
  isOpen,
  onOpenChange,
  selectedIsoDate,
  todayIsoDate,
  displayValue,
  placeholder = "Select a deadline",
  monthLabel,
  cells,
  isDisabled = false,
  onSelectDate,
  onClear,
  onSelectToday,
  onPreviousMonth,
  onNextMonth,
}: DatePickerProps) {
  const hasSelection = selectedIsoDate !== undefined;

  return (
    <div className="flex items-stretch gap-2">
      <Popover.Root open={isOpen} onOpenChange={onOpenChange}>
        <Popover.Trigger
          disabled={isDisabled}
          className={cn(
            "flex flex-1 cursor-pointer items-center justify-between gap-2 border border-brand-base/30 bg-brand-surface-light px-3.5 py-2.5 text-left text-sm transition-colors hover:border-brand-base/50 focus-visible:border-brand-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            hasSelection
              ? "font-roboto-mono text-xs text-brand-text"
              : "text-brand-text-lighter",
          )}
        >
          <span className="inline-flex items-center gap-2">
            <Lucide.Calendar className="size-3.5 shrink-0 text-brand-text-light" />
            <span>{hasSelection ? displayValue : placeholder}</span>
          </span>
          <Lucide.ChevronDown className="size-3.5 shrink-0 text-brand-text-lighter" />
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Positioner align="start" sideOffset={6}>
            <Popover.Popup className="z-50 w-72 border border-brand-base/25 bg-brand-surface-light p-3 shadow-sm outline-none">
              <DatePickerCalendarHeader
                monthLabel={monthLabel}
                onPreviousMonth={onPreviousMonth}
                onNextMonth={onNextMonth}
              />
              <DatePickerCalendarGrid
                cells={cells}
                selectedIsoDate={selectedIsoDate}
                todayIsoDate={todayIsoDate}
                onSelectDate={onSelectDate}
              />
              <DatePickerFooter
                hasSelection={hasSelection}
                onSelectToday={onSelectToday}
                onClear={onClear}
              />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>

      {hasSelection && (
        <DatePickerClearButton isDisabled={isDisabled} onClear={onClear} />
      )}
    </div>
  );
}
