import { assert } from "chai";
import type { CurrencyT } from "#/types/currency";

export const DEFAULT_LOCALE = "en-US";

export type FormatStyle = "Exact" | "Compact";

const FORMAT_EXACT = {
  style: "currency",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
} as const;

const FORMAT_COMPACT = {
  style: "currency",
  notation: "compact",
  compactDisplay: "short",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

const cache = new Map<string, Intl.NumberFormat>();

function getFormatter(
  code: string,
  style: FormatStyle,
  locale: string = DEFAULT_LOCALE,
): Intl.NumberFormat {
  const key = `${locale}:${code}:${style}`;
  const formatter = cache.get(key);

  if (formatter === undefined) {
    const preset = style === "Exact" ? FORMAT_EXACT : FORMAT_COMPACT;
    const options = { ...preset, currency: code };
    const value = new Intl.NumberFormat(locale, options);
    cache.set(key, value);
    return value;
  }

  return formatter;
}

export function toUsd(amount: number, currency: CurrencyT): number {
  const message = `Conversion rate for ${currency.code} must be greater than zero`;
  assert.isAbove(currency.rate.conversion, 0, message);
  return amount / currency.rate.conversion;
}

export function fromUsd(amount: number, currency: CurrencyT): number {
  return amount * currency.rate.conversion;
}

export function formatCurrency(
  amount: number,
  currency: CurrencyT,
  style: FormatStyle,
  locale: string = DEFAULT_LOCALE,
): string {
  const formatter = getFormatter(currency.code, style, locale);
  return formatter.format(amount);
}

export function formatFromUsd(
  amountInUsd: number,
  currency: CurrencyT,
  style: FormatStyle = "Exact",
  locale: string = DEFAULT_LOCALE,
): string {
  const converted = fromUsd(amountInUsd, currency);
  return formatCurrency(converted, currency, style, locale);
}
