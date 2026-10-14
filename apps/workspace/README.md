# PRODUCT.md — RetireAway: Bangkok Edition (MVP)

**Spec Path:** `specs/retireaway-bangkok-mvp/PRODUCT.md`

**Document Version:** 1.0

**Language Standard:** ASD-STE100 (Simplified Technical English — STE-flavored mode)

---

## 1. Summary & Executive Overview

### 1.1 Summary

RetireAway (Bangkok Edition) is a single-page retirement planning application that guides users through the process of retiring in Bangkok, Thailand. The application presents a dataset of at least 50 chronological tasks across four sequential planning stages. It pairs each task with verified service vendors, a checklist workspace, and a 12-month Gantt timeline view.

### 1.2 Problem Statement

Retirement planning is fragmented across separate spreadsheets, saved browser tabs, sticky notes, and disconnected financial tools. Users feel uncertain about what steps they completed and what legal, financial, or logistical tasks remain.

### 1.3 Proposed Solution

RetireAway consolidates destination research, financial milestones, visa compliance, and local settlement into one workspace. The application provides a task checklist, a chronological timeline view, and contextual vendor recommendations for every step of a Bangkok relocation.

### 1.4 Measurable Success Criteria (MVP KPIs)

- **Dataset Completeness:** The application loads a minimum of 50 validated task records across the 4 stages at startup.

- **Interaction Latency:** Stage filtering, view switching, and detail drawer rendering complete in under 50 milliseconds on a standard desktop browser.
- **State Persistence:** 100% of task completion changes persist across browser page reloads via `localStorage`.
- **Accessibility Compliance:** All interactive controls and color combinations meet WCAG 2.1 Level AA contrast thresholds (`>= 4.5:1` for normal text).

---

## 2. Figma & Visual Design Tokens

**Figma:** none provided.

The user interface uses the RetireAway design tokens defined in `PLANNER.md`:

| Token Name              | Value                       | UI Application                                                                    |
| ----------------------- | --------------------------- | --------------------------------------------------------------------------------- |
| `--font-sans`           | `"Poppins", sans-serif`<br> | Primary font family for all headings, body text, and controls.                    |
| `--color-surface`       | `#f8f5ef`<br>               | Primary application background canvas.                                            |
| `--color-surface-light` | `#fffdf9`<br>               | Background for task cards, the stage sidebar, and the detail drawer.              |
| `--color-base`          | `#14120f`<br>               | High-contrast structural borders and dark footer elements.                        |
| `--color-primary`       | `#1c3b30`<br>               | Active stage indicator, primary progress fill, and incomplete timeline bars.      |
| `--color-primary-dark`  | `#132a21`<br>               | Hover state for primary buttons and active navigation headers.                    |
| `--color-primary-light` | `#9cc4aa`<br>               | Completed task badges, completed timeline bars, and stage progress accents.       |
| `--color-text`          | `#221e18`<br>               | Primary body text and task titles.                                                |
| `--color-text-muted`    | `#5e574e`<br>               | Task summaries and vendor overview descriptions.                                  |
| `--color-text-light`    | `#7c7267`<br>               | Timeline date labels and duration metadata.                                       |
| `--color-text-lighter`  | `#8a8177`<br>               | Disabled text and completed task strikethrough text.                              |
| `--color-accent`        | `#b4442e`<br>               | Vendor call-to-action buttons, selected timeline bar outline, and landing marker. |

---

## 3. User Experience, Personas & Scope

### 3.1 User Personas

- **Active Pre-Retirees & Planners:** Individuals and couples aged 50 and older who prepare for retirement over the next 1 to 5 years.

- **Relocators & Expatriates:** Users who plan an international move to Bangkok and require multi-stage visa, healthcare, tax, and housing coordination.

- **Professional Partners & Advisors:** Immigration specialists, tax advisors, and local relocation vendors who assist users with specific tasks.

### 3.2 User Stories & Acceptance Criteria

- **Story 1 (Stage Navigation):** As a user, I want to filter my tasks by the four retirement stages so that I focus on my current relocation phase.

- **Acceptance Criteria:**
- The stage sidebar lists `01 Choose Your Place`, `02 Plan Your Finances`, `03 Get Ready`, and `04 Retire & Settle In`, plus an `All Stages` option.

- Each stage item displays the completed task count and total task count for that stage (for example, `3/13 Done`).
- Clicking a stage updates the center workspace within 50ms to show only tasks matching that `stage` identifier.

