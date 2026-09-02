import {
  Navbar,
  Hero,
  QuizBanner,
  MatchUpsell,
  OtherMatches,
} from "./sections";

export function MatchmakerResultsV2() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-24">
      <Navbar />
      <Hero />
      <QuizBanner />
      <MatchUpsell />
      <OtherMatches />
    </div>
  );
}
