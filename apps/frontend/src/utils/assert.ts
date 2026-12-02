import * as Predicate from "effect/Predicate";

// Assertions detect programmer errors at boundaries and invariants.
// Failing fast turns silent state corruption into immediate, diagnosable defects.

export function assert(
  isConditionMet: boolean,
  message: string,
): asserts isConditionMet {
  if (!isConditionMet) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

export function assertDefined<T>(
  value: T | null | undefined,
  message: string,
): asserts value is T {
  if (Predicate.isNullish(value)) {
    throw new Error(`Assertion failed (nullish): ${message}`);
  }
}

export function assertNonEmptyString(
  value: string,
  message: string,
): void {
  assert(Predicate.isString(value), `${message} (expected string)`);
  assert(value.trim().length > 0, `${message} (expected non-empty string)`);
}

export function assertFiniteNumber(
  value: number,
  message: string,
): void {
  assert(Predicate.isNumber(value), `${message} (expected number)`);
  assert(Number.isFinite(value), `${message} (expected finite number)`);
}

export function assertNonNegativeFinite(
  value: number,
  message: string,
): void {
  assertFiniteNumber(value, message);
  assert(value >= 0, `${message} (expected >= 0)`);
}

export function assertPositiveFinite(
  value: number,
  message: string,
): void {
  assertFiniteNumber(value, message);
  assert(value > 0, `${message} (expected > 0)`);
}

export function assertIndexInBounds(
  index: number,
  count: number,
  message: string,
): void {
  assert(Number.isSafeInteger(index), `${message} (index must be safe integer)`);
  assert(Number.isSafeInteger(count), `${message} (count must be safe integer)`);
  assert(index >= 0, `${message} (index must be >= 0)`);
  assert(index < count, `${message} (index must be < count)`);
}