- **Story 2 (Task Inspection & Vendor Discovery):** As a user, I want to inspect a task and view matching vendors so that I know the exact rule and which service provider can help me complete it.

- **Acceptance Criteria:**
- Clicking any task row or timeline bar opens the detail drawer on the right side of the viewport.
- The detail drawer displays the task `title`, `stage`, `timeline.duration`, `timeline.commence`, `timeline.conclude`, `summary`, and full `description`.
- The detail drawer renders one card per vendor in the task `vendors` array, displaying `name`, `category`, `overview`, `fit`, and an external link to `url`.

- **Story 3 (Progress Tracking):** As a user, I want to mark tasks as complete so that I can measure my overall readiness for moving to Bangkok.

- **Acceptance Criteria:**
- Checking or unchecking a task updates the top readiness progress bar percentage immediately.
- Checking or unchecking a task updates the parent stage counter in the stage sidebar immediately.
- The application writes the updated completion map to `localStorage` on every state change.

- **Story 4 (Timeline Visualization):** As a user, I want to switch between a checklist view and a 12-month timeline view so that I can see how task durations overlap across the year.
- **Acceptance Criteria:**
- The workspace header provides a toggle between `Checklist View` and `Timeline View`.
- `Timeline View` plots each task as a horizontal bar positioned according to `timeline.commence` and `timeline.conclude` across a 12-month horizontal axis (`2027-01-01` to `2027-12-31`).
- Clicking a timeline bar selects the task and opens the detail drawer with the same behavior as clicking a task in `Checklist View`.

### 3.3 Goals & Non-Goals

**Goals:**

- Deliver a self-contained, single-file HTML/CSS/JS prototype containing at least 50 researched Bangkok retirement tasks across 4 stages.

- Provide synchronized task state across the header progress bar, stage sidebar, checklist view, timeline view, and detail drawer.
- Present clear vendor cards that explain who each vendor is (`overview`) and how the vendor solves the specific task (`fit`).

**Non-Goals (Out of Scope for MVP):**

- Multi-destination side-by-side comparison engines (the MVP locks the destination to Bangkok, Thailand).
- Live bank account or brokerage API integrations.
- User authentication, backend databases, or multi-user cloud synchronization.
- In-app payment processing or direct booking checkouts with third-party vendors.

---

## 4. Behavior (Testable Invariants)

### 4.1 Application Initialization & Layout

1. The application renders as a single-page three-column layout below a fixed top header bar:

- **Top Header Bar:** Displays the application title (`RetireAway`), active plan badge (`Bangkok, Thailand`), overall readiness progress bar, completion count (`X of Y Tasks Completed`), and target move date badge (`Nov 1, 2027`).

- **Left Stage Sidebar:** Displays an `All Stages` overview button followed by the 4 sequential stages defined in `PLANNER.md`.

- **Center Workspace:** Displays the view switcher (`Checklist View` vs. `Timeline View`), search input, completion filter pills (`All`, `Incomplete`, `Completed`), and the active task view.
- **Right Detail Drawer:** Displays full details and vendor cards for the currently selected task.

2. At startup, the application loads the seed dataset of at least 50 task records and checks `window.localStorage` under the key `retireaway_bangkok_completed_v1`.

- If valid JSON completion data exists in `localStorage`, the application merges the saved boolean state onto the seed tasks by matching `task.id`.
- If `localStorage` is empty, inaccessible, or contains malformed JSON, the application initializes with the default `completed` boolean defined on each seed task and logs no unhandled errors.

3. At startup, the application defaults to:

- Active stage filter: `stage-01` (`01 Choose Your Place`).

- Active workspace mode: `Checklist View`.
- Active status filter: `All`.
- Active search query: empty string (`""`).
- Selected task in detail drawer: the first task in `stage-01` (`task-101`).

### 4.2 The 4-Stage Framework

4. Every task record belongs to exactly one of the four stages from `PLANNER.md`:

- `stage-01`: **01 Choose Your Place** — Research locations, run compatibility checks, compare options, and plan preview visits.

- `stage-02`: **02 Plan Your Finances** — Organise pensions, investments, savings, income sources, and financial targets.

- `stage-03`: **03 Get Ready** — Coordinate logistics: housing, healthcare, banking, insurance, and visa/residency requirements.

- `stage-04`: **04 Retire & Settle In** — Execute the transition: manage relocation, set up essential local services, and sustain long-term plans.

5. Each stage button in the stage sidebar displays:

