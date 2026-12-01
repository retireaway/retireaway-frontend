import * as Wouter from "wouter";
import { Home } from "#/app/home";
import { Login } from "#/app/auth/login";
import { Verify } from "#/app/auth/verify";
import { Onboard } from "#/app/user/onboard";
import { UserPage } from "#/app/user";
import { WorkspacePage } from "#/app/workspace";
import { PlansPage } from "#/app/plans";
import { SavedPage } from "#/app/saved";
import { SessionContext } from "#/contexts/session";
import { CurrencyContext } from "#/contexts/currency";
import { Explore } from "#/app/explore";
import { ExploreDestinations } from "#/app/explore/destinations";
import { DestinationDetail } from "#/app/explore/destinations/[country]";
import { ExploreSpecialists } from "#/app/explore/specialists";
import { SpecialistDetail } from "#/app/explore/specialists/[specialist]";
import * as Matcher from "#/app/matcher";
import { Compare } from "#/app/compare";
import { CompareContext } from "#/contexts/compare";
import { CompareButton } from "#/components/comparebar";
import { Calculator } from "#/app/calculator/[country]";
import { CalculatorResults } from "#/app/calculator/[country]/results";
import SidebarDialog from "#/components/sidebar";
import { MatcherContext } from "#/contexts/matcher";

function LegacyCountryRedirect() {
  const { country } = Wouter.useParams();
  return (
    <Wouter.Redirect
      to={
        country === undefined
          ? "/explore/destinations"
          : `/explore/destinations/${country}`
      }
      replace
    />
  );
}

function LegacySpecialistRedirect() {
  const { slug } = Wouter.useParams();
  return (
    <Wouter.Redirect
      to={
        slug === undefined
          ? "/explore/specialists"
          : `/explore/specialists/${slug}`
      }
      replace
    />
  );
}

export function App() {
  return (
    <SessionContext>
      <CurrencyContext>
        <CompareContext>
          <MatcherContext>
            <Wouter.Router>
              <Wouter.Route path="/">
                <Home />
              </Wouter.Route>

              <Wouter.Route path="/home">
                <Wouter.Redirect to="/" replace />
              </Wouter.Route>

              <Wouter.Route path="/workspace">
                <WorkspacePage />
              </Wouter.Route>

              <Wouter.Route path="/plans">
                <PlansPage />
              </Wouter.Route>

              <Wouter.Route path="/explore">
                <Explore />
              </Wouter.Route>

              <Wouter.Route path="/explore/destinations">
                <ExploreDestinations />
              </Wouter.Route>

              <Wouter.Route path="/explore/destinations/:country">
                <DestinationDetail />
              </Wouter.Route>

              <Wouter.Route path="/explore/specialists">
                <ExploreSpecialists />
              </Wouter.Route>

              <Wouter.Route path="/explore/specialists/:specialist">
                <SpecialistDetail />
              </Wouter.Route>

              <Wouter.Route path="/matchmaker">
                <Matcher.Rankings />
              </Wouter.Route>

              <Wouter.Route path="/matchmaker/quiz">
                <Matcher.Questions />
              </Wouter.Route>

              <Wouter.Route path="/compare">
                <Compare />
              </Wouter.Route>

              <Wouter.Route path="/saved">
                <SavedPage />
              </Wouter.Route>

              <Wouter.Route path="/user">
                <UserPage />
              </Wouter.Route>

              <Wouter.Route path="/user/onboard">
                <Onboard />
              </Wouter.Route>

              <Wouter.Route path="/auth/login">
                <Login />
              </Wouter.Route>

              <Wouter.Route path="/auth/verify">
                <Verify />
              </Wouter.Route>

              <Wouter.Route path="/calculator/:country">
                <Calculator />
              </Wouter.Route>

              <Wouter.Route path="/calculator/:country/results">
                <CalculatorResults />
              </Wouter.Route>

              {/* Legacy route redirects */}
              <Wouter.Route path="/country/:country">
                <LegacyCountryRedirect />
              </Wouter.Route>

              <Wouter.Route path="/specialist/:slug">
                <LegacySpecialistRedirect />
              </Wouter.Route>

              <Wouter.Route path="/user/dashboard">
                <Wouter.Redirect to="/workspace" replace />
              </Wouter.Route>

              <Wouter.Route path="/user/settings">
                <Wouter.Redirect to="/user" replace />
              </Wouter.Route>

              <Wouter.Route path="/matcher">
                <Wouter.Redirect to="/matchmaker/quiz" replace />
              </Wouter.Route>

              <Wouter.Route path="/matcher/rankings">
                <Wouter.Redirect to="/matchmaker" replace />
              </Wouter.Route>
            </Wouter.Router>

            <CompareButton />

            <SidebarDialog />
          </MatcherContext>
        </CompareContext>
      </CurrencyContext>
    </SessionContext>
  );
}
