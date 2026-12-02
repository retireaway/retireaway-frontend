import * as Wouter from "wouter";
import {
  LoginRoute,
  OnboardRoute,
  VerifyRoute,
} from "./routes/auth";
import {
  CalculatorFormRoute,
  CalculatorResultsRoute,
} from "./routes/calculator";
import { CompareRoute } from "./routes/compare";
import {
  DestinationDetailRoute,
  DestinationsDirectoryRoute,
  ExploreHubRoute,
  SpecialistDetailRoute,
  SpecialistsDirectoryRoute,
} from "./routes/explore";
import { LandingRoute } from "./routes/landing";
import {
  MatchmakerQuizRoute,
  MatchmakerRankingsRoute,
} from "./routes/matchmaker";
import {
  LegacyCountryRedirect,
  LegacySpecialistRedirect,
  NotFoundRoute,
} from "./routes/not-found";
import { PlansRoute } from "./routes/plans";
import { SavedRoute } from "./routes/saved";
import { UserRoute } from "./routes/user";
import { WorkspaceRoute } from "./routes/workspace";
import { paths } from "#/config/paths";
import { CompareFloatingPill } from "#/features/compare/components/compare-floating-pill";

const CORE_ROUTES = [
  { path: paths.home.path, Component: LandingRoute },
  { path: paths.workspace.path, Component: WorkspaceRoute },
  { path: paths.plans.path, Component: PlansRoute },
  { path: paths.explore.hub.path, Component: ExploreHubRoute },
  {
    path: paths.explore.destinations.path,
    Component: DestinationsDirectoryRoute,
  },
  { path: paths.explore.destination.path, Component: DestinationDetailRoute },
  {
    path: paths.explore.specialists.path,
    Component: SpecialistsDirectoryRoute,
  },
  { path: paths.explore.specialist.path, Component: SpecialistDetailRoute },
  { path: paths.matchmaker.rankings.path, Component: MatchmakerRankingsRoute },
  { path: paths.matchmaker.quiz.path, Component: MatchmakerQuizRoute },
  { path: paths.compare.path, Component: CompareRoute },
  { path: paths.saved.path, Component: SavedRoute },
  { path: paths.user.path, Component: UserRoute },
  { path: paths.auth.onboard.path, Component: OnboardRoute },
  { path: paths.auth.login.path, Component: LoginRoute },
  { path: paths.auth.verify.path, Component: VerifyRoute },
  { path: paths.calculator.results.path, Component: CalculatorResultsRoute },
  { path: paths.calculator.form.path, Component: CalculatorFormRoute },
] as const;

const STATIC_REDIRECTS = [
  { from: "/home", to: paths.home.getHref() },
  { from: "/calculator", to: paths.calculator.form.getHref("portugal") },
  { from: "/user/dashboard", to: paths.workspace.getHref() },
  { from: "/user/settings", to: paths.user.getHref() },
  { from: "/matcher", to: paths.matchmaker.quiz.getHref() },
  { from: "/matcher/rankings", to: paths.matchmaker.rankings.getHref() },
] as const;

export function AppRouter() {
  return (
    <Wouter.Router>
      <Wouter.Switch>
        {CORE_ROUTES.map(({ path, Component }) => (
          <Wouter.Route key={path} path={path}>
            <Component />
          </Wouter.Route>
        ))}

        {STATIC_REDIRECTS.map(({ from, to }) => (
          <Wouter.Route key={from} path={from}>
            <Wouter.Redirect to={to} replace />
          </Wouter.Route>
        ))}

        <Wouter.Route path="/country/:country">
          <LegacyCountryRedirect />
        </Wouter.Route>

        <Wouter.Route path="/specialist/:slug">
          <LegacySpecialistRedirect />
        </Wouter.Route>

        <Wouter.Route>
          <NotFoundRoute />
        </Wouter.Route>
      </Wouter.Switch>

      <CompareFloatingPill />
    </Wouter.Router>
  );
}
