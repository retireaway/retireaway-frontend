import { Hero, Stats, Compare, Ecosystem, CallToAction } from "./sections";
import { GlobalNavbar } from "#/components/global-navbar";
import { InPageNav, type NavItem } from "#/components/in-page-nav";
import { Footer } from "#/components/footer";

const PARTNERS_SECTIONS: readonly NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Apply", href: "#apply" },
  { label: "Why Partners", href: "#why" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "The Difference", href: "#compare" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "For Retirees", href: "/home", side: "right" },
  { label: "For Advisers", href: "/home/advisers", side: "right" },
];

export function Partners() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface">
      <GlobalNavbar />
      <InPageNav items={PARTNERS_SECTIONS} variant="primary" />
      <div className="h-12" />
      <Hero />
      <div className="h-16 lg:h-0" />
      <CallToAction />
      <div className="h-0" />
      <Stats />
      <div className="h-16" />
      <Compare />
      <div className="h-16 lg:h-32" />
      <Ecosystem />
      <div className="h-16 lg:h-20" />
      <Footer />
    </div>
  );
}
