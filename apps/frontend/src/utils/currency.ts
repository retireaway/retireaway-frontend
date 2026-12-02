import { LOCALE_DEFAULT } from "#/config/constants";
import type { CurrencyT } from "#/types/currency";
import {
  assertFiniteNumber,
  assertNonEmptyString,
  assertPositiveFinite,
} from "#/utils/assert";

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

let formatterCache: Map<string, Intl.NumberFormat> | undefined;

function getFormatter(
  currencyCode: string,
  style: FormatStyle,
  locale: string,
): Intl.NumberFormat {
  assertNonEmptyString(currencyCode, "currencyCode");
  assertNonEmptyString(locale, "locale");

  formatterCache ??= new Map<string, Intl.NumberFormat>();

  const cacheKey = `${locale}:${currencyCode}:${style}`;
  const existing = formatterCache.get(cacheKey);
  if (existing !== undefined) {
    return existing;
  }

  const preset = style === "Exact" ? FORMAT_EXACT : FORMAT_COMPACT;
  const created = new Intl.NumberFormat(locale, {
    ...preset,
    currency: currencyCode,
  });
  formatterCache.set(cacheKey, created);
  return created;
}

export function toUsd(amountInCurrency: number, currency: CurrencyT): number {
  assertFiniteNumber(amountInCurrency, "amountInCurrency");
  assertPositiveFinite(
    currency.rate.conversion,
    `conversion rate for ${currency.code}`,
  );
  const amountUsd = amountInCurrency / currency.rate.conversion;
  assertFiniteNumber(amountUsd, "converted USD amount");
  return amountUsd;
}

export function fromUsd(amountUsd: number, currency: CurrencyT): number {
  assertFiniteNumber(amountUsd, "amountUsd");
  assertPositiveFinite(
    currency.rate.conversion,
    `conversion rate for ${currency.code}`,
  );
  const convertedAmount = amountUsd * currency.rate.conversion;
  assertFiniteNumber(convertedAmount, "converted currency amount");
  return convertedAmount;
}

export function formatCurrency(
  amount: number,
  currency: CurrencyT,
  style: FormatStyle,
  locale: string = LOCALE_DEFAULT,
): string {
  assertFiniteNumber(amount, "formatCurrency amount");
  const formatter = getFormatter(currency.code, style, locale);
  return formatter.format(amount);
}

export function formatFromUsd(
  amountUsd: number,
  currency: CurrencyT,
  style: FormatStyle = "Exact",
  locale: string = LOCALE_DEFAULT,
): string {
  const convertedAmount = fromUsd(amountUsd, currency);
  return formatCurrency(convertedAmount, currency, style, locale);
}
