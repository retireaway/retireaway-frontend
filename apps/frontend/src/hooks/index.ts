import { assert } from "chai";
import * as React from "react";
import * as Wouter from "wouter";
import type { CountryT } from "#/types/country";
import type { SpecialistT } from "#/types/specialist";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import { useSession } from "#/contexts/session";
import {
  create as savedCreate,
  remove as savedRemove,
} from "#/lib/api/profile/saved";

export function useParametersCountry(): CountryT {
  const { country: slug } = Wouter.useParams();
  assert.isDefined(slug, "missing paramter :country");

  const country: CountryT = React.useMemo(() => {
    const country = COUNTRIES.find((item) => item.slug === slug);
    assert.isDefined(country, `country ${slug} not found`);
    return country;
  }, [slug]);

  return country;
}

export function useParametersSpecialist(): SpecialistT {
  const parameters = Wouter.useParams();
  const slug = parameters["specialist"] ?? parameters["slug"];
  assert.isDefined(slug, "missing parameter :specialist");

  const specialist: SpecialistT = React.useMemo(() => {
    const specialist = SPECIALISTS.find((item) => item.slug === slug);
    assert.isDefined(specialist, `specialist ${slug} not found`);
    return specialist;
  }, [slug]);

  return specialist;
}

type T = "Country" | "Specialist" | "Resource";
export function useToggleSave(id: string, type: T) {
  const session = useSession();
  const [loading, setLoading] = React.useState<boolean>(false);

  const isSaved = React.useMemo(() => {
    if (session.tag !== "Authenticated") {
      return undefined;
    }

    if (session.profile === undefined) {
      return undefined;
    }

    return Object.hasOwn(session.profile.saved, id);
  }, [id, session]);

  function toggle() {
    if (
      session.tag !== "Authenticated" ||
      session.profile === undefined ||
      isSaved === undefined
    ) {
      return undefined;
    }

    setLoading(true);

    setTimeout(() => {
      (isSaved
        ? savedRemove(session.uid, id)
        : savedCreate(session.uid, id, type))
        .catch(() => {
          const operation = isSaved ? "Remove" : "Save";
          console.error(`operation:${operation},type:${type},target:${id}`);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 1000);
  }

  return [isSaved, loading, toggle] as const;
}

export function useCountryFilters() {
  const [parameters, setParameters] = Wouter.useSearchParams();

  const affordability = parameters.get("affordability") ?? undefined;
  const climate = parameters.get("climate") ?? undefined;
  const english = parameters.get("english") ?? undefined;
  const healthcare = parameters.get("healthcare") ?? undefined;
  const infrastructure = parameters.get("infrastructure") ?? undefined;
  const region = parameters.get("region") ?? undefined;
  const safety = parameters.get("safety") ?? undefined;
  const tags = parameters.getAll("tag") ?? undefined;
  const tax = parameters.get("tax") ?? undefined;
  const visa = parameters.get("visa") ?? undefined;
  const single = parameters.get("single") ?? undefined;
  const couple = parameters.get("couple") ?? undefined;
  const budgetType = parameters.get("budget-type") ?? undefined;
  const budgetAmount = parameters.get("budget-amount") ?? undefined;

  function reset() {
    parameters.delete("affordability");
    parameters.delete("infrastructure");
    parameters.delete("climate");
    parameters.delete("couple");
    parameters.delete("healthcare");
    parameters.delete("region");
    parameters.delete("safety");
    parameters.delete("single");
    parameters.delete("tag");
    parameters.delete("tax");
    parameters.delete("visa");
    parameters.delete("english");
    parameters.delete("budget-type");
    parameters.delete("budget-amount");
    setParameters(parameters);
  }

  return [
    {
      affordability,
      climate,
      english,
      healthcare,
      infrastructure,
      region,
      safety,
      tags,
      tax,
      visa,
      single,
      couple,
      budget: { type: budgetType, amount: budgetAmount },
    } as const,
    reset,
  ] as const;
}

type UserResponseT = {
  expenditure: number;
  currentAge: number;
  retirementAge: number;
  retirementDuration: number;
  sourceCountry: CountryT;
  targetCountry: CountryT;
  headCount: "single" | "couple";
  currentSavings: number;
};

export function useParametersCalculatorResponses(): UserResponseT {
  const [parameters] = Wouter.useSearchParams();

  const q = parameters.get("q");

  assert.isNotNull(q, "calculator response search parameter (q) is null");

  const base64 = decodeURIComponent(q);
  const json = atob(base64);
  const data = JSON.parse(json) as Record<string, string>;

  return {
    expenditure: Number(data["expenditure"]),
    currentAge: Number(data["currentAge"]),
    retirementAge: Number(data["retirementAge"]),
    retirementDuration: Number(data["retirementDuration"]),
    sourceCountry: COUNTRIES.find((i) => i.id === data["sourceCountry"])!,
    targetCountry: COUNTRIES.find((i) => i.id === data["targetCountry"])!,
    headCount: data["headCount"] as "single" | "couple",
    currentSavings: Number(data["currentSavings"] ?? 0),
  };
}
