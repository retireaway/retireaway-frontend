import { Navbar, Hero } from "./sections";

export function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface">
      <Navbar />
      <div className="h-16" />
      <Hero />
      <div className="h-16" />
      <div className="h-16" />
    </div>
  );
}
