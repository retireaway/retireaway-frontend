import { assert } from "chai";
import * as React from "react";
import * as Wouter from "wouter";
import type { CountryT } from "#/types/country";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { SpecialistT } from "#/types/specialist";
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };

export function useParametersCountry(): CountryT {
  const { slug } = Wouter.useParams();
  assert.isDefined(slug, "missing paramter :slug");

  const country: CountryT = React.useMemo(() => {
    const country = COUNTRIES.find((item) => item.slug === slug);
    assert.isDefined(country, `country ${slug} not found`);
    return country;
  }, [slug]);

  return country;
}

export function useParametersSpecialist(): SpecialistT {
  const { slug } = Wouter.useParams();
  assert.isDefined(slug, "missing paramter :slug");

  const specialist: SpecialistT = React.useMemo(() => {
    const specialist = SPECIALISTS.find((item) => item.slug === slug);
    assert.isDefined(specialist, `specialist ${slug} not found`);
    return specialist;
  }, [slug]);

  return specialist;
}
