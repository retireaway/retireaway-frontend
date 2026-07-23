import * as Wouter from "wouter";
import { Home } from "#/app/home";
import { Login } from "#/app/auth/login";
import { Verify } from "#/app/auth/verify";
import { Onboard } from "#/app/user/onboard";
import { Dashboard } from "#/app/user/dashboard";
import { SessionContext } from "#/contexts/session";
import { Country } from "#/app/country/[slug]";
import { Specialist } from "#/app/specialist/[slug]";
import { Explore } from "#/app/explore";

export function App() {
  return (
    <SessionContext>
      <Wouter.Router base="/">
        <Wouter.Route path="/">
          <Wouter.Redirect to="/home" replace />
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

        <Wouter.Route path="/user/dashboard">
          <Dashboard />
        </Wouter.Route>

        <Wouter.Route path="/country/:slug">
          <Country />
        </Wouter.Route>

        <Wouter.Route path="/specialist/:slug">
          <Specialist />
        </Wouter.Route>
      </Wouter.Router>
    </SessionContext>
  );
}