- The two-digit stage number (`01` through `04`).

- The stage name.

- A completion counter in the format `[completedCount]/[totalStageTasks] Done`.
- A mini progress bar filled proportionally to `completedCount / totalStageTasks`.

6. When the user clicks a stage button in the stage sidebar:

- That stage button receives the active visual style (`--color-primary` `#1c3b30` background with `--color-surface-light` `#fffdf9` text).

- The center workspace updates to show only tasks assigned to that stage (in both `Checklist View` and `Timeline View`).
- If the currently selected task in the detail drawer does not belong to the newly selected stage, the application automatically selects the first visible task in the newly selected stage.

7. When the user clicks `All Stages` in the stage sidebar:

- The center workspace displays tasks from all four stages grouped under sticky stage section headers.

### 4.3 Search & Status Filtering

8. The workspace toolbar contains a text search input and three status filter buttons (`All`, `Incomplete`, `Completed`).
9. Typing into the search input filters visible tasks in real time (case-insensitive substring match) across both `Checklist View` and `Timeline View`. A task matches if the query string appears in any of the following fields:

- `task.title`
- `task.summary`
- `task.description`
- `task.vendors[].name`
- `task.vendors[].category`

10. Selecting a status filter button (`All`, `Incomplete`, `Completed`) combines with the active stage filter and search query using logical `AND`.
11. **Empty Filter State:** When the combination of stage filter, status filter, and search query yields zero matching tasks:

- The center workspace displays a clear empty state message: `"No tasks match your current filters."`
- The empty state includes a `"Reset Filters"` button. Clicking `"Reset Filters"` clears the search query and resets the status filter to `All`.

### 4.4 Center Workspace — Mode 1: Checklist View

12. When `Checklist View` is active, each matching task renders as an interactive card row containing:

- A checkbox input bound to `task.completed`.
- The task `title` in bold `--color-text` (`#221e18`). When `task.completed` is `true`, the title renders with a line-through style and `--color-text-lighter` (`#8a8177`) color.

- The short `summary` text directly below the title in `--color-text-muted` (`#5e574e`).

- Metadata badges showing `timeline.duration`, the date range (`timeline.commence` to `timeline.conclude`), and the count of attached vendors (`X Partners`).

13. Clicking the checkbox on a task row toggles `task.completed` without changing which task is open in the detail drawer (event propagation stops at the checkbox).
14. Clicking anywhere else on a task row selects that task, highlights the row border with `--color-primary` (`#1c3b30`), and populates the detail drawer with that task's data.

### 4.5 Center Workspace — Mode 2: Timeline View

15. When `Timeline View` is active, the center workspace renders a horizontal Gantt schedule spanning the 12 months of calendar year 2027 (`Jan 2027` through `Dec 2027`, 365 days total).
16. The top of the timeline displays a sticky header row with 12 month columns (`JAN`, `FEB`, `MAR`, `APR`, `MAY`, `JUN`, `JUL`, `AUG`, `SEP`, `OCT`, `NOV`, `DEC`).
17. A vertical dashed marker line in `--color-accent` (`#b4442e`) renders at `2027-11-01` labeled `"Bangkok Arrival (Nov 1)"`, visually separating pre-arrival preparation (`stage-01` through `stage-03`) from in-country settlement (`stage-04`).

18. Each visible task renders as a timeline row containing:

- **Left Label Column:** A compact checkbox and the truncated `task.title`.
- **Right Gantt Track:** A horizontal bar whose left offset (`left %`) and width (`width %`) are calculated from `timeline.commence` and `timeline.conclude` relative to the 365-day year:
- `startDayOfYear = dayIndex(timeline.commence)` (clamped between `0` and `365`).
- `endDayOfYear = dayIndex(timeline.conclude)` (clamped between `startDayOfYear + 1` and `365`).
- `leftPercent = (startDayOfYear / 365) * 100`.
- `widthPercent = Math.max(1.5, ((endDayOfYear - startDayOfYear) / 365) * 100)`.

19. Timeline bar visual states:

- **Incomplete task:** Solid `--color-primary` (`#1c3b30`) bar.

- **Completed task:** Solid `--color-primary-light` (`#9cc4aa`) bar with a checkmark prefix.

- **Currently selected task:** Highlighted with a `2px solid` `--color-accent` (`#b4442e`) ring and elevated shadow.

20. Clicking a timeline row or its Gantt bar selects the task and updates the right detail drawer.

