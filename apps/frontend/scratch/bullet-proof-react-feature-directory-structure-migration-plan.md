# Implementation Plan: Bulletproof React Architecture Migration

This implementation plan outlines the complete restructuring of the RetireAway frontend codebase from mixed route-colocation in `src/app/` to a standard **Bulletproof React (Feature-Driven)** architecture.

---

## 1. Goal Description

### Context & Problem

Currently, the codebase uses `src/app/` to serve dual purposes:

1. **Route Hierarchy:** Mapping URLs (`/auth/login`, `/country/:country`, `/matchmaker/results/v2`, etc.).
2. **Component Hosting:** Directly hosting heavy multi-file UI components, nested sections (`sections/slot-1/`), and domain logic.

This creates ambiguity when private non-route components (such as `components/` or `sections/`) are colocated within `src/app/`, as it is unclear whether a directory represents a URL endpoint or private UI code.

### Solution (Bulletproof React Convention)

Separate the **Application / Routing layer** from the **Feature / Domain layer**:

- **`src/app/` (Routing Layer):** Stays thin and strictly contains route definitions, URL parameter parsing, and top-level provider wiring.
- **`src/features/` (Domain Layer):** Houses domain-specific components, private sections, hooks, utils, and types grouped by business capability.
- **`src/components/` (Shared UI Layer):** Remains the home for generic, global design system primitives (Buttons, Chips, Modals, Shells).

```mermaid
graph TD
    subgraph "src/app (Routing & Application Shell)"
        AppRouter["App Router (Wouter)"] --> RouteHome["/home Route"]
        AppRouter --> RouteAuth["/auth/login Route"]
        AppRouter --> RouteMatch["/matchmaker Routes"]
        AppRouter --> RouteCountry["/country/:slug Route"]
        AppRouter --> RouteCalc["/calculator Routes"]
    end

    subgraph "src/features (Domain Feature Modules)"
        RouteHome --> FeatHome["features/home"]
        RouteAuth --> FeatAuth["features/auth"]
        RouteMatch --> FeatMatch["features/matchmaker"]
        RouteCountry --> FeatCountry["features/countries"]
        RouteCalc --> FeatCalc["features/calculator"]
    end

    subgraph "Shared Foundation"
        FeatHome --> SharedComp["src/components (Global UI)"]
        FeatAuth --> SharedComp
        FeatMatch --> SharedComp
        FeatCountry --> SharedComp
        FeatCalc --> SharedComp
        FeatAuth --> SharedLib["src/lib / src/utils / src/data"]
    end
```

---

## 2. Proposed Directory Tree Structure

