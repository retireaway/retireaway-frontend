import React from "react";
import type { CountryT } from "#/types/country";

export const MAX_COMPARE_COUNTRIES = 2;

type ContextT = {
  readonly hidden: boolean;
  readonly toggleHidden: () => void;
  readonly selectedCountries: readonly CountryT[];
  readonly toggleCountry: (country: CountryT) => void;
  readonly setCountryAtSlot: (slot: 0 | 1, country: CountryT) => void;
  readonly swapCountries: () => void;
  readonly clearCountries: () => void;
  readonly isCountrySelected: (id: string) => boolean;
  readonly isDrawerOpen: boolean;
  readonly setIsDrawerOpen: (isOpen: boolean) => void;
};

const Context = React.createContext<ContextT | undefined>(undefined);

export function CompareContext({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = React.useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const [selectedCountries, setSelectedCountries] = React.useState<CountryT[]>(
    [],
  );

  const toggleCountry = React.useCallback((country: CountryT) => {
    setSelectedCountries((previous) => {
      const isSelected = previous.some((item) => item.id === country.id);

      if (isSelected) {
        return previous.filter((item) => item.id !== country.id);
      }

      if (previous.length >= MAX_COMPARE_COUNTRIES) {
        return [...previous.slice(-(MAX_COMPARE_COUNTRIES - 1)), country];
      }

      return [...previous, country];
    });
  }, []);

  const setCountryAtSlot = React.useCallback(
    (slot: 0 | 1, country: CountryT) => {
      setSelectedCountries((previous) => {
        const otherSlot = slot === 0 ? 1 : 0;
        const other = previous[otherSlot];

        if (other?.id === country.id) {
          return previous;
        }

        if (slot === 0) {
          return other === undefined ? [country] : [country, other];
        }

        const first = previous[0];
        if (first === undefined) {
          return [country];
        }

        if (first.id === country.id) {
          return previous;
        }

        return [first, country];
      });
    },
    [],
  );

  const swapCountries = React.useCallback(() => {
    setSelectedCountries((previous) => {
      if (previous.length !== 2) {
        return previous;
      }

      const [first, second] = previous;
      if (first === undefined || second === undefined) {
        return previous;
      }

      return [second, first];
    });
  }, []);

  const clearCountries = React.useCallback(() => {
    setSelectedCountries([]);
  }, []);

  const isCountrySelected = React.useCallback(
    (id: string) => selectedCountries.some((item) => item.id === id),
    [selectedCountries],
  );

  const toggleHidden = React.useCallback(() => {
    setHidden((value) => !value);
  }, []);

  const value = React.useMemo(
    () => ({
      hidden,
      toggleHidden,
      selectedCountries,
      toggleCountry,
      setCountryAtSlot,
      swapCountries,
      clearCountries,
      isCountrySelected,
      isDrawerOpen,
      setIsDrawerOpen,
    }),
    [
      hidden,
      toggleHidden,
      selectedCountries,
      toggleCountry,
      setCountryAtSlot,
      swapCountries,
      clearCountries,
      isCountrySelected,
      isDrawerOpen,
      setIsDrawerOpen,
    ],
  );

  return <Context value={value}>{children}</Context>;
}

export function useCompare() {
  const context = React.use(Context);

  if (context === undefined) {
    const message = "useCompare must used within a CompareContext";
    throw new Error(message);
  }

  return context;
}
