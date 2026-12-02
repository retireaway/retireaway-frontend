import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as React from "react";
import { CURRENCY_CODE_DEFAULT } from "#/config/constants";
import { findCurrencyByCode, getAllCurrencies } from "#/data/catalog";
import { readLocalStorage, writeLocalStorage } from "#/lib/browser";
import type { CurrencyT } from "#/types/currency";
import { assertDefined } from "#/utils/assert";

const CURRENCY_STORAGE_KEY = "retireaway:currency:code";

export type CurrencyContextValue = {
  readonly currency: CurrencyT;
  readonly currencies: readonly CurrencyT[];
  readonly setCurrency: (currency: CurrencyT) => void;
};

const CurrencyReactContext = React.createContext<
  CurrencyContextValue | undefined
>(undefined);

function resolveInitialCurrency(): CurrencyT {
  const fallback = Option.getOrUndefined(
    findCurrencyByCode(CURRENCY_CODE_DEFAULT),
  );
  assertDefined(fallback, `default currency ${CURRENCY_CODE_DEFAULT} missing`);

  return readLocalStorage(CURRENCY_STORAGE_KEY).pipe(
    Result.map((storedCodeOption) =>
      Option.flatMap(storedCodeOption, findCurrencyByCode),
    ),
    Result.match({
      onFailure: () => fallback,
      onSuccess: (matchedOption) =>
        Option.getOrElse(matchedOption, () => fallback),
    }),
  );
}

export function CurrencyProvider({ children }: React.PropsWithChildren) {
  const [currencies] = React.useState<readonly CurrencyT[]>(getAllCurrencies);
  const [currency, setCurrency] = React.useState<CurrencyT>(
    resolveInitialCurrency,
  );

  function selectCurrency(nextCurrency: CurrencyT): void {
    writeLocalStorage(CURRENCY_STORAGE_KEY, nextCurrency.code);
    setCurrency(nextCurrency);
  }

  return (
    <CurrencyReactContext
      value={{
        currency,
        currencies,
        setCurrency: selectCurrency,
      }}
    >
      {children}
    </CurrencyReactContext>
  );
}

export function useCurrency(): readonly [
  CurrencyT,
  (currency: CurrencyT) => void,
] {
  const context = React.use(CurrencyReactContext);
  assertDefined(context, "useCurrency must be used within CurrencyProvider");
  return [context.currency, context.setCurrency] as const;
}

export function useCurrencies(): readonly CurrencyT[] {
  const context = React.use(CurrencyReactContext);
  assertDefined(context, "useCurrencies must be used within CurrencyProvider");
  return context.currencies;
}
