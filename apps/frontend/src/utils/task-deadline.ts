import * as Result from "effect/Result";
import {
  LOCALE_DEFAULT,
  TASK_DEADLINE_DUE_SOON_DAYS,
  TASK_DEADLINE_YEAR_MAX,
  TASK_DEADLINE_YEAR_MIN,
} from "#/config/constants";
import { ValidationError } from "#/types/errors";
import type { Task, TaskPriority, TaskStatus } from "#/types/workspace";

const ISO_CALENDAR_DATE_PATTERN =
  /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/v;
const MS_PER_DAY = 86_400_000;
const CALENDAR_WEEK_DAYS = 7;

export type CalendarDate = {
  readonly year: number;
  readonly month: number;
  readonly day: number;
};

export type CalendarGridCell = {
  readonly isoDate: string;
  readonly day: number;
  readonly isCurrentMonth: boolean;
};

export type TaskDeadlineUrgency = "Overdue" | "DueSoon" | "Upcoming";

export type TaskDeadlineInfo = {
  readonly isoDate: string;
  readonly formattedDate: string;
  readonly urgency: TaskDeadlineUrgency;
  readonly relativeLabel: string;
};

function padTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatIsoCalendarDate(date: CalendarDate): string {
  return `${String(date.year)}-${padTwoDigits(date.month)}-${padTwoDigits(date.day)}`;
}

export function getTodayCalendarDate(referenceDate = new Date()): CalendarDate {
  return {
    year: referenceDate.getFullYear(),
    month: referenceDate.getMonth() + 1,
    day: referenceDate.getDate(),
  };
}

export function parseIsoCalendarDateResult(
  rawValue: string,
): Result.Result<CalendarDate, ValidationError> {
  const match = ISO_CALENDAR_DATE_PATTERN.exec(rawValue.trim());
  if (match === null) {
    return Result.fail(
      new ValidationError({
        field: "deadline",
        message: "Deadline must use YYYY-MM-DD format.",
      }),
    );
  }

  const year = Number(match.groups?.["year"]);
  if (year < TASK_DEADLINE_YEAR_MIN || year > TASK_DEADLINE_YEAR_MAX) {
    return Result.fail(
      new ValidationError({
        field: "deadline",
        message: `Deadline year must be between ${String(TASK_DEADLINE_YEAR_MIN)} and ${String(TASK_DEADLINE_YEAR_MAX)}.`,
      }),
    );
  }

  const month = Number(match.groups?.["month"]);
  const day = Number(match.groups?.["day"]);

  const probe = new Date(year, month - 1, day);
  if (
    probe.getFullYear() !== year ||
    probe.getMonth() !== month - 1 ||
    probe.getDate() !== day
  ) {
    return Result.fail(
      new ValidationError({
        field: "deadline",
        message: "Deadline must be a valid calendar date.",
      }),
    );
  }

  return Result.succeed({ year, month, day });
}

export function shiftCalendarMonth(
  year: number,
  month: number,
  deltaMonths: number,
): { readonly year: number; readonly month: number } {
  const shifted = new Date(year, month - 1 + deltaMonths, 1);
  return {
    year: shifted.getFullYear(),
    month: shifted.getMonth() + 1,
  };
}

export function buildCalendarMonthGrid(
  year: number,
  month: number,
): readonly CalendarGridCell[] {
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const totalSlots =
    Math.ceil((firstWeekday + daysInMonth) / CALENDAR_WEEK_DAYS) *
    CALENDAR_WEEK_DAYS;
  const cells: CalendarGridCell[] = [];

  for (let slot = 0; slot < totalSlots; slot += 1) {
    const dayOffset = slot - firstWeekday + 1;
    const cellDate = new Date(year, month - 1, dayOffset);
    const cellCalendar: CalendarDate = {
      year: cellDate.getFullYear(),
      month: cellDate.getMonth() + 1,
      day: cellDate.getDate(),
    };
    cells.push({
      isoDate: formatIsoCalendarDate(cellCalendar),
      day: cellCalendar.day,
      isCurrentMonth:
        cellCalendar.year === year && cellCalendar.month === month,
    });
  }

  return cells;
}

