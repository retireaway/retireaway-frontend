import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

export function Hero() {
  return (
    <section className="mx-auto max-w-310 px-6 py-6 lg:px-8 lg:py-8">
      {/* ========================================================================= */}
      {/* HERO SECTION BENTO GRID (HERO OVERVIEW + VERDICT + FULL-HEIGHT PLANNER)   */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 items-stretch gap-3.5 md:grid-cols-[1.46fr_1fr] lg:gap-4">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: 2-CARD TOP ROW (IMAGE + OVERVIEW) + MATCH VERDICT            */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-3.5 lg:gap-4">
          {/* TOP ROW SPLIT: Country Image (Left) + Overview Card (Right) */}
          <div className="grid flex-1 grow grid-cols-1 gap-3.5 sm:grid-cols-2 lg:gap-4">
            {/* SUB-CARD 1: Country Image Card with Flag, Uppercase Name, Chips with Dot Divider & Explore Button */}
            <div className="relative flex min-h-60 items-end justify-center overflow-hidden rounded-xl bg-neutral-200 pb-5 shadow-sm sm:min-h-0 sm:pb-6">
              {/* Background Cover Image */}
              <img
                src="/images/countries/portugal/portugal.webp"
                alt="Portugal"
                className="absolute inset-0 size-full object-cover object-center"
              />

              {/* Gradient: Mostly clear at top, smoothly darkening towards bottom */}
              <div className="absolute inset-0 bg-linear-to-b from-black/0 via-black/50 to-black/100" />

              {/* Lowered Content Stack */}
              <div className="relative z-10 flex w-full flex-col items-center gap-2.5 px-4 text-center">
                {/* FlagCDN Circular Flag (size-14 with solid white border) */}
                <div className="relative size-14 overflow-hidden rounded-full border-4 border-white shadow-xl">
                  <img
                    src="https://flagcdn.com/w80/pt.png"
                    srcSet="https://flagcdn.com/w160/pt.png 2x"
                    alt="Portugal flag"
                    className="absolute inset-0 size-full object-cover object-center"
                  />
                </div>

                <div className="flex flex-col items-center gap-1">
                  <h2 className="w-full text-2xl font-extrabold tracking-tighter text-white uppercase drop-shadow-lg sm:text-3xl lg:text-3xl">
                    Portugal
                  </h2>

                  {/* Solid Opaque White FactChips with Circle Dot Divider */}
                  <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-white drop-shadow-md">
                    <div className="flex items-center gap-0.5">
                      <span className="border-b border-white text-xs font-semibold text-white lg:text-sm">
                        Western Europe
                      </span>
                    </div>

                    <Lucide.CircleSmall className="size-2 fill-white stroke-white" />

                    <div className="flex items-center gap-0.5">
                      <span className="border-b border-white text-xs font-semibold text-white lg:text-sm">
                        Mediterranean
                      </span>
                    </div>
                  </div>
                </div>

                <p className="line-clamp-2 text-sm font-medium text-white/90">
                  Turning and tunring in the widening gyre the falcon cannot
                  hear the falconer. Things fall apart
                </p>

                {/* Full-width Rounded-full Explore Portugal Button in Brand Primary Light */}
                <div className="w-full pt-4">
                  <Wouter.Link
                    href="~/country/portugal"
                    className="block w-full"
                  >
                    <span className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary-light px-5 py-3 text-xs font-semibold tracking-wide text-brand-primary-dark shadow-md transition-all hover:bg-brand-primary-light/90 hover:shadow-lg sm:text-sm">
                      Explore Portugal
                      <Lucide.ArrowRight className="size-4" />
                    </span>
                  </Wouter.Link>
                </div>
              </div>
            </div>

            {/* SUB-CARD 2: Radar Chart + Core Metrics */}
            <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-brand-base/10 bg-white p-4.5 shadow-sm sm:p-5">
              {/* Radar Chart Expanded to Fill Space */}
              <div className="flex flex-1 grow items-center justify-center">
                <PortugalRadarChart />
              </div>

              {/* List UI Element (Core Metrics) */}
              <div className="flex flex-col divide-y divide-brand-base/10 border-t border-brand-base/10 pt-1">
                {/* Est. Monthly Cost */}
                <div className="flex items-center justify-between py-1.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-brand-text-muted">
                    <Lucide.Wallet className="size-3.5 text-brand-accent" />
                    Est. Living Cost
                  </span>
                  <span className="font-semibold text-brand-text">
                    ~$2,250 / mo
                  </span>
                </div>

                {/* English Usage */}
                <div className="flex items-center justify-between py-1.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-brand-text-muted">
                    <Lucide.Languages className="size-3.5 text-brand-accent" />
                    English
                  </span>
                  <span className="font-semibold text-brand-text">
                    Commonly Used
                  </span>
                </div>

                {/* Expat Community */}
                <div className="flex items-center justify-between py-1.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-brand-text-muted">
                    <Lucide.UsersRound className="size-3.5 text-brand-accent" />
                    Community
                  </span>
                  <span className="font-semibold text-brand-text">
                    Thriving Hub
                  </span>
                </div>

                {/* Top Hubs */}
                <div className="flex items-center justify-between py-1.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-brand-text-muted">
                    <Lucide.MapPin className="size-3.5 text-brand-accent" />
                    Top Hubs
                  </span>
                  <span className="font-semibold text-brand-text">
                    Lisbon, Porto, Algarve
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* BENTO CARD 2: "Why Portugal is perfect for you" Criteria Match Card */}
          <div className="flex shrink-0 flex-col gap-3 rounded-xl border border-brand-base/10 bg-white p-4.5 shadow-sm sm:p-5">
            {/* Header: Clear & Prominent Title + Subtitle + Match Score Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-brand-base/10 pb-3">
              <div className="flex flex-col gap-0.5">
                <h3 className="text-base font-bold tracking-tight text-brand-text sm:text-lg">
                  Why Portugal is perfect for you
                </h3>
                <span className="text-xs text-brand-text-muted">
                  Ranked #1 across 30+ destinations for your lifestyle
                  preferences
                </span>
              </div>

              {/* Match Score Badge */}
              <div className="flex items-center gap-2 rounded-lg border border-brand-primary/20 bg-brand-primary/5 px-3 py-1.5 shadow-xs">
                <span className="text-2xl font-extrabold tracking-tight text-brand-primary">
                  87
                </span>
                <div className="flex flex-col border-l border-brand-primary/20 pl-2 text-[10px] leading-tight">
                  <span className="font-bold text-brand-primary">
                    Match Score
                  </span>
                  <span className="text-brand-text-muted">6/6 Matched</span>
                </div>
              </div>
            </div>

            {/* 3-Column Criteria Grid (Reduced Gap & Vertical Padding) */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
              {/* 1. Budget */}
              <div className="flex flex-col gap-0.5 rounded-lg border border-brand-base/10 bg-brand-surface/60 px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-accent uppercase">
                  <Lucide.Wallet className="size-3.5" />
                  Budget
                </span>
                <span className="text-xs font-medium text-brand-text">
                  Fits your budget perfectly
                </span>
              </div>

              {/* 2. Healthcare */}
              <div className="flex flex-col gap-0.5 rounded-lg border border-brand-base/10 bg-brand-surface/60 px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-accent uppercase">
                  <Lucide.ShieldCheck className="size-3.5" />
                  Healthcare
                </span>
                <span className="text-xs font-medium text-brand-text">
                  High-quality, accessible care
                </span>
              </div>

              {/* 3. Climate */}
              <div className="flex flex-col gap-0.5 rounded-lg border border-brand-base/10 bg-brand-surface/60 px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-accent uppercase">
                  <Lucide.Sun className="size-3.5" />
                  Climate
                </span>
                <span className="text-xs font-medium text-brand-text">
                  Mediterranean sun
                </span>
              </div>

              {/* 4. Residency */}
              <div className="flex flex-col gap-0.5 rounded-lg border border-brand-base/10 bg-brand-surface/60 px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-accent uppercase">
                  <Lucide.FileCheck className="size-3.5" />
                  Residency
                </span>
                <span className="text-xs font-medium text-brand-text">
                  Clear D7 visa pathway
                </span>
              </div>

              {/* 5. Safety */}
              <div className="flex flex-col gap-0.5 rounded-lg border border-brand-base/10 bg-brand-surface/60 px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-accent uppercase">
                  <Lucide.Shield className="size-3.5" />
                  Safety
                </span>
                <span className="text-xs font-medium text-brand-text">
                  Ranked #7 safest worldwide
                </span>
              </div>

              {/* 6. Community */}
              <div className="flex flex-col gap-0.5 rounded-lg border border-brand-base/10 bg-brand-surface/60 px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-accent uppercase">
                  <Lucide.Users className="size-3.5" />
                  Community
                </span>
                <span className="text-xs font-medium text-brand-text">
                  Welcoming expat hubs
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: FULL-HEIGHT PLANNING ROADMAP CARD (~40.6% WIDTH)             */}
        {/* ========================================================================= */}
        <div className="flex flex-col justify-between rounded-xl border border-brand-base/15 bg-white p-5 shadow-xl lg:p-6">
          {/* Top: Feature Pitch & Stage Navigation */}
          <div className="flex flex-col gap-3.5">
            {/* Top Minimal Strip */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary">
                <Lucide.Sparkles className="size-3.5" />
                Personalized action plan
              </span>
              <span className="text-xs font-medium text-brand-text-muted">
                Get started free
              </span>
            </div>

            {/* Option C: Authoritative Headline & Subtext */}
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-semibold tracking-tight text-brand-text sm:text-3xl">
                Everything you need to relocate to Portugal,{" "}
                <span className="text-brand-primary">in order.</span>
              </h2>
              <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
                From checking your D7 visa eligibility to scouting trips and
                taxes—we map out every milestone so you never miss a deadline.
              </p>
            </div>

            {/* Single Clean Stage Header + Progress Bar */}
            <div className="flex flex-col gap-2.5 pt-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-tight text-brand-text">
                  Your Portugal Plan
                </span>
                <span className="text-xs font-medium text-brand-text-muted">
                  7 Milestones
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                <span className="h-1.5 rounded-sm bg-brand-primary" />
                <span className="h-1.5 rounded-sm bg-brand-base/10" />
                <span className="h-1.5 rounded-sm bg-brand-base/10" />
                <span className="h-1.5 rounded-sm bg-brand-base/10" />
                <span className="h-1.5 rounded-sm bg-brand-base/10" />
              </div>
            </div>
          </div>

          {/* Center: Live Roadmap Milestones */}
          <div className="flex flex-col gap-2.5 py-3.5">
            {/* Rich Task List */}
            <div className="flex flex-col divide-y divide-brand-base/5 rounded-xl border border-brand-base/10 bg-brand-surface/60 p-1.5">
              {/* Task 1 */}
              <div className="flex items-start gap-2.5 p-2">
                <div className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-surface">
                  <Lucide.Check className="size-2.5" />
                </div>
                <div className="flex min-w-0 grow flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-brand-text">
                      1. Set budget & income picture
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold text-brand-primary">
                      Completed
                    </span>
                  </div>
                  <span className="text-[11px] text-brand-text-muted">
                    Income meets Portugal's ~€920/mo minimum threshold.
                  </span>
                </div>
              </div>

              {/* Task 2 */}
              <div className="flex items-start gap-2.5 p-2">
                <div className="mt-0.5 size-4.5 shrink-0 rounded-full border-2 border-brand-primary" />
                <div className="flex min-w-0 grow flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-brand-text">
                      2. Confirm D7 visa eligibility
                    </span>
                    <span className="py-0.2 shrink-0 rounded bg-brand-accent/10 px-1.5 text-[9px] font-semibold text-brand-accent">
                      Critical
                    </span>
                  </div>
                  <span className="text-[11px] text-brand-text-muted">
                    Verify passive income proofs & required savings buffer.
                  </span>
                </div>
              </div>

              {/* Task 3 */}
              <div className="flex items-start gap-2.5 p-2">
                <div className="mt-0.5 size-4.5 shrink-0 rounded-full border-2 border-brand-base/30" />
                <div className="flex min-w-0 grow flex-col">
                  <span className="truncate text-xs font-medium text-brand-text">
                    3. Plan and book a scouting trip
                  </span>
                  <span className="py-0.2 shrink-0 rounded bg-brand-base/10 px-1.5 text-[9px] font-medium text-brand-text-muted">
                    Best: Sep–Oct
                  </span>
                </div>
                <span className="text-[11px] text-brand-text-muted">
                  1–3 weeks exploring Silver Coast and Algarve hubs.
                </span>
              </div>

              {/* Task 4 (With Vetted Specialist Link) */}
              <div className="flex items-start gap-2.5 p-2">
                <div className="mt-0.5 size-4.5 shrink-0 rounded-full border-2 border-brand-base/30" />
                <div className="flex min-w-0 grow flex-col">
                  <span className="truncate text-xs font-medium text-brand-text">
                    4. Consult cross-border tax specialist
                  </span>
                  <span className="py-0.2 shrink-0 rounded bg-brand-primary/10 px-1.5 text-[9px] font-semibold text-brand-primary">
                    Partner
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-brand-text-muted">
                  <span>Partner available:</span>
                  <span className="font-semibold text-brand-text">
                    FRESH Portugal
                  </span>
                </div>
              </div>

              {/* Task 5 */}
              <div className="flex items-start gap-2.5 p-2">
                <div className="mt-0.5 size-4.5 shrink-0 rounded-full border-2 border-brand-base/30" />
                <div className="flex min-w-0 grow flex-col">
                  <span className="truncate text-xs font-medium text-brand-text">
                    5. Gather proof-of-income & apostilles
                  </span>
                  <span className="shrink-0 text-[10px] text-brand-text-lighter">
                    60-day window
                  </span>
                  <span className="text-[11px] text-brand-text-muted">
                    Bank statements, criminal background & pension letters.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA Block pointing to ~/planning/portugal */}
          <div className="mt-auto flex flex-col gap-2.5 border-t border-brand-base/10 pt-4">
            <Wouter.Link href="~/planning/portugal" className="w-full">
              <span className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand-primary px-8 py-4 text-base font-bold text-brand-surface shadow-[0_12px_26px_-14px_rgba(28,59,48,0.8)] transition-all hover:bg-brand-primary-dark hover:shadow-lg">
                Start Planning for Portugal
                <Lucide.MoveRight className="size-5" />
              </span>
            </Wouter.Link>

            <div className="flex items-center justify-center gap-1 text-[11px] text-brand-text-muted">
              <Lucide.Lock className="size-3 text-brand-primary" />
              <span>Create a free account to save & track roadmap</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

{
  /* Ratings Radar Chart Component expanded to fill available height */
}
function PortugalRadarChart() {
  const data = {
    labels: ["Cost", "Health", "Safety", "Stability", "Visa", "Tax"],
    datasets: [
      {
        label: "Portugal",
        // B=3, B=3, B=3, B=3, B=3, C=2
        data: [3, 3, 3, 3, 3, 2],
        backgroundColor: "rgba(28, 59, 48, 0.18)",
        borderColor: "#1c3b30",
        borderWidth: 1.5,
        pointBackgroundColor: "#1c3b30",
        pointBorderColor: "#fff",
        pointBorderWidth: 1,
        pointRadius: 3,
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "#1c3b30",
      },
    ],
  };

  const options = {
    layout: {
      padding: {
        top: 6,
        bottom: 6,
        left: 8,
        right: 8,
      },
    },
    scales: {
      r: {
        angleLines: {
          display: true,
          color: "rgba(0, 0, 0, 0.08)",
        },
        grid: {
          color: "rgba(0, 0, 0, 0.06)",
        },
        suggestedMin: 0,
        suggestedMax: 4,
        ticks: {
          stepSize: 1,
          callback(value: number | string) {
            switch (Number(value)) {
              case 4:
                return "A";
              case 3:
                return "B";
              case 2:
                return "C";
              case 1:
                return "D";
              default:
                return "";
            }
          },
          showLabelBackdrop: false,
          font: {
            size: 9,
            weight: "bold" as const,
          },
          color: "#999",
        },
        pointLabels: {
          font: {
            size: 11,
            weight: "600" as const,
          },
          color: "#4a453e",
          padding: 3,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label(context: { dataset: { label: string }; raw: unknown }) {
            const value = context.raw as number;
            const grades = ["", "D", "C", "B", "A"];
            return `${context.dataset.label}: Grade ${grades[value]}`;
          },
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="flex h-56 w-full items-center justify-center sm:h-64">
      <Radar data={data} options={options} />
    </div>
  );
}