### 4.6 Right Detail Drawer & Vendor Cards

21. The detail drawer displays the complete specification of the currently selected task:

- **Header:** Stage badge (`stage-01` to `stage-04`), task slug badge (`task.slug`), and a primary `"Mark as Complete"` / `"Completed ✓"` toggle button.
- **Title & Summary:** Full `task.title` and `task.summary`.
- **Timeline Box:** Displays three explicit fields from `task.timeline`:
- **Commence:** Formatted human date (`timeline.commence`).
- **Conclude:** Formatted human date (`timeline.conclude`).
- **Duration:** `timeline.duration`.

- **Full Requirement Description:** Renders `task.description` in readable body paragraphs.

22. Below the task description, the detail drawer renders the **Verified Vendors & Partners** section:

- For each vendor in `task.vendors`, the drawer renders a structured card with a `--color-surface` (`#f8f5ef`) background:
- **Vendor Name & Category Badge:** `vendor.name` and `vendor.category`.
- **Vendor Overview:** Label `"Overview:"` followed by `vendor.overview`.
- **Task Fit:** Label `"How They Fit This Task:"` followed by `vendor.fit`, highlighted with a left accent border in `--color-primary` (`#1c3b30`).

- **Platform Link:** An external anchor button (`target="_blank" rel="noopener noreferrer"`) styled in `--color-accent` (`#b4442e`) linking to `vendor.url`.

- **Empty Vendor State:** If `task.vendors` is an empty array (`[]`), the section renders a muted notice: `"Self-guided task — no third-party vendor required."`

### 4.7 Progress Calculation & Reset Invariants

23. Overall readiness percentage in the top header is calculated as `Math.round((totalCompletedTasks / totalTasksCount) * 100)`.
24. Every change to a task's `completed` status updates four surfaces simultaneously in the same render frame:

- The top header readiness percentage and progress bar width.
- The stage sidebar counter and stage mini progress bar.
- The task row or timeline bar visual state in the center workspace.
- The `"Mark as Complete"` button state inside the detail drawer.

25. The header provides a `"Reset Demo Progress"` control that restores all tasks to their initial completion state and clears the `localStorage` override after user confirmation.

### 4.8 Keyboard, Focus & Responsive Expectations

26. All interactive elements (stage buttons, view toggles, checkboxes, task rows, timeline bars, and vendor links) are reachable via `Tab` navigation and show a visible focus outline (`2px solid #b4442e`).

27. Pressing `Enter` or `Space` on a focused task row or timeline bar opens that task in the detail drawer.
28. On viewports narrower than `1024px`, the right detail drawer renders as a slide-over modal overlay with a close (`✕`) button and `Escape` key dismissal so the center workspace remains usable on tablets and smaller screens.

---

## 5. Technical Specifications & Data Schema

### 5.1 Architecture Overview

- **Application Type:** Client-side Single-Page Application (SPA) delivered as a single self-contained `.html` file for the MVP prototype.
- **Styling Engine:** CSS Custom Properties mapped directly to the RetireAway branding palette, paired with utility layout classes and Google Fonts (`Poppins`).

- **State Management:** In-memory JavaScript state object synchronized with `window.localStorage`.

### 5.2 Normative Data Contracts (`Stage`, `Task`, `Timeline`, `Vendor`)

All seed data and runtime task consumers must adhere to the following TypeScript/JSON schema definitions:

```typescript
interface Stage {
  id: "stage-01" | "stage-02" | "stage-03" | "stage-04";
  number: "01" | "02" | "03" | "04";
  name: string;
  description: string;
}

interface Timeline {
  duration: string; // Human-readable duration, e.g., "2 weeks"
  commence: string; // ISO-8601 date string (YYYY-MM-DD), e.g., "2027-07-01"
  conclude: string; // ISO-8601 date string (YYYY-MM-DD), e.g., "2027-07-08"
}

interface Vendor {
  id: string; // Unique vendor identifier, e.g., "vendor-pacific-cross"
  name: string; // Display name of the vendor
  category: string; // Service category badge, e.g., "Expat Medical Insurance"
  overview: string; // General overview of who the vendor is
  fit: string; // How the vendor fits in with and solves this specific task
  url: string; // Absolute HTTPS URL to the vendor platform
}

interface Task {
  id: string; // Unique task ID, e.g., "task-301"
  stage: "stage-01" | "stage-02" | "stage-03" | "stage-04";
  slug: string; // URL-safe kebab-case slug
  title: string; // Action-oriented task heading
  summary: string; // 1-sentence preview summary for list cards
  description: string; // Detailed requirement and compliance guide for the drawer
  completed: boolean; // Completion state
  timeline: Timeline; // Nested timeline record
  vendors: Vendor[]; // Zero or more recommended vendors for this task
}
```

