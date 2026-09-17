import { assert } from "chai";
import type { CurrencyT } from "#/types/currency";

export function toUsd(amount: number, currency: CurrencyT): number {
  const message = `Conversion rate for ${currency.code} must be greater than zero`;
  assert.isAbove(currency.rate.conversion, 0, message);
  return amount / currency.rate.conversion;
}

export function fromUsd(amount: number, currency: CurrencyT): number {
  return amount * currency.rate.conversion;
}
