# RetireAway Country Dataset Deprecation Plan

## Migration Roadmap to Decouple Home Countries and Retire 22 Legacy Destinations

---

## 1. Executive Summary

The updated RetireAway research dataset focuses on **40 premier retirement destinations** (`scratch/retireaway-dataset-updated.md`). However, the existing production application dataset (`src/data/countries.json`) contains **50 countries**, of which only **28 overlap** with the new research dataset.

To maintain **100% backward compatibility** and prevent breaking existing routes, onboarding flows, user dashboards, and calculator calculations, `scratch/countries-updated.json` combines:

- **28 Updated Countries**: Upgraded with rent-excluded USD expenditures, derived ratings, EF EPI scores, and raw dataset metrics.
- **12 New Countries**: Added with tailored retirement research, deterministic UUIDs, qualitative pros/cons/cities, currencies, and plan tasks.
- **22 Legacy Countries**: Retained in full to preserve compatibility until dependencies are decoupled.
- **Total: 62 Countries**.

This document outlines the architectural roadmap and concrete code changes required to safely deprecate and remove the 22 legacy countries from the retirement destination catalog without disrupting existing users or core flows.

---

## 2. Inventory of Countries

### A. The 40 Active Retirement Destinations (Target State)

1. **Albania** (`al`)
2. **Argentina** (`ar`)
3. **Aruba** (`aw`)
4. **Australia** (`au`)
5. **Belize** (`bz`)
6. **Bolivia** (`bo`)
7. **Brazil** (`br`)
8. **Cambodia** (`kh`)
9. **Chile** (`cl`)
10. **Colombia** (`co`)
11. **Costa Rica** (`cr`)
12. **Croatia** (`hr`)
13. **Cuba** (`cu`)
14. **Czech Republic** (`cz`)
15. **Dominican Republic** (`do`)
16. **Ecuador** (`ec`)
17. **El Salvador** (`sv`)
18. **France** (`fr`)
19. **Germany** (`de`)
20. **Greece** (`gr`)
21. **Honduras** (`hn`)
22. **Indonesia** (`id`)
23. **Ireland** (`ie`)
24. **Italy** (`it`)
25. **Malaysia** (`my`)
26. **Malta** (`mt`)
27. **Mexico** (`mx`)
28. **New Zealand** (`nz`)
29. **Nicaragua** (`ni`)
30. **Panama** (`pa`)
31. **Peru** (`pe`)
32. **Philippines** (`ph`)
33. **Portugal** (`pt`)
34. **Singapore** (`sg`)
35. **South Africa** (`za`)
36. **Spain** (`es`)
37. **Thailand** (`th`)
38. **United Kingdom** (`gb`)
39. **Uruguay** (`uy`)
40. **Vietnam** (`vn`)

### B. The 22 Legacy Countries to Deprecate

These countries exist in `src/data/countries.json` but were not part of the updated 40-country research dataset:

1. **Austria** (`at`)
2. **Canada** (`ca`)
3. **Cyprus** (`cy`)
4. **Finland** (`fi`)
5. **Georgia** (`ge`)
6. **Japan** (`jp`)
7. **Mauritius** (`mu`)
8. **Montenegro** (`me`)
9. **Morocco** (`ma`)
10. **Netherlands** (`nl`)
11. **Norway** (`no`)
12. **Poland** (`pl`)
13. **Slovenia** (`si`)
14. **South Korea** (`kr`)
15. **Sri Lanka** (`lk`)
16. **Sweden** (`se`)
17. **Switzerland** (`ch`)
18. **Tunisia** (`tn`)
19. **Turkey** (`tr`)
20. **United Arab Emirates** (`ae`)
21. **United States** (`us`)
22. **Vanuatu** (`vu`)

---

## 3. Current Codebase Dependencies

### 1. Home / Origin Country Selection

- **File**: `src/app/user/onboard/index.tsx`
  - Uses `countries.json` to populate the "What country do you live in?" dropdown.
  - Users from major expat origin countries (e.g., United States, Canada) rely on these entries being present in `countries.json`.
- **File**: `src/app/user/settings/index.tsx`
  - Uses `countries.json` to allow users to update their home country in account settings.

### 2. Calculator Baseline & Cost Comparison