```text
src/
Γö£ΓöÇΓöÇ app/                                 # THIN ROUTING LAYER
Γöé   Γö£ΓöÇΓöÇ index.tsx                        # Main Router entrypoint & Providers
Γöé   Γö£ΓöÇΓöÇ routes/                          # Route wrappers (pure URL wiring)
Γöé   Γöé   Γö£ΓöÇΓöÇ home.tsx                     # -> <HomeRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ explore.tsx                  # -> <ExploreRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ compare.tsx                  # -> <CompareRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ auth/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ login.tsx                # -> <LoginRoute />
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ login-draft.tsx          # -> <LoginDraftRoute />
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ verify.tsx               # -> <VerifyRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ matchmaker/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ index.tsx                # -> <MatchmakerQuizRoute />
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ rankings.tsx             # -> <MatchmakerRankingsRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ country/
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ detail.tsx               # -> <CountryDetailRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ specialist/
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ detail.tsx               # -> <SpecialistDetailRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ calculator/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ index.tsx                # -> <CalculatorRoute />
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ results.tsx              # -> <CalculatorResultsRoute />
Γöé   Γöé   Γö£ΓöÇΓöÇ planning/
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ index.tsx                # -> <PlanningRoute />
Γöé   Γöé   ΓööΓöÇΓöÇ user/
Γöé   Γöé       Γö£ΓöÇΓöÇ dashboard.tsx            # -> <UserDashboardRoute />
Γöé   Γöé       Γö£ΓöÇΓöÇ settings.tsx             # -> <UserSettingsRoute />
Γöé   Γöé       ΓööΓöÇΓöÇ onboard.tsx              # -> <UserOnboardRoute />
Γöé
Γö£ΓöÇΓöÇ features/                            # DOMAIN-SCOPED FEATURE MODULES
Γöé   Γö£ΓöÇΓöÇ auth/                            # Auth domain
Γöé   Γöé   Γö£ΓöÇΓöÇ components/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ login-v1/                # Original magic link login
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ login-v2/                # Two-column split login (Navbar, Main, Aside, Footer)
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ login-draft/             # Draft test harness with contextual showcases
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ verify/                  # Email magic link callback verification
Γöé   Γöé   Γö£ΓöÇΓöÇ types/
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Login, LoginV2, LoginDraft, Verify }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ home/                            # Homepage domain
Γöé   Γöé   Γö£ΓöÇΓöÇ components/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ navbar.tsx
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ hero.tsx
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ stats.tsx
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ pitfalls.tsx
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ compare.tsx
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ journey.tsx
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ home.tsx                 # Composed Home view
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Home }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ explore/                         # Destination exploration & filters
Γöé   Γöé   Γö£ΓöÇΓöÇ components/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ filters/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ search/
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ explore.tsx
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Explore }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ countries/                       # Country guide & detail view
Γöé   Γöé   Γö£ΓöÇΓöÇ components/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ sections/ (about, cost, gallery, hero, overview, resources, specialists)
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ country-detail.tsx
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { CountryDetail }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ matchmaker/                      # Quiz & Rankings
Γöé   Γöé   Γö£ΓöÇΓöÇ components/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ quiz/
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ rankings/ (hero, slot-1..4, match-upsell, other-matches, quiz-banner)
Γöé   Γöé   Γö£ΓöÇΓöÇ context/ (MatchmakerContext)
Γöé   Γöé   Γö£ΓöÇΓöÇ utils/ (rankCountries, match scoring)
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Matchmaker, MatchmakerRankings }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ calculator/                      # Cost calculator
Γöé   Γöé   Γö£ΓöÇΓöÇ components/ (breakdown, compare, required-savings, summary)
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Calculator, CalculatorResults }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ compare/                         # Side-by-side comparison
Γöé   Γöé   Γö£ΓöÇΓöÇ components/
Γöé   Γöé   Γö£ΓöÇΓöÇ context/ (CompareContext)
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Compare }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ planning/                        # Relocation roadmap
Γöé   Γöé   Γö£ΓöÇΓöÇ components/ (sections)
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { Planning }
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ specialists/                     # Specialist directory & profiles
Γöé   Γöé   Γö£ΓöÇΓöÇ components/ (about, breadcrumbs, gallery, hero, related, resources)
Γöé   Γöé   ΓööΓöÇΓöÇ index.ts                     # Public API: export { SpecialistDetail }
Γöé   Γöé
Γöé   ΓööΓöÇΓöÇ user/                            # User profile & onboarding
Γöé       Γö£ΓöÇΓöÇ components/ (dashboard, settings, onboard)
Γöé       ΓööΓöÇΓöÇ index.ts                     # Public API: export { Dashboard, Settings, Onboard }
Γöé
Γö£ΓöÇΓöÇ components/                          # GENERIC GLOBAL UI PRIMITIVES
Γöé   Γö£ΓöÇΓöÇ chip/
Γöé   Γö£ΓöÇΓöÇ comparebar/
Γöé   Γö£ΓöÇΓöÇ country-card/
Γöé   Γö£ΓöÇΓöÇ footer/
Γöé   Γö£ΓöÇΓöÇ page/
Γöé   Γö£ΓöÇΓöÇ sidebar/
Γöé   ΓööΓöÇΓöÇ topbar/
Γöé
Γö£ΓöÇΓöÇ contexts/                            # GLOBAL SHARED CONTEXTS (Session, etc.)
Γö£ΓöÇΓöÇ data/                                # STATIC DATASETS (countries.json, etc.)
Γö£ΓöÇΓöÇ lib/                                 # EXTERNAL LIBS (firebase.ts, etc.)
Γö£ΓöÇΓöÇ types/                               # GLOBAL TYPE DEFINITIONS
ΓööΓöÇΓöÇ utils/                               # GLOBAL UTILITIES
```

---

## 3. Feature-by-Feature Migration Plan

### Feature 1: `auth` (`src/features/auth/`)

- **Current location:** `src/app/auth/`
- **Target location:** `src/features/auth/`
- **Files to migrate:**
  - `src/app/auth/login/` ΓåÆ `src/features/auth/components/login-v1/`
  - `src/app/auth/v2/login/` ΓåÆ `src/features/auth/components/login-v2/` (`navbar/`, `main/`, `aside/`, `footer/`)
  - `src/app/auth/draft/login/` ΓåÆ `src/features/auth/components/login-draft/`
  - `src/app/auth/verify/` ΓåÆ `src/features/auth/components/verify/`
