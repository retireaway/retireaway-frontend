# Question: Age Group

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"What age group are you in?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Age"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Retirement visas, senior discounts, and residency tracks often open up at specific age milestones (like 50 or 55). Select your age group to help us find the destinations and pathways that fit you best."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Find destinations and retirement programs that fit you best."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Under 50

- **Internal Slug**: `under_50`
- **Full Label**: **"Under 50"**
- **Short Label**: **"<50"**
- **Range**: `min: 18, max: 49`
- **Icon Concept**: `Lucide.UserCheck`
- **Description**: _"Focuses on passive income visas, digital nomad permits, and investment residency pathways."_
- **User-Facing Detail Points**:
  - Best suited for early retirees, location-independent professionals, or independent wealth holders.
  - Directs toward countries without statutory minimum retirement ages (e.g. passive income, D7, and non-lucrative tracks).
  - Flags destinations that enforce a minimum age requirement of 50 or 55 for formal retiree visas.

---

### Option 2: 50–54

- **Internal Slug**: `50_54`
- **Full Label**: **"50–54"**
- **Short Label**: **"50–54"**
- **Range**: `min: 50, max: 54`
- **Icon Concept**: `Lucide.Compass`
- **Description**: _"Unlocks entry-level retirement and pensionado visa tracks across popular destinations."_
- **User-Facing Detail Points**:
  - Meets the age 50 threshold for popular retirement destinations (e.g. Thailand, Panama, Philippines).
  - Unlocks senior benefit frameworks, property purchase incentives, and duty-free import perks in select hubs.
  - Full qualification across independent means and passive income programs worldwide.

---

### Option 3: 55–59

- **Internal Slug**: `55_59`
- **Full Label**: **"55–59"**
- **Short Label**: **"55–59"**
- **Range**: `min: 55, max: 59`
- **Icon Concept**: `Lucide.CalendarCheck`
- **Description**: _"Expands qualification to additional senior retirement and long-term residency programs."_
- **User-Facing Detail Points**:
  - Satisfies the statutory minimum age for destinations that require applicants to be 55+ (e.g. Indonesia, Belize).
  - Widens choice of retirement visas across Southeast Asia, Latin America, and Southern Europe.
  - Aligns with early pension drawdowns, annuities, and private retirement accounts.

---

### Option 4: 60–64

- **Internal Slug**: `60_64`
- **Full Label**: **"60–64"**
- **Short Label**: **"60–64"**
- **Range**: `min: 60, max: 64`
- **Icon Concept**: `Lucide.ShieldCheck`
- **Description**: _"Broad eligibility across traditional statutory retirement and senior visa frameworks."_
- **User-Facing Detail Points**:
  - Qualifies for virtually all retirement-specific visa pathways globally.
  - Matches the standard early statutory retirement age in many home countries.
  - Broad access to expat healthcare networks and established retiree communities.

---

### Option 5: 65–69

- **Internal Slug**: `65_69`
- **Full Label**: **"65–69"**
- **Short Label**: **"65–69"**
- **Range**: `min: 65, max: 69`
- **Icon Concept**: `Lucide.Award`
- **Description**: _"Universal qualification for pension-based visas, social treaties, and senior discounts."_
- **User-Facing Detail Points**:
  - Reaches standard official retirement age for state pensions, social security, and bilateral health accords (e.g., EU S1 scheme).
  - Unrestricted access across worldwide retirement and golden age schemes.
  - Maximizes local municipal privileges, transport subsidies, and tax advantages.

---

### Option 6: 70+

- **Internal Slug**: `70_plus`
- **Full Label**: **"70+"**
- **Short Label**: **"70+"**
- **Range**: `min: 70, max: 120`
- **Icon Concept**: `Lucide.HeartHandshake`
- **Description**: _"Universal eligibility with a focus on healthcare accessibility and seamless renewals."_
- **User-Facing Detail Points**:
  - Complete eligibility for all international retiree and residency programs.
  - Prioritizes destinations with robust English-speaking medical specialists, modern private hospitals, and accessible eldercare.
  - Focuses on jurisdictions with straightforward visa renewals and accessible health insurance criteria.

---

## 3. Data Bridge & Scoring Integration

- **Model Field**: `age_group` or `primary_applicant_age`
- **Range Schema**:
  ```ts
  export interface AgeRangeOption {
    slug: 'under_50' | '50_54' | '55_59' | '60_64' | '65_69' | '70_plus';
    label: string;
    min: number;
    max: number;
  }
  ```
- **Scoring Bridge**:
  - Evaluates applicant eligibility against destination visa minimum age requirements (e.g., countries requiring minimum age 50 or 55 for retirement visas).
  - Tailors healthcare and community scoring emphasis based on age tier priorities.
