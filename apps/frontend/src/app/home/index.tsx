import { Hero, Stats, Pitfalls, Compare, Journey, FinalCta } from "./sections";
import { GlobalNavbar } from "#/components/global-navbar";
import { InPageNav, type NavItem } from "#/components/in-page-nav";
import { Footer } from "#/components/footer";

const HOME_SECTIONS: readonly NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "Why RetireAway", href: "#compare" },
  { label: "The Journey", href: "#journey" },
  { label: "For Partners", href: "/home/partners", side: "right" },
];

export function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface">
      <GlobalNavbar />
      <InPageNav items={HOME_SECTIONS} variant="primary" />
      <div className="h-12" />
      <Hero />
      <div className="h-52 lg:h-28" />
      <Stats />
      <div className="h-16 lg:h-24" />
      <Pitfalls />
      <div className="h-16 lg:h-24" />
      <Compare />
      <div className="h-16 lg:h-24" />
      <Journey />
      <FinalCta />
      <Footer />
    </div>
  );
}
