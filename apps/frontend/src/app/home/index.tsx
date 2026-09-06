import { Hero, Stats, Pitfalls, Compare, Journey } from "./sections";
import { GlobalNavbar } from "#/components/global-navbar";
import { InPageNav, type NavItem } from "#/components/in-page-nav";

const HOME_SECTIONS: readonly NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "The 5 Stages", href: "#journey" },
  { label: "Why RetireAway", href: "#compare" },
  { label: "Common Pitfalls", href: "#pitfalls" },
  { label: "For Partners", href: "/home/partners", side: "right" },
  { label: "For Advisers", href: "/home/advisers", side: "right" },
];

export function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface">
      <GlobalNavbar />
      <InPageNav items={HOME_SECTIONS} variant="primary" />
      <div className="h-12" />
      <Hero />
      <div className="h-16" />
      <Stats />
      <div className="h-16 lg:h-24" />
      <Pitfalls />
      <div className="h-16 lg:h-24" />
      <Compare />
      <div className="h-16 lg:h-24" />
      <Journey />
    </div>
  );
}