### 5.3 Example Canonical Task Record

```json
{
  "id": "task-302",
  "stage": "stage-03",
  "slug": "secure-tgia-thai-health-insurance",
  "title": "Secure TGIA-Approved Thai Health Insurance",
  "summary": "Purchase a mandatory $100,000 USD medical policy with an Embassy-ready Foreign Insurance Certificate.",
  "description": "Applicants for the Non-Immigrant O-A retirement visa must hold health insurance covering at least 3,000,000 THB ($100,000 USD) for medical treatment, including inpatient and outpatient care. The insurer must issue a Thai General Insurance Association (TGIA) Foreign Insurance Certificate. Standard travel insurance policies do not satisfy Thai Embassy rules.",
  "completed": false,
  "timeline": {
    "duration": "1 week",
    "commence": "2027-07-08",
    "conclude": "2027-07-15"
  },
  "vendors": [
    {
      "id": "vendor-pacific-cross",
      "name": "Pacific Cross Health Insurance",
      "category": "Thai Medical Insurer",
      "overview": "Thailand-based health insurance provider specializing in expat and retiree medical policies up to age 80.",
      "fit": "Connects directly to the TGIA system and issues the mandatory Foreign Insurance Certificate within 24 hours of purchase.",
      "url": "https://www.pacificcrosshealth.com"
    },
    {
      "id": "vendor-axa-thailand",
      "name": "AXA SmartCare Executive",
      "category": "International Insurer",
      "overview": "Global insurance carrier with a licensed Thai subsidiary and direct-billing agreements across Bangkok private hospitals.",
      "fit": "Provides O-A and O-X retirement visa compliant plans and generates official Embassy insurance certificates online.",
      "url": "https://www.axa.co.th"
    }
  ]
}
```

---

## 6. Seed Dataset Specification (52 Tasks Across 4 Stages)

The MVP implementation must include all **52 tasks** listed below across the 2027 calendar year:

### Stage 01: Choose Your Place (13 Tasks — Jan to Mar 2027)

1. `task-101` (`compare-bangkok-cost-of-living`): Compare Bangkok Cost of Living Against Home City (`2027-01-01` → `2027-01-10`, `10 days`) — Vendors: **Numbeo**, **Expatistan**
2. `task-102` (`assess-climate-air-quality-seasonality`): Assess Climate, Monsoon, and PM2.5 Air Quality Seasonality (`2027-01-08` → `2027-01-15`, `1 week`) — Vendors: **IQAir AirVisual**
3. `task-103` (`evaluate-bangkok-private-hospital-network`): Evaluate Bangkok Private Hospital Network & Healthcare Access (`2027-01-12` → `2027-01-22`, `10 days`) — Vendors: **Bumrungrad International**, **Samitivej Hospital**
4. `task-104` (`compare-bangkok-expat-neighborhoods`): Compare Core Expat Neighborhoods (Sukhumvit, Sathorn, Ari, Riverside) (`2027-01-18` → `2027-01-31`, `2 weeks`) — Vendors: **PropertyScout**, **FazWaz**
5. `task-105` (`audit-bts-mrt-transit-walkability`): Audit BTS Skytrain and MRT Subway Accessibility (`2027-01-25` → `2027-02-02`, `1 week`) — Vendors: **ViaBus Bangkok**, **BTS Skytrain**
6. `task-106` (`book-preview-visit-flights`): Book Scouting Trip Flights to Suvarnabhumi Airport (BKK) (`2027-02-01` → `2027-02-07`, `1 week`) — Vendors: **Skyscanner**, **Thai Airways**
7. `task-107` (`reserve-30-day-serviced-apartment`): Reserve a 30-Day Serviced Apartment for Preview Stay (`2027-02-05` → `2027-02-14`, `10 days`) — Vendors: **Agoda**, **Centre Point Serviced Apartments**
8. `task-108` (`setup-thailand-esim-and-ride-apps`): Activate Thailand Tourist eSIM and Local Ride-Hailing Apps (`2027-02-25` → `2027-03-01`, `4 days`) — Vendors: **AIS Tourist eSIM**, **Grab Superapp**
9. `task-109` (`execute-neighborhood-walking-audits`): Execute Daytime and Evening Neighborhood Walking Audits (`2027-03-01` → `2027-03-14`, `2 weeks`) — Vendors: **Expats in Bangkok Community**
10. `task-110` (`tour-sample-condo-buildings`): Tour 5 Sample Condominium Buildings with a Local Agent (`2027-03-10` → `2027-03-20`, `10 days`) — Vendors: **PropertyScout**, **Hipflat**
11. `task-111` (`visit-expat-clubs-social-groups`): Visit Expat Social Clubs and Retiree Networking Groups (`2027-03-15` → `2027-03-24`, `10 days`) — Vendors: **The British Club Bangkok**, **Internations Bangkok**
12. `task-112` (`test-local-grocery-and-imported-food-markets`): Price-Check Local Supermarkets and Imported Food Stores (`2027-03-20` → `2027-03-27`, `1 week`) — Vendors: **Villa Market**, **Tops Fine Food**
13. `task-113` (`confirm-bangkok-destination-decision`): Finalize Destination Decision and Select Target Bangkok District (`2027-03-25` → `2027-03-31`, `1 week`) — Vendors: **RetireAway Advisory**

