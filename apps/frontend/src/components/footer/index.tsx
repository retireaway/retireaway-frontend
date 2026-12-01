import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

const FEATURED_COUNTRIES = [
  { name: "Panama", slug: "panama" },
  { name: "Portugal", slug: "portugal" },
  { name: "Thailand", slug: "thailand" },
  { name: "Spain", slug: "spain" },
  { name: "Italy", slug: "italy" },
  { name: "Costa Rica", slug: "costa-rica" },
  { name: "Greece", slug: "greece" },
  { name: "France", slug: "france" },
] as const;

const PLANNING_LINKS = [
  { label: "Destination Matcher", href: "/matchmaker" },
  { label: "Compare Places", href: "/compare" },
  { label: "Cost Calculator", href: "/calculator/portugal" },
  { label: "Retirement Checklist", href: "/user/onboard" },
  { label: "All Destinations", href: "/explore/destinations" },
] as const;

const COMPANY_LINKS = [
  { label: "How It Works", href: "/" },
  { label: "Specialist Network", href: "/explore/specialists" },
  { label: "Start Your Plan", href: "/user/onboard" },
  { label: "Sign In", href: "/auth/login" },
] as const;

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="border-t border-brand-primary-dark/80 bg-brand-primary text-brand-surface"
    >
      <div className="mx-auto max-w-310 px-6 py-12 lg:px-8 lg:py-16">
        {/* Main Navigation Columns */}
        <div className="grid grid-cols-2 gap-8 pb-12 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Mission Column */}
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-4">
            <Wouter.Link href="/">
              <div className="inline-flex cursor-pointer items-center gap-1.5 text-brand-surface">
                <Lucide.Bird className="size-5 stroke-brand-primary-light" />
                <span className="text-xl font-semibold tracking-tight">
                  Retire<span className="text-brand-primary-light">Away</span>
                </span>
              </div>
            </Wouter.Link>

            <p className="max-w-sm text-sm leading-relaxed text-brand-surface/75">
              Organise, track and manage your retirement plan. Bringing destination
              research, financial clarity, and settlement guidance together in one
              calm workspace.
            </p>

            <div className="pt-1">
              <Wouter.Link href="/user/onboard">
                <span className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-brand-primary-light hover:text-white">
                  Start your retirement plan
                  <Lucide.ArrowRight className="size-3.5" />
                </span>
              </Wouter.Link>
            </div>
          </div>

          {/* Destinations Column */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-brand-surface uppercase">
              Explore Destinations
            </h4>
            <nav aria-label="Explore Destinations" className="mt-4">
              <ul className="flex flex-col gap-2.5 text-sm text-brand-surface/70">
                {FEATURED_COUNTRIES.map((country) => (
                  <li key={country.slug}>
                    <Wouter.Link href={`/explore/destinations/${country.slug}`}>
                      <span className="cursor-pointer transition-colors hover:text-white">
                        {country.name}
                      </span>
                    </Wouter.Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Wouter.Link href="/explore/destinations">
                    <span className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand-primary-light hover:underline">
                      View all 50+ countries
                      <Lucide.ChevronRight className="size-3" />
                    </span>
                  </Wouter.Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Planning Tools Column */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-brand-surface uppercase">
              Planning Tools
            </h4>
            <nav aria-label="Planning Tools" className="mt-4">
              <ul className="flex flex-col gap-2.5 text-sm text-brand-surface/70">
                {PLANNING_LINKS.map((link) => (
                  <li key={link.label}>
                    <Wouter.Link href={link.href}>
                      <span className="cursor-pointer transition-colors hover:text-white">
                        {link.label}
                      </span>
                    </Wouter.Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Company & Support Column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h4 className="text-xs font-semibold tracking-wider text-brand-surface uppercase">
              Company
            </h4>
            <nav aria-label="Company Links" className="mt-4">
              <ul className="flex flex-col gap-2.5 text-sm text-brand-surface/70">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Wouter.Link href={link.href}>
                      <span className="cursor-pointer transition-colors hover:text-white">
                        {link.label}
                      </span>
                    </Wouter.Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Regulatory Advisory & Bottom Bar */}
        <div className="border-t border-brand-surface/15 pt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-xs leading-relaxed text-brand-surface/65">
              RetireAway provides planning tools and educational guidance. It does
              not replace regulated financial, legal, tax or healthcare advice.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-brand-surface/60">
              <span>&copy; 2026 RetireAway. All rights reserved.</span>
              <span className="hover:text-brand-surface">Privacy Policy</span>
              <span className="hover:text-brand-surface">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
