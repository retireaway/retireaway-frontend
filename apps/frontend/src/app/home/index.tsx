import { Navbar, Hero, Stats, Pitfalls, Compare, Journey } from "./sections";

export function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface">
      <Navbar />
      <div className="h-16" />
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