### Stage 02: Plan Your Finances (13 Tasks — Apr to Jun 2027)

14. `task-201` (`select-visa-financial-qualification-route`): Select Visa Financial Route (800k THB Deposit vs. 65k THB Monthly Income) (`2027-04-01` → `2027-04-08`, `1 week`) — Vendors: **Siam Legal International**
15. `task-202` (`earmark-800k-thb-retirement-visa-fund`): Earmark and Ring-Fence the 800,000 THB Visa Capital (`2027-04-08` → `2027-04-28`, `3 weeks`) — Vendors: **Wise**
16. `task-203` (`open-multi-currency-thb-transfer-account`): Open a Multi-Currency Account for Low-Fee THB Transfers (`2027-04-15` → `2027-04-22`, `1 week`) — Vendors: **Wise**, **OFX**
17. `task-204` (`consult-thai-foreign-sourced-income-tax`): Complete a Thai Tax Residency & Foreign Income Assessment (`2027-04-20` → `2027-05-05`, `2 weeks`) — Vendors: **Expat Tax Thailand**, **Sherrings Bangkok**
18. `task-205` (`review-double-taxation-agreement`): Review Home-Country Double Taxation Agreement (DTA) Rules (`2027-05-01` → `2027-05-14`, `2 weeks`) — Vendors: **Expat Tax Thailand**
19. `task-206` (`audit-pension-and-social-security-direct-deposit`): Verify Overseas Direct Deposit Rules for State and Private Pensions (`2027-05-08` → `2027-05-22`, `2 weeks`) — Vendors: **Charles Schwab International**, **Interactive Brokers**
20. `task-207` (`build-10-year-bangkok-inflation-budget`): Build a 10-Year THB Retirement Cashflow & Healthcare Inflation Budget (`2027-05-15` → `2027-05-25`, `10 days`) — Vendors: **RetireAway Financial Planner**

21. `task-208` (`secure-zero-fx-fee-backup-credit-cards`): Obtain Two No-Foreign-Transaction-Fee Backup Credit and Debit Cards (`2027-05-20` → `2027-06-05`, `2 weeks`) — Vendors: **Charles Schwab Bank**, **Revolut**
22. `task-209` (`liquidate-or-lease-home-country-vehicles-property`): Liquidate Home-Country Vehicles and Finalize Home Property Plan (`2027-05-25` → `2027-06-25`, `4 weeks`) — Vendors: **Sotheby's International Realty**
23. `task-210` (`update-cross-border-wills-and-beneficiaries`): Draft Separate Home-Country and Thai Last Wills & Testaments (`2027-06-01` → `2027-06-18`, `2.5 weeks`) — Vendors: **Siam Legal International**, **Tilleke & Gibbins**
24. `task-211` (`configure-automated-thb-exchange-rate-alerts`): Set Up Automated Currency Rate Alerts and Forward Contracts (`2027-06-10` → `2027-06-15`, `5 days`) — Vendors: **XE Money Transfer**, **Wise**
25. `task-212` (`establish-emergency-repatriation-reserve`): Establish a Dedicated $10,000 USD Emergency Reserve Fund (`2027-06-15` → `2027-06-25`, `10 days`) — Vendors: **Vanguard**
26. `task-213` (`obtain-certified-bank-proof-of-funds-statements`): Request Certified 6-Month Bank Statements for Visa Submission (`2027-06-22` → `2027-06-30`, `1 week`) — Vendors: **Home Bank Concierge**