- **New Barrel Export:** `src/features/auth/index.ts`
  ```typescript
  export { Login } from "./components/login-v1";
  export { Login as LoginV2 } from "./components/login-v2";
  export { LoginDraft } from "./components/login-draft";
  export { Verify } from "./components/verify";
  ```

---

### Feature 2: `home` (`src/features/home/`)

- **Current location:** `src/app/home/`
- **Target location:** `src/features/home/`
- **Files to migrate:**
  - `src/app/home/sections/*` ΓåÆ `src/features/home/components/sections/*`
  - `src/app/home/index.tsx` ΓåÆ `src/features/home/components/home.tsx`
- **New Barrel Export:** `src/features/home/index.ts`
  ```typescript
  export { Home } from "./components/home";
  ```

---

### Feature 3: `matchmaker` (`src/features/matchmaker/`)

- **Current location:** `src/app/matchmaker/`
- **Target location:** `src/features/matchmaker/`
- **Files to migrate:**
  - `src/app/matchmaker/index.tsx` ΓåÆ `src/features/matchmaker/components/quiz.tsx`
  - `src/app/matchmaker/rankings/*` ΓåÆ `src/features/matchmaker/components/rankings/*`
  - Context & utils: relocate `src/contexts/matchmaker.tsx` ΓåÆ `src/features/matchmaker/context/index.tsx` (re-export for backwards compatibility)
- **New Barrel Export:** `src/features/matchmaker/index.ts`
  ```typescript
  export { MatchmakerQuiz } from "./components/quiz";
  export { MatchmakerRankings } from "./components/rankings";
  export { MatchmakerContext, useMatchmaker } from "./context";
  ```

---

### Feature 4: `countries` (`src/features/countries/`)

- **Current location:** `src/app/country/[slug]/`
- **Target location:** `src/features/countries/`
- **Files to migrate:**
  - `src/app/country/[slug]/sections/*` ΓåÆ `src/features/countries/components/sections/*`
  - `src/app/country/[slug]/index.tsx` ΓåÆ `src/features/countries/components/country-detail.tsx`
- **New Barrel Export:** `src/features/countries/index.ts`
  ```typescript
  export { CountryDetail } from "./components/country-detail";
  ```

---

### Feature 5: `calculator` (`src/features/calculator/`)

- **Current location:** `src/app/calculator/`
- **Target location:** `src/features/calculator/`
- **Files to migrate:**
  - `src/app/calculator/[country]/index.tsx` ΓåÆ `src/features/calculator/components/calculator-form.tsx`
  - `src/app/calculator/[country]/results/*` ΓåÆ `src/features/calculator/components/results/*`
- **New Barrel Export:** `src/features/calculator/index.ts`
  ```typescript
  export { CalculatorForm } from "./components/calculator-form";
  export { CalculatorResults } from "./components/results";
  ```

---

### Feature 6: `explore`, `compare`, `planning`, `specialists`, `user`

- **`explore`:** `src/app/explore/` ΓåÆ `src/features/explore/`
- **`compare`:** `src/app/compare/` ΓåÆ `src/features/compare/`
- **`planning`:** `src/app/planning/[country]/` ΓåÆ `src/features/planning/`
- **`specialists`:** `src/app/specialist/[slug]/` ΓåÆ `src/features/specialists/`
- **`user`:** `src/app/user/*` ΓåÆ `src/features/user/`

---

## 4. The Clean App Router (`src/app/index.tsx`)

Once all features are isolated into `src/features/*`, the routing file becomes clean, declarative, and focused solely on navigation:

