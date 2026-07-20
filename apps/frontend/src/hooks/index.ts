import { assert } from "chai";
import * as React from "react";
import * as Wouter from "wouter";
import type { CountryT } from "#/types/country";
import COUNTRIES from "#/data/countries.json" with { type: "json" };

export function useParametersCountry(): CountryT {
  const { id } = Wouter.useParams();
  assert.isDefined(id, "missing paramter :id");

  const country: CountryT = React.useMemo(() => {
    const country = COUNTRIES.find((item) => item.id === id);
    assert.isDefined(country, `country ${id} not found`);
    return country;
  }, [id]);

  return country;
}