### Stage 03: Get Ready (14 Tasks — Jul to Oct 2027)

27. `task-301` (`verify-passport-validity-18-months`): Verify Passport Has At Least 18 Months Remaining Validity (`2027-07-01` → `2027-07-07`, `1 week`) — Vendors: **RushMyPassport**
28. `task-302` (`secure-tgia-thai-health-insurance`): Secure TGIA-Approved Thai Health Insurance ($100k USD Cover) (`2027-07-08` → `2027-07-18`, `10 days`) — Vendors: **Pacific Cross Health Insurance**, **AXA Thailand**
29. `task-303` (`apply-national-criminal-record-check`): Obtain National Police Clearance / Criminal Background Check (`2027-07-15` → `2027-08-12`, `4 weeks`) — Vendors: **Accurate Biometrics**, **Siam Legal International**
30. `task-304` (`complete-medical-certificate-exam`): Complete Medical Examination & Notarized Thai Medical Form (`2027-08-01` → `2027-08-14`, `2 weeks`) — Vendors: **Passport Health**
31. `task-305` (`apostille-and-legalize-visa-documents`): Notarize and Legalize Police & Medical Certificates (`2027-08-12` → `2027-08-26`, `2 weeks`) — Vendors: **One Source Process**, **Siam Legal International**
32. `task-306` (`submit-non-immigrant-oa-evisa`): Submit Non-Immigrant O-A e-Visa Application (`2027-08-25` → `2027-09-22`, `4 weeks`) — Vendors: **Thai Official e-Visa Portal**, **Thai Visa Centre**
33. `task-307` (`apply-thai-fda-permit-prescription-meds`): Obtain 90-Day Prescription Supply & Thai FDA Medication Permit (`2027-09-01` → `2027-09-18`, `2.5 weeks`) — Vendors: **Thai FDA Narcotics Control Division**
34. `task-308` (`obtain-international-driving-permit`): Obtain a 1949 Convention International Driving Permit (IDP) (`2027-09-10` → `2027-09-17`, `1 week`) — Vendors: **AAA / AA Driving Services**
35. `task-309` (`downsize-and-book-modular-shipping`): Downsize Household Goods and Book Modular Freight (`2027-09-15` → `2027-10-15`, `4 weeks`) — Vendors: **Seven Seas Worldwide**, **Santa Fe Relocation**
36. `task-310` (`complete-pet-rabies-titer-and-microchip`): Complete Pet ISO Microchipping and Rabies Vaccination Protocol (`2027-09-10` → `2027-10-05`, `3.5 weeks`) — Vendors: **Relo4Paws Bangkok**
37. `task-311` (`secure-suvarnabhumi-pet-import-permit`): Obtain Suvarnabhumi Airport Animal Quarantine Import Permit (`2027-10-05` → `2027-10-20`, `2 weeks`) — Vendors: **Relo4Paws Bangkok**, **Thai DLD Quarantine**
38. `task-312` (`port-home-number-to-cloud-voip-for-2fa`): Port Home Mobile Number to Cloud VoIP for Bank 2FA SMS Codes (`2027-10-10` → `2027-10-18`, `1 week`) — Vendors: **Tello Mobile**, **Google Voice**
39. `task-313` (`notify-home-banks-and-set-mail-forwarding`): Set Up Digital Mail Scanning and Travel Notices (`2027-10-15` → `2027-10-24`, `10 days`) — Vendors: **Traveling Mailbox**, **Anytime Mailbox**
40. `task-314` (`book-one-way-relocation-flight-and-arrival-fast-track`): Book Relocation Flight and Suvarnabhumi VIP Fast-Track Arrival (`2027-10-20` → `2027-10-31`, `11 days`) — Vendors: **Bangkok Flight Services (BFS) Fast Track**

### Stage 04: Retire & Settle In (12 Tasks — Nov to Dec 2027)

