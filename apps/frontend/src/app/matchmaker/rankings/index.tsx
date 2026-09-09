import { assert } from "chai";
import * as Wouter from "wouter";
import {
  Hero,
  QuizBanner,
  MatchUpsell,
  OtherMatches,
} from "./sections";
import { GlobalNavbar } from "#/components/global-navbar";
import { useMatchmaker } from "#/contexts/matchmaker";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { rankCountries } from "#/utils/matchmaker";

export function MatchmakerRankings() {
  const { responses } = useMatchmaker();

  const rankings = rankCountries(COUNTRIES, responses).filter(
    (_) => _.score > 0,
  );

  if (rankings.length === 0) {
    return <Wouter.Redirect to="/" replace />;
  }

  const [top, ...rest] = rankings;
  assert.isDefined(top);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-24">
      <GlobalNavbar />
      <div className="h-8" />
      <Hero ranking={top} />
      <div className="h-4" />
      <QuizBanner />
      <div className="h-16" />
      <MatchUpsell rankings={rest.slice(0, 9)} />
      <div className="h-16" />
      <OtherMatches rankings={rest.slice(0, 3)} />
    </div>
  );
}
