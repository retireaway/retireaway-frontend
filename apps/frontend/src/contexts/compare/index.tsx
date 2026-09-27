import React from "react";
import type { CountryT } from "#/types/country";

type ContextT = {
  hidden: boolean;
  toggleHidden: () => void;
  selectedCountries: readonly CountryT[];
  toggleCountry: (country: CountryT) => void;
  clearCountries: () => void;
  isCountrySelected: (id: string) => boolean;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (isOpen: boolean) => void;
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
      const isSelected = previous.some((d) => d.id === country.id);

      if (isSelected) {
        return previous.filter((d) => d.id !== country.id);
      }

      if (previous.length === 3) {
        const [_, ...rest] = previous;
        return [...rest, country];
      }

      return [...previous, country];
    });
  }, []);

  const clearCountries = React.useCallback(() => {
    setSelectedCountries([]);
  }, []);

  const isCountrySelected = React.useCallback(
    (id: string) => selectedCountries.some((d) => d.id === id),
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
