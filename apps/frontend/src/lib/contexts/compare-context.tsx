import * as React from "react";
import { COMPARE_COUNTRY_COUNT_MAX } from "#/config/constants";
import type { CountryT } from "#/types/country";
import { assert, assertDefined } from "#/utils/assert";

export type CompareContextValue = {
  readonly selectedCountries: readonly CountryT[];
  readonly toggleCountry: (country: CountryT) => void;
  readonly setCountryAtSlot: (slot: 0 | 1, country: CountryT) => void;
  readonly swapCountries: () => void;
  readonly clearCountries: () => void;
  readonly isCountrySelected: (countryId: string) => boolean;
};

const CompareReactContext = React.createContext<
  CompareContextValue | undefined
>(undefined);

function computeNextSlotSelection(
  previous: readonly CountryT[],
  slot: 0 | 1,
  country: CountryT,
): readonly CountryT[] {
  const otherSlot = slot === 0 ? 1 : 0;
  const otherCountry = previous[otherSlot];

  if (otherCountry?.id === country.id) {
    return previous;
  }

  if (slot === 0) {
    return otherCountry === undefined ? [country] : [country, otherCountry];
  }

  const firstCountry = previous[0];
  if (firstCountry === undefined) {
    return [country];
  }

  return firstCountry.id === country.id ? previous : [firstCountry, country];
}

export function CompareProvider({ children }: React.PropsWithChildren) {
  const [selectedCountries, setSelectedCountries] = React.useState<
    readonly CountryT[]
  >([]);

  function toggleCountry(country: CountryT): void {
    setSelectedCountries((previous) => {
      const isAlreadySelected = previous.some((item) => item.id === country.id);
      const nextList = isAlreadySelected
        ? previous.filter((item) => item.id !== country.id)
        : previous.length >= COMPARE_COUNTRY_COUNT_MAX
          ? [...previous.slice(-(COMPARE_COUNTRY_COUNT_MAX - 1)), country]
          : [...previous, country];

      assert(
        nextList.length <= COMPARE_COUNTRY_COUNT_MAX,
        "compare selection must not exceed COMPARE_COUNTRY_COUNT_MAX",
      );
      return nextList;
    });
  }

  function setCountryAtSlot(slot: 0 | 1, country: CountryT): void {
    setSelectedCountries((previous) =>
      computeNextSlotSelection(previous, slot, country),
    );
  }

  function swapCountries(): void {
    setSelectedCountries((previous) => {
      const [first, second] = previous;
      if (first === undefined || second === undefined) {
        return previous;
      }

      return [second, first];
    });
  }

  function clearCountries(): void {
    setSelectedCountries([]);
  }

  function isCountrySelected(countryId: string): boolean {
    return selectedCountries.some((item) => item.id === countryId);
  }

  return (
    <CompareReactContext
      value={{
        selectedCountries,
        toggleCountry,
        setCountryAtSlot,
        swapCountries,
        clearCountries,
        isCountrySelected,
      }}
    >
      {children}
    </CompareReactContext>
  );
}

export function useCompare(): CompareContextValue {
  const context = React.use(CompareReactContext);
  assertDefined(context, "useCompare must be used within CompareProvider");
  return context;
}