41. `task-401` (`clear-suvarnabhumi-immigration-verify-stamp`): Clear Suvarnabhumi Immigration and Verify 1-Year Permission Stamp (`2027-11-01` → `2027-11-02`, `2 days`) — Vendors: **BFS Airport Concierge**
42. `task-402` (`check-in-temporary-landing-apartment`): Move Into Initial 14-Day Temporary Landing Apartment (`2027-11-01` → `2027-11-14`, `2 weeks`) — Vendors: **Agoda**, **Oakwood Studios Sukhumvit**
43. `task-403` (`inspect-and-sign-1-year-bangkok-condo-lease`): Inspect Shortlisted Units and Sign a 1-Year Condo Lease (`2027-11-03` → `2027-11-15`, `12 days`) — Vendors: **PropertyScout**, **Savills Thailand**
44. `task-404` (`verify-landlord-tm30-immigration-filing`): Verify Landlord Files Mandatory TM.30 Notification Within 24 Hours (`2027-11-15` → `2027-11-17`, `2 days`) — Vendors: **Siam Legal International**
45. `task-405` (`obtain-immigration-residence-certificate`): Obtain Official Certificate of Residence at Chaeng Watthana (`2027-11-18` → `2027-11-24`, `6 days`) — Vendors: **BKK Settler Concierge**
46. `task-406` (`open-local-thai-bank-account`): Open a Local Thai Savings Account for 800,000 THB Seasoning (`2027-11-22` → `2027-11-29`, `1 week`) — Vendors: **Bangkok Bank**, **BahtSmart Concierge**
47. `task-407` (`transfer-800k-thb-for-annual-extension-seasoning`): Transfer 800,000 THB Into Thai Bank Account and Obtain FET Form (`2027-11-28` → `2027-12-05`, `1 week`) — Vendors: **Wise**, **Bangkok Bank**
48. `task-408` (`activate-promptpay-qr-and-postpaid-sim`): Convert to Postpaid Thai SIM and Activate PromptPay QR Payments (`2027-12-01` → `2027-12-05`, `5 days`) — Vendors: **AIS 5G**, **TrueMove H**
49. `task-409` (`install-condo-fiber-internet-and-utilities`): Install High-Speed Condo Fiber Internet and Set Up MEA Electricity Auto-Pay (`2027-12-04` → `2027-12-10`, `6 days`) — Vendors: **AIS Fibre**
50. `task-410` (`register-patient-file-international-hospital`): Register Patient File and Direct Insurance Billing at Local Hospital (`2027-12-08` → `2027-12-14`, `6 days`) — Vendors: **Bumrungrad International**, **BNH Hospital**
51. `task-411` (`convert-idp-to-thai-driving-license`): Convert Foreign License & IDP to a 2-Year Thai Driving License (`2027-12-12` → `2027-12-22`, `10 days`) — Vendors: **Fatboy's DLT Concierge**
52. `task-412` (`schedule-first-90-day-immigration-report`): Set Up 90-Day Address Reporting Calendar and Courier Service (`2027-12-20` → `2027-12-30`, `10 days`) — Vendors: **BKK Settler Concierge**

---

## 7. Risks & Phased Roadmap

### 7.1 Technical & Product Risks

- **Timeline Crowding (52 Rows):** Rendering 52 rows on a single screen can require vertical scrolling.
- _Mitigation:_ Default the stage filter to `stage-01` (13 tasks) and use sticky stage headers when `All Stages` is selected.

- **Regulatory Changes:** Thai Immigration rules (such as the 800,000 THB seasoning period or TGIA health insurance thresholds) can change by ministerial order.
- _Mitigation:_ Isolate all task descriptions and vendor metadata in a single JSON array at the top of the script for rapid editing.

- **Browser Storage Restrictions:** Users browsing in private/incognito windows may block `localStorage`.
- _Mitigation:_ Wrap all `localStorage.getItem` and `localStorage.setItem` calls in `try/catch` blocks and fall back to in-memory session state.

### 7.2 Phased Rollout

- **Phase 1 — MVP Prototype (Current Scope):** Single-file HTML/CSS/JS application featuring the 4 RetireAway stages, 52 Bangkok tasks, Checklist View, 12-month Timeline View, Right Detail & Vendor Drawer, and `localStorage` persistence.

- **Phase 2 — Dynamic Personalization (v1.1):** Onboarding questionnaire that toggles optional task tracks (such as pet relocation vs. no pets, or 800k THB savings vs. 65k THB monthly pension) and shifts all `timeline.commence` / `timeline.conclude` dates relative to a user-selected target arrival date.
- **Phase 3 — Multi-Destination & Advisor Portal (v2.0):** Expand dataset to include Chiang Mai, Hua Hin, Phuket, Portugal, and Spain, and allow verified advisors to collaborate directly inside a user's workspace.
