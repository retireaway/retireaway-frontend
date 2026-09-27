import { assert } from "chai";
import * as Wouter from "wouter";
import {
  Hero,
  QuizBanner,
  MatchUpsell,
  OtherMatches,
  MatchCompare,
} from "./sections";
import { GlobalNavbar } from "#/components/global-navbar";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { useMatcher } from "#/contexts/matcher";
import { useSession } from "#/contexts/session";
import { scoreCountryByCriteria } from "#/utils/matcher";

export function Rankings() {
  const session = useSession();
  const [criteria] = useMatcher();

  const rankings = COUNTRIES.map((country) =>
    scoreCountryByCriteria(country, criteria),
  )
    .filter((score) => score.score > 0)
    .toSorted((a, b) => b.score - a.score);

  if (rankings.length === 0) {
    return <Wouter.Redirect to="/matcher" replace />;
  }

  const top = rankings[0];
  assert.isDefined(top);

  const isLocked = session.tag === "NotAuthenticated";

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-16 sm:pb-24">
      <GlobalNavbar />
      <div className="h-4 sm:h-8" />
      <Hero score={top} isLocked={isLocked} />
      <div className="h-4" />
      <QuizBanner />
      <div className="h-10 sm:h-16" />
      <MatchCompare rankings={rankings.slice(0, 9)} isLocked={isLocked} />
      <MatchUpsell rankings={rankings.slice(1, 9)} isLocked={isLocked} />
      <div className="h-10 sm:h-16" />
      <OtherMatches rankings={rankings} isLocked={isLocked} />
    </div>
  );
}
