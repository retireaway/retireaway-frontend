# Question: Tax Preference & Tolerance

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"How important are low taxes to your relocation decision?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Taxes"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Tax systems vary dramatically across destinations—from zero-tax havens and territorial systems to standard progressive regimes. Tell us how heavily tax considerations should guide your destination matches."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"How much tax considerations should guide your matches."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Very important — Strongly prefer low or zero tax

- **Internal Slug**: `low` (alias: `tax-low`)
- **Full Label**: **"Very important — I strongly prefer low tax"**
- **Short Label**: **"Low / Zero Tax"**
- **Icon Concept**: `Lucide.Percent`
- **Description**: _"Prioritize zero-tax countries, territorial tax systems, or destinations with flat expat pensioner tax programs."_
- **User-Facing Detail Points**:
  - Focuses on countries with zero income tax, territorial systems (foreign income is exempt), or flat tax programs for retirees (e.g. Greece 7% flat pensioner rate, Cyprus 5% pension tax, UAE 0%).
  - Minimizes or eliminates taxes on pensions, 401(k)/IRA drawdowns, capital gains, and investment dividends.
  - Penalizes high-tax jurisdictions that impose aggressive worldwide taxation or wealth taxes.

---

### Option 2: Important — Tax should be reasonably favourable

- **Internal Slug**: `moderate` (alias: `tax-moderate`)
- **Full Label**: **"Important — Tax should be reasonably favourable"**
- **Short Label**: **"Favourable / Moderate"**
- **Icon Concept**: `Lucide.Scale`
- **Description**: _"Comfortable with reasonable taxation, provided there are clear double-tax treaties and sensible rates."_
- **User-Facing Detail Points**:
  - Evaluates destinations with bilateral double-taxation treaties to ensure you never pay tax twice on the same income.
  - Focuses on countries with moderate tax brackets, clear personal deductions, and predictable tax administration.
  - Balances a fair tax contribution with high-standard infrastructure, reliable public safety, and overall quality of life.

---

### Option 3: Somewhat important — I’ll balance tax against lifestyle

- **Internal Slug**: `flexible` (or `high` / alias: `tax-high`)
- **Full Label**: **"Somewhat important — I’ll balance tax against lifestyle"**
- **Short Label**: **"Lifestyle First"**
- **Icon Concept**: `Lucide.HeartHandshake`
- **Description**: _"Open to standard local taxes in exchange for world-class public healthcare, infrastructure, and culture."_
- **User-Facing Detail Points**:
  - Treats taxation as an acceptable trade-off for living in vibrant, safe, highly developed European or global democracies.
  - Keeps prestigious, culturally rich destinations fully accessible without automatic tax penalties.
  - Recognizes that higher public revenue often funds superior public transit, pristine public spaces, and civic stability.

---

## 3. Data Bridge & Scoring Integration

- **Question Slug**: `tax` (or `tax-tolerance`)
- **Interaction Pattern**: Single-select (User selects exactly 1 tax tolerance tier).
- **Model Field**: `tax_tolerance: 'low' | 'moderate' | 'flexible'` (or `'tax-low' | 'tax-moderate' | 'tax-high'`)
- **Scoring Engine Integration**:
  - If `low` (`tax-low`):
    - Heavily boosts countries with territorial tax systems (e.g. Panama, Costa Rica, Malaysia), zero-tax regimes (e.g. UAE), or special flat expat pensioner tax programs (e.g. Greece 7%, Cyprus 5%, Italy 7% southern incentive).
    - Strongly penalizes high progressive income tax destinations without expat exemptions.
  - If `moderate` (`tax-moderate`):
    - Standard baseline weighting on `country.ratings.taxFriendly` or effective expat tax rate.
    - Favors destinations with active double-taxation agreements (DTAs) with applicant home countries.
  - If `flexible` (`tax-high`):
    - Relaxes tax penalties, allowing high-tax but high-amenity destinations (e.g. France, Germany, Japan, Spain) to compete on healthcare, safety, and lifestyle merits.
