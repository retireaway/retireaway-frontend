import * as Wouter from "wouter";
import { Home } from "#/app/home";
import { Partners } from "#/app/home/partners";
import { Login } from "#/app/auth/login";
import { Verify } from "#/app/auth/verify";
import { Onboard } from "#/app/user/onboard";
import { Settings } from "#/app/user/settings";
import { Dashboard } from "#/app/user/dashboard";
import { SessionContext } from "#/contexts/session";
import { CurrencyContext } from "#/contexts/currency";
import { Country } from "#/app/country/[slug]";
import { Specialist } from "#/app/specialist/[slug]";
import { Explore } from "#/app/explore";
import * as Matcher from "#/app/matcher";
import { Matchmaker } from "#/app/matchmaker";
import { MatchmakerRankings } from "#/app/matchmaker/rankings";
import { Compare } from "#/app/compare";
import { MatchmakerContext } from "#/contexts/matchmaker";
import { CompareContext } from "#/contexts/compare";
import { CompareButton } from "#/components/comparebar";
import { Calculator } from "#/app/calculator/[country]";
import { CalculatorResults } from "#/app/calculator/[country]/results";
import { Planning } from "#/app/planning/[country]";
import SidebarDialog from "#/components/sidebar";

export function App() {
  return (
    <SessionContext>
      <CurrencyContext>
        <CompareContext>
          <Wouter.Router>
            <Wouter.Route path="/">
              <Wouter.Redirect to="/home" replace />
            </Wouter.Route>

            <Wouter.Route path="/home/partners">
              <Partners />
            </Wouter.Route>

            <Wouter.Route path="/home">
              <Home />
            </Wouter.Route>

            <Wouter.Route path="/explore">
              <Explore />
            </Wouter.Route>

            <Wouter.Route path="/auth/login">
              <Login />
            </Wouter.Route>

            <Wouter.Route path="/auth/verify">
              <Verify />
            </Wouter.Route>

            <Wouter.Route path="/user/onboard">
              <Onboard />
            </Wouter.Route>

            <Wouter.Route path="/user/settings">
              <Settings />
            </Wouter.Route>

            <Wouter.Route path="/user/dashboard">
              <Dashboard />
            </Wouter.Route>

            <Wouter.Route path="/country/:country">
              <Country />
            </Wouter.Route>

            <Wouter.Route path="/specialist/:slug">
              <Specialist />
            </Wouter.Route>

            <Wouter.Route path="/compare">
              <Compare />
            </Wouter.Route>

            <Wouter.Route path="/matcher">
              <Matcher.Questions />
            </Wouter.Route>

            <Wouter.Route path="/matchmaker" nest>
              <MatchmakerContext>
                <Wouter.Route path="/">
                  <Matchmaker />
                </Wouter.Route>

                <Wouter.Route path="/results/v2">
                  <MatchmakerRankings />
                </Wouter.Route>
              </MatchmakerContext>
            </Wouter.Route>

            <Wouter.Route path="/calculator/:country">
              <Calculator />
            </Wouter.Route>

            <Wouter.Route path="/calculator/:country/results">
              <CalculatorResults />
            </Wouter.Route>

            <Wouter.Route path="/planning/:country">
              <Planning />
            </Wouter.Route>
          </Wouter.Router>

          <CompareButton />

          <SidebarDialog />
        </CompareContext>
      </CurrencyContext>
    </SessionContext>
  );
}
