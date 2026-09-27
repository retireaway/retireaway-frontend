import * as React from "react";
import { assert } from "chai";
import CURRENCIES from "#/data/currencies.json";
import type { CurrencyT } from "#/types/currency";

const STORAGE_KEY = "retireaway:currency:code";
const DEFAULT_CURRENCY_CODE = "USD";

export type CurrencyContextValue = {
  readonly currency: CurrencyT;
  readonly currencies: readonly CurrencyT[];
  readonly setCurrency: (currency: CurrencyT) => void;
};

const Context = React.createContext<CurrencyContextValue | undefined>(
  undefined,
);

export function CurrencyContext({ children }: React.PropsWithChildren) {
  const [currencies] = React.useState<readonly CurrencyT[]>(() => CURRENCIES);

  const [currency, setCurrency] = React.useState<CurrencyT>(() => {
    const stored = globalThis.localStorage.getItem(STORAGE_KEY);

    if (stored !== null) {
      const target = currencies.find((c) => c.code === stored);
      const message = `Stored currency ${stored} not found in currencies.json`;
      assert.isDefined(target, message);
      return target;
    }

    const initial = currencies.find((c) => c.code === DEFAULT_CURRENCY_CODE);
    const message = `Default currency ${DEFAULT_CURRENCY_CODE} not found in currencies.json`;
    assert.isDefined(initial, message);
    return initial;
  });

  const selectCurrency = (next: CurrencyT) => {
    globalThis.localStorage.setItem(STORAGE_KEY, next.code);
    setCurrency(next);
  };

  return (
    <Context
      value={{
        currency,
        currencies,
        setCurrency: selectCurrency,
      }}
    >
      {children}
    </Context>
  );
}

export function useCurrency(): readonly [
  CurrencyT,
  (currency: CurrencyT) => void,
] {
  const context = React.use(Context);

  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyContext");
  }

  return [context.currency, context.setCurrency] as const;
}

export function useCurrencies(): readonly CurrencyT[] {
  const context = React.use(Context);

  if (context === undefined) {
    throw new Error("useCurrencies must be used within a CurrencyContext");
  }

  return context.currencies;
}