```tsx
import * as Wouter from "wouter";
import { Home } from "#/features/home";
import { Login, LoginV2, LoginDraft, Verify } from "#/features/auth";
import { Explore } from "#/features/explore";
import { CountryDetail } from "#/features/countries";
import { SpecialistDetail } from "#/features/specialists";
import { Compare, CompareContext } from "#/features/compare";
import {
  MatchmakerQuiz,
  MatchmakerRankings,
  MatchmakerContext,
} from "#/features/matchmaker";
import { CalculatorForm, CalculatorResults } from "#/features/calculator";
import { Planning } from "#/features/planning";
import { Onboard, Settings, Dashboard } from "#/features/user";
import { SessionContext } from "#/contexts/session";
import { CompareButton } from "#/components/comparebar";
import SidebarDialog from "#/components/sidebar";

export function App() {
  return (
    <SessionContext>
      <CompareContext>
        <Wouter.Router>
          <Wouter.Route
            path="/"
            component={() => <Wouter.Redirect to="/home" replace />}
          />
          <Wouter.Route path="/home" component={Home} />
          <Wouter.Route path="/explore" component={Explore} />
          <Wouter.Route path="/compare" component={Compare} />

          {/* Auth Routes */}
          <Wouter.Route path="/auth/login" component={Login} />
          <Wouter.Route path="/auth/v2/login" component={LoginV2} />
          <Wouter.Route path="/auth/draft/login" component={LoginDraft} />
          <Wouter.Route path="/auth/draft/login/pending">
            <LoginDraft initialState="pending" />
          </Wouter.Route>
          <Wouter.Route path="/auth/draft/login/success">
            <LoginDraft initialState="success" />
          </Wouter.Route>
          <Wouter.Route path="/auth/draft/login/failure">
            <LoginDraft initialState="failure" />
          </Wouter.Route>
          <Wouter.Route path="/auth/draft/login/rankings">
            <LoginDraft initialScenario="rankings" />
          </Wouter.Route>
          <Wouter.Route path="/auth/draft/login/planning">
            <LoginDraft initialScenario="planning" />
          </Wouter.Route>
          <Wouter.Route path="/auth/verify" component={Verify} />

          {/* Matchmaker Routes */}
          <Wouter.Route path="/matchmaker" nest>
            <MatchmakerContext>
              <Wouter.Route path="/" component={MatchmakerQuiz} />
              <Wouter.Route path="/results/v2" component={MatchmakerRankings} />
            </MatchmakerContext>
          </Wouter.Route>

          {/* Dynamic Entities */}
          <Wouter.Route path="/country/:country" component={CountryDetail} />
          <Wouter.Route path="/specialist/:slug" component={SpecialistDetail} />
          <Wouter.Route
            path="/calculator/:country"
            component={CalculatorForm}
          />
          <Wouter.Route
            path="/calculator/:country/results"
            component={CalculatorResults}
          />
          <Wouter.Route path="/planning/:country" component={Planning} />

          {/* User Routes */}
          <Wouter.Route path="/user/onboard" component={Onboard} />
          <Wouter.Route path="/user/settings" component={Settings} />
          <Wouter.Route path="/user/dashboard" component={Dashboard} />
        </Wouter.Router>

        <CompareButton />
        <SidebarDialog />
      </CompareContext>
    </SessionContext>
  );
}
```

---

## 5. Execution Strategy & Step-by-Step Order

To ensure zero downtime and prevent build breaks during migration, we execute in 4 discrete steps:

1. **Step 1: Create `src/features/` Skeleton**
   Create the feature directories (`auth`, `home`, `explore`, `countries`, `matchmaker`, `calculator`, `compare`, `planning`, `specialists`, `user`).
2. **Step 2: Move & Relocate Feature Components**
   Move components from `src/app/{feature}` into `src/features/{feature}/components/` and create clean `index.ts` public APIs for each feature.
3. **Step 3: Update `src/app/index.tsx` & Route Wrappers**
   Update `src/app/index.tsx` to import cleanly from `#/features/*`. Remove old component subdirectories from `src/app/`.
4. **Step 4: Audit & Clean Import References Across Codebase**
   Update any internal cross-imports (e.g. `#/app/home/sections` ΓåÆ `#/features/home`).

---

## 6. Verification Plan

### Automated Verification

- Run the TypeScript compiler check to verify all imports and type signatures resolve without error:
  ```bash
  pnpm exec tsc -b
  ```
- Run the Vite build check to verify asset bundling and chunk generation:
  ```bash
  pnpm run build
  ```

### Manual Verification

- Navigate to `/home` ΓÇö verify home page layout, navbar, stats, and compare sections render.
- Navigate to `/auth/draft/login` (and states `pending`, `success`, `failure`, `rankings`, `planning`) ΓÇö verify UI preview harness.
- Navigate to `/auth/v2/login` ΓÇö verify the split layout (`Navbar`, `Main`, `Aside`, `Footer`).
- Navigate to `/matchmaker/results/v2` and `/country/portugal` ΓÇö verify match rankings and country details load data properly.