- **File**: `src/hooks/index.ts` (`useCalculator` / `useRetireAwayStore`)
  - Resolves `sourceCountry` (the user's home country) from `countries.json` to compute relative purchasing power and cost differences against the target destination.
  - If a user selects `"United States"` or `"Canada"` as their home country, removing them from `countries.json` causes an unresolved country reference or crash.

### 3. User Dashboard & Saved Countries

- **File**: `src/app/user/dashboard/index.tsx`
  - Fetches user saved countries by ID from Supabase and performs:
    ```typescript
    const country = countries.find((c) => c.id === savedCountry.countryId);
    assert.isDefined(country);
    ```
  - If an existing user previously bookmarked Austria, Canada, or Japan, removing those country IDs causes the dashboard to throw an assertion error and crash.

### 4. Static Site Generation (SSG) Routes

- **File**: `src/app/country/[country]/page.tsx`
  - Generates static params for each country slug in `countries.json`.
  - Deprecating countries without 301 redirects will create broken inbound links or 404 errors for indexed pages.

---

## 4. Step-by-Step Deprecation & Migration Roadmap

### Phase 1: Dual-Purpose Catalog Decoupling (Immediate Prerequisite)

**Objective**: Separate the concept of **"Where the user lives today" (Origin Country)** from **"Where the user wants to retire" (Destination Country)**.

1. **Create `src/data/origin_countries.json`**:
   - Extract or compile a comprehensive list of origin countries with currency and baseline living cost index (including US, CA, UK, AU, DE, FR, etc.).
   - Schema:
     ```typescript
     export type OriginCountryT = {
       readonly id: string;
       readonly code: string;
       readonly name: string;
       readonly currencyCode: string;
       readonly costOfLivingIndex: number;
       readonly expenditure: {
         readonly single: number;
         readonly couple: number;
       };
     };
     ```
2. **Update Onboarding & Settings**:
   - In `src/app/user/onboard/index.tsx` and `src/app/user/settings/index.tsx`, populate the home country selector from `origin_countries.json` instead of `countries.json`.
3. **Update Calculator Hook**:
   - In `src/hooks/index.ts`, lookup `sourceCountry` in `origin_countries.json` (with fallback to `countries.json`).

### Phase 2: Defensive UI Fallbacks for Saved Data

**Objective**: Prevent crashes when existing users access accounts with deprecated saved destinations.

1. **Replace Hard Assertions in Dashboard**:
   - In `src/app/user/dashboard/index.tsx`, replace `assert.isDefined(country)` with a graceful filter:
     ```typescript
     const validSaved = savedCountries
       .map((s) => ({
         ...s,
         country: countries.find((c) => c.id === s.countryId),
       }))
       .filter((s): s is SavedCountryWithCountry => s.country !== undefined);
     ```
   - Optionally display an informational banner: _"Some previously saved destinations are no longer actively maintained."_
2. **Update Matchmaker Results**:
   - Ensure the matchmaker algorithm filters recommendations strictly from the 40 active countries.

### Phase 3: SEO and Route Handling

**Objective**: Preserve search engine authority and prevent dead links for legacy country URLs.

1. **Configure Next.js Redirects in `next.config.mjs`**:
   - Add 301/308 permanent redirects mapping deprecated countries to relevant regional hubs or the country catalog:
     ```javascript
     {
       source: '/country/austria',
       destination: '/country/germany',
       permanent: true,
     },
     {
       source: '/country/canada',
       destination: '/country',
       permanent: false,
     }
     ```

### Phase 4: Database Clean-Up & Final File Swap

**Objective**: Fully transition `src/data/countries.json` to the 40-country dataset.

1. **Supabase Migration / User Notification**:
   - Query users with saved entries for the 22 deprecated country IDs.
   - Send an email notification or in-app prompt to select replacement destinations.
2. **Promote Updated JSON**:
   - Filter `scratch/countries-updated.json` to the 40 active destination countries.
   - Replace `src/data/countries.json` with the 40-country dataset.
   - Verify static generation: `pnpm build`.

---

## 5. Summary Table: Deprecated Countries and Origin Roles

| Country                  | Code | Deprecate as Destination? | Retain as Origin Country? | Primary Reason                           |
| :----------------------- | :--- | :-----------------------: | :-----------------------: | :--------------------------------------- |
| **United States**        | `us` |            Yes            | **Yes** (Critical Origin) | Core expat demographic origin            |
| **Canada**               | `ca` |            Yes            | **Yes** (Critical Origin) | Core expat demographic origin            |
| **Austria**              | `at` |            Yes            |            Yes            | High cost / low retirement visa demand   |
| **Cyprus**               | `cy` |            Yes            |            Yes            | Excluded from 40-country research focus  |
| **Finland**              | `fi` |            Yes            |            Yes            | Cold climate / high cost                 |
| **Georgia**              | `ge` |            Yes            |            Yes            | Regional geopolitical volatility         |
| **Japan**                | `jp` |            Yes            |            Yes            | Strict residency / high language barrier |
| **Mauritius**            | `mu` |            Yes            |            Yes            | Remote island logistics                  |
| **Montenegro**           | `me` |            Yes            |            Yes            | Excluded from 40-country research focus  |
| **Morocco**              | `ma` |            Yes            |            Yes            | Excluded from 40-country research focus  |
| **Netherlands**          | `nl` |            Yes            |  **Yes** (Major Origin)   | European origin market                   |
| **Norway**               | `no` |            Yes            |            Yes            | High cost of living                      |
| **Poland**               | `pl` |            Yes            |            Yes            | Excluded from 40-country research focus  |
| **Slovenia**             | `si` |            Yes            |            Yes            | Excluded from 40-country research focus  |
| **South Korea**          | `kr` |            Yes            |            Yes            | High cost / strict residency             |
| **Sri Lanka**            | `lk` |            Yes            |            Yes            | Economic instability                     |
| **Sweden**               | `se` |            Yes            |            Yes            | High cost of living                      |
| **Switzerland**          | `ch` |            Yes            |  **Yes** (Major Origin)   | Premium origin market                    |
| **Tunisia**              | `tn` |            Yes            |            Yes            | Excluded from 40-country research focus  |
| **Turkey**               | `tr` |            Yes            |            Yes            | Severe currency volatility               |
| **United Arab Emirates** | `ae` |            Yes            |            Yes            | Premium expat transit hub                |
| **Vanuatu**              | `vu` |            Yes            |            Yes            | Remote Pacific island                    |
