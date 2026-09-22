# Question 1: Household & Relocation Party

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"Are you retiring on your own, with a partner, or with family?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Household"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Residency visa criteria, statutory income requirements, and living costs depend on your household configuration."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Affects visa income minimums and monthly living costs."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Just me

- **Internal Slug**: `single`
- **Full Label**: **"Just me"**
- **Short Label**: **"Solo"**
- **Icon Concept**: `Lucide.User`
- **Description**: _"Moving independently with complete personal flexibility and streamlined paperwork."_
- **User-Facing Detail Points**:
  - Evaluated against single-applicant income and pension thresholds.
  - Prioritizes walkable communities and active social clubs to support building a local network.
  - Straightforward cross-border paperwork and individual tax reporting.

---

### Option 2: With a spouse or partner

- **Internal Slug**: `couple`
- **Full Label**: **"With a spouse or partner"**
- **Short Label**: **"Couple"**
- **Icon Concept**: `Lucide.Users`
- **Description**: _"Relocating together; aligning combined finances, joint healthcare, and spousal residency."_
- **User-Facing Detail Points**:
  - Evaluated against joint spousal income and pension criteria.
  - Synchronizes dual residency permits and spousal dependent sponsorship.
  - Calibrates living expenses and housing for a two-person household.

---

### Option 3: With dependents or family

- **Internal Slug**: `family`
- **Full Label**: **"With dependents or family"**
- **Short Label**: **"Family"**
- **Icon Concept**: `Lucide.UsersRound`
- **Description**: _"Relocating with children, elderly parents, or dependent family members."_
- **User-Facing Detail Points**:
  - Evaluated for routes that permit extended family dependency visas.
  - Factors in multi-bedroom housing, family healthcare coverage, and local schooling/care needs.
- **Algorithm Fallback Note**:
  > _Data Bridge_: Because `countries.json` currently only models `single` and `couple`, the scoring engine will treat this option as `couple` (+ baseline buffer) until dedicated family expenditure data is gathered. This allows us to collect user preference data now to guide future country data enrichment.

---
