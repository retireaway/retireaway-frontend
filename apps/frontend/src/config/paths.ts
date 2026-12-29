import { assertNonEmptyString } from "#/utils/assert";

// Single source of truth for application route patterns and href builders.
// Centralizing routes prevents hardcoded URL drift across features.

function buildQuerySuffix(
  entries: ReadonlyArray<readonly [string, string | undefined]>,
): string {
  const parameters = new URLSearchParams();
  for (const [key, value] of entries) {
    if (value !== undefined && value.length > 0) {
      parameters.set(key, value);
    }
  }

  const encoded = parameters.toString();
  return encoded.length > 0 ? `?${encoded}` : "";
}

export const paths = {
  home: {
    path: "/",
    getHref() {
      return "/";
    },
  },
  auth: {
    login: {
      path: "/auth/login",
      getHref(resume?: string) {
        return `/auth/login${buildQuerySuffix([["resume", resume]])}`;
      },
    },
    verify: {
      path: "/auth/verify",
      getHref(resume?: string) {
        return `/auth/verify${buildQuerySuffix([["resume", resume]])}`;
      },
    },
    onboard: {
      path: "/user/onboard",
      getHref(resume?: string) {
        return `/user/onboard${buildQuerySuffix([["resume", resume]])}`;
      },
    },
  },
  workspace: {
    path: "/workspace",
    getHref() {
      return "/workspace";
    },
  },
  plans: {
    path: "/workspace/plans",
    getHref(options?: {
      readonly createSlug?: string | undefined;
      readonly openCreateEmpty?: boolean | undefined;
      readonly planId?: string | undefined;
      readonly taskId?: string | undefined;
    }) {
      if (options?.openCreateEmpty === true) {
        return "/workspace/plans?create=";
      }

      return `/workspace/plans${buildQuerySuffix([
        ["create", options?.createSlug],
        ["plan", options?.planId],
        ["task", options?.taskId],
      ])}`;
    },
  },
  explore: {
    hub: {
      path: "/explore",
      getHref() {
        return "/explore";
      },
    },
    destinations: {
      path: "/explore/destinations",
      getHref(search?: string) {
        return `/explore/destinations${buildQuerySuffix([["search", search]])}`;
      },
    },
    destination: {
      path: "/explore/destinations/:country",
      sections: {
        matchAnalysis: "match-analysis",
      } as const,
      getHref(countrySlug: string, hash?: string) {
        assertNonEmptyString(countrySlug, "destination countrySlug");
        const base = `/explore/destinations/${encodeURIComponent(countrySlug)}`;
        return hash !== undefined && hash.length > 0 ? `${base}#${hash}` : base;
      },
    },
    specialists: {
      path: "/explore/specialists",
      getHref(countrySlug?: string) {
        return `/explore/specialists${buildQuerySuffix([["country", countrySlug]])}`;
      },
    },
    specialist: {
      path: "/explore/specialists/:specialist",
      getHref(specialistSlug: string) {
        assertNonEmptyString(specialistSlug, "specialistSlug");
        return `/explore/specialists/${encodeURIComponent(specialistSlug)}`;
      },
    },
  },
  matchmaker: {
    rankings: {
      path: "/matchmaker",
      getHref() {
        return "/matchmaker";
      },
    },
    quiz: {
      path: "/matchmaker/quiz",
      getHref() {
        return "/matchmaker/quiz";
      },
    },
  },
  compare: {
    path: "/compare",
    getHref() {
      return "/compare";
    },
  },
  saved: {
    path: "/workspace/saved",
    getHref() {
      return "/workspace/saved";
    },
  },
  user: {
    path: "/workspace/account",
    getHref() {
      return "/workspace/account";
    },
  },
  calculator: {
    form: {
      path: "/calculator/:country",
      getHref(countrySlug: string, encodedQuery?: string) {
        assertNonEmptyString(countrySlug, "calculator countrySlug");
        return `/calculator/${encodeURIComponent(countrySlug)}${buildQuerySuffix([["q", encodedQuery]])}`;
      },
    },
    results: {
      path: "/calculator/:country/results",
      getHref(countrySlug: string, encodedQuery: string) {
        assertNonEmptyString(countrySlug, "calculator results countrySlug");
        assertNonEmptyString(encodedQuery, "calculator results encodedQuery");
        return `/calculator/${encodeURIComponent(countrySlug)}/results?q=${encodedQuery}`;
      },
    },
  },
} as const;