export function formatCalendarMonthYear(year: number, month: number): string {
  return new Intl.DateTimeFormat(LOCALE_DEFAULT, {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
}

export function formatCalendarDateShort(isoDate: string): string {
  return Result.match(parseIsoCalendarDateResult(isoDate), {
    onFailure: () => isoDate,
    onSuccess: ({ year, month, day }) =>
      new Intl.DateTimeFormat(LOCALE_DEFAULT, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(year, month - 1, day)),
  });
}

function diffCalendarDays(fromDate: CalendarDate, toDate: CalendarDate): number {
  const fromUtc = Date.UTC(fromDate.year, fromDate.month - 1, fromDate.day);
  const toUtc = Date.UTC(toDate.year, toDate.month - 1, toDate.day);
  return Math.round((toUtc - fromUtc) / MS_PER_DAY);
}

function formatDeadlineRelativeLabel(daysDelta: number): string {
  if (daysDelta < 0) {
    return `Overdue ${String(Math.abs(daysDelta))}d`;
  }

  if (daysDelta === 0) {
    return "Due today";
  }

  if (daysDelta === 1) {
    return "Due tomorrow";
  }

  if (daysDelta <= TASK_DEADLINE_DUE_SOON_DAYS) {
    return `Due in ${String(daysDelta)}d`;
  }

  return "";
}

export function getTaskDeadlineInfo(
  deadline: string | undefined,
  status: TaskStatus,
  referenceDate = new Date(),
): TaskDeadlineInfo | undefined {
  if (deadline === undefined) {
    return undefined;
  }

  return Result.match(parseIsoCalendarDateResult(deadline), {
    onFailure: () => undefined,
    onSuccess(parsed) {
      const formattedDate = formatCalendarDateShort(deadline);
      if (status === "Done") {
        return {
          isoDate: deadline,
          formattedDate,
          urgency: "Upcoming",
          relativeLabel: formattedDate,
        };
      }

      const daysDelta = diffCalendarDays(
        getTodayCalendarDate(referenceDate),
        parsed,
      );
      const urgency: TaskDeadlineUrgency =
        daysDelta < 0
          ? "Overdue"
          : daysDelta <= TASK_DEADLINE_DUE_SOON_DAYS
            ? "DueSoon"
            : "Upcoming";
      const relative = formatDeadlineRelativeLabel(daysDelta);

      return {
        isoDate: deadline,
        formattedDate,
        urgency,
        relativeLabel: relative.length > 0 ? relative : formattedDate,
      };
    },
  });
}

function getStatusRank(status: TaskStatus): number {
  if (status === "Active") {
    return 2;
  }

  if (status === "Todo") {
    return 1;
  }

  return 0;
}

function getPriorityRank(priority: TaskPriority): number {
  if (priority === "High") {
    return 3;
  }

  if (priority === "Moderate") {
    return 2;
  }

  return 1;
}

function compareDeadlineStrings(
  first: string | undefined,
  second: string | undefined,
): number {
  if (first !== undefined && second !== undefined) {
    return first.localeCompare(second);
  }

  if (first !== undefined) {
    return -1;
  }

  if (second !== undefined) {
    return 1;
  }

  return 0;
}

export function compareTasksByUrgency(first: Task, second: Task): number {
  const isFirstDone = first.status === "Done";
  const isSecondDone = second.status === "Done";
  if (isFirstDone !== isSecondDone) {
    return isFirstDone ? 1 : -1;
  }

  if (!isFirstDone) {
    const deadlineDelta = compareDeadlineStrings(
      first.deadline,
      second.deadline,
    );
    if (deadlineDelta !== 0) {
      return deadlineDelta;
    }

    const statusDelta =
      getStatusRank(second.status) - getStatusRank(first.status);
    if (statusDelta !== 0) {
      return statusDelta;
    }

    const priorityDelta =
      getPriorityRank(second.priority) - getPriorityRank(first.priority);
    if (priorityDelta !== 0) {
      return priorityDelta;
    }
  }

  const createdDelta = second.createdAt.localeCompare(first.createdAt);
  return createdDelta === 0
    ? first.name.localeCompare(second.name)
    : createdDelta;
}
