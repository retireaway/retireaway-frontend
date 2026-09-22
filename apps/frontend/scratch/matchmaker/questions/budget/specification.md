# Question 2: Target Monthly Living Budget

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"What is your target monthly living budget?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Budget"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Your estimated monthly spending covers rent, groceries, utilities, healthcare, and daily leisure. We'll prioritize destinations where your money stretches comfortably."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Estimated monthly living costs including housing and day-to-day expenses."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Dynamic Option Sets (Conditioned on Household)

Because living expenses, rental requirements, and statutory visa income thresholds differ substantially between solo retirees and couples or families, this question dynamically serves one of two option sets based on the user's answer to **Question 1 (Household)**:
- **Set A**: Displayed when Question 1 = `single` ("Just me").
- **Set B**: Displayed when Question 1 = `couple` ("With a spouse or partner") or `family` ("With dependents or family").

---

### Set A: Solo / Single Retiree (Household = `single`)

#### Option A1: Modest & Budget-Conscious ($500 – $1,000 / mo)

- **Internal Slug**: `budget-single-tier-1`
- **Full Label**: **"$500 – $1,000 / month"**
- **Short Label**: **"$500 – $1,000"**
- **Icon Concept**: `Lucide.Wallet`
- **Description**: _"Lean, affordable living in high-value destinations."_
- **User-Facing Detail Points**:
  - Focuses on budget-friendly gems across Southeast Asia (Thailand, Vietnam, Philippines) and Latin America (Colombia).
  - Typically covers a 1-bedroom apartment outside prime metro centers, fresh local market food, and low-cost healthcare.
  - Matches countries with low minimum income pension visa thresholds.
- **Data Bridge Note**:
  > Statistical baseline: `$513 – $1,000`. Evaluated against `country.expenditure.single <= 1000`.

---

#### Option A2: Comfortable & Balanced ($1,001 – $1,500 / mo)

- **Internal Slug**: `budget-single-tier-2`
- **Full Label**: **"$1,001 – $1,500 / month"**
- **Short Label**: **"$1,001 – $1,500"**
- **Icon Concept**: `Lucide.Coins`
- **Description**: _"Balanced living with modern amenities, dining out, and private healthcare."_
- **User-Facing Detail Points**:
  - Unlocks popular European value regions (e.g. Portugal interior, Greece, Albania) and Central American favorites (Costa Rica, Panama).
  - Accommodates central apartments, dining out multiple times a week, domestic travel, and comprehensive private health insurance.
  - Comfortably meets baseline income criteria for popular independent means visas (e.g., Portugal D7, Panama Pensionado).
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.single` in range `(1000, 1500]`.

---

#### Option A3: Spacious & High Comfort ($1,501 – $2,000 / mo)

- **Internal Slug**: `budget-single-tier-3`
- **Full Label**: **"$1,501 – $2,000 / month"**
- **Short Label**: **"$1,501 – $2,000"**
- **Icon Concept**: `Lucide.Building2`
- **Description**: _"Spacious lifestyle in established cultural capitals and coastal towns."_
- **User-Facing Detail Points**:
  - Covers prime coastal areas in Spain, Italy, Cyprus, and upscale districts across Latin America.
  - Enables seaside or city-center rentals, regular dining, leisure club memberships, and top-tier private medical plans.
  - Provides a generous financial cushion against currency fluctuations and inflation.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.single` in range `(1500, 2000]`.

---

#### Option A4: Premier & High Flexibility ($2,001+ / mo)

- **Internal Slug**: `budget-single-tier-4`
- **Full Label**: **"$2,001+ / month"**
- **Short Label**: **"$2,000+"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"High-end retirement with no lifestyle compromises anywhere in the world."_
- **User-Facing Detail Points**:
  - Unlocks premier destinations worldwide (e.g. France, Malta, high-amenity European capitals).
  - Supports luxury housing, private domestic services, international travel, and premier specialist care.
  - Satisfies the highest statutory visa income proofs without financial friction.
- **Data Bridge Note**:
  > Statistical baseline: `$2,001 – $2,500+`. Evaluated against `country.expenditure.single > 2000`. Boosts top infrastructure and healthcare destinations.

---

### Set B: Couple or Family (Household = `couple` or `family`)

#### Option B1: Value & Essential ($1,000 – $1,400 / mo)

- **Internal Slug**: `budget-couple-tier-1`
- **Full Label**: **"$1,000 – $1,400 / month"**
- **Short Label**: **"$1,000 – $1,400"**
- **Icon Concept**: `Lucide.Wallet`
- **Description**: _"Sensible living for two in budget-friendly international communities."_
- **User-Facing Detail Points**:
  - Optimized for low-cost retirement havens in Southeast Asia and Latin America.
  - Covers a cozy 2-bedroom home, joint utility packages, local food markets, and essential private clinic care.
  - Matches countries where joint living costs scale efficiently without doubling overhead.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.couple <= 1400`.

---

#### Option B2: Balanced & Relaxed ($1,401 – $2,000 / mo)

- **Internal Slug**: `budget-couple-tier-2`
- **Full Label**: **"$1,401 – $2,000 / month"**
- **Short Label**: **"$1,401 – $2,000"**
- **Icon Concept**: `Lucide.Coins`
- **Description**: _"Comfortable dual living in classic retirement spots across Europe and the Americas."_
- **User-Facing Detail Points**:
  - Fits established retiree hotspots in Portugal, Spain (regional hubs), Costa Rica, and Mexico.
  - Accommodates a quality 2-bedroom apartment or villa, personal vehicle or transit, frequent dining out, and joint healthcare.
  - Aligns with standard joint spousal visa income guidelines.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.couple` in range `(1400, 2000]`.

---

#### Option B3: Generous & Upscale ($2,001 – $3,000 / mo)

- **Internal Slug**: `budget-couple-tier-3`
- **Full Label**: **"$2,001 – $3,000 / month"**
- **Short Label**: **"$2,001 – $3,000"**
- **Icon Concept**: `Lucide.Building2`
- **Description**: _"Spacious lifestyle in prime Mediterranean coastlines or European capitals."_
- **User-Facing Detail Points**:
  - Unlocks prime coastal living in Southern Europe (Algarve, Costa del Sol, Italian Riviera).
  - Supports premium multi-bedroom rentals, frequent international travel to visit family, club memberships, and top-tier private healthcare.
  - Meets strict dual-applicant statutory income tests with ease.
- **Data Bridge Note**:
  > Statistical baseline: `$2,001 – $2,945`. Evaluated against `country.expenditure.couple` in range `(2000, 3000]`.

---

#### Option B4: Luxury & High Flexibility ($3,000+ / mo)

- **Internal Slug**: `budget-couple-tier-4`
- **Full Label**: **"$3,000+ / month"**
- **Short Label**: **"$3,000+"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"Luxury living in premier global destinations with complete peace of mind."_
- **User-Facing Detail Points**:
  - Completely opens top-tier cost-of-living destinations (Western Europe, Australia, high-end Caribbean hubs).
  - Covers luxury villas or central penthouse apartments, full private health networks, regular fine dining, and unrestricted leisure.
  - Zero financial hurdles for investor, wealth, or high-net-worth independent means visas.
- **Data Bridge Note**:
  > Statistical baseline: `$2,946 – $4,000+`. Evaluated against `country.expenditure.couple > 3000`. Boosts top-tier infrastructure and healthcare ratings.

---

## 3. Data Bridge & Scoring Integration

- **Conditioning Rule**:
  - If user selected `single` in Question 1: evaluate against `country.expenditure.single` in `countries.json`.
  - If user selected `couple` in Question 1: evaluate against `country.expenditure.couple` in `countries.json`.
  - If user selected `family` in Question 1: evaluate against `country.expenditure.couple * 1.2` (family buffer estimate) until dedicated family cost datasets are populated.
- **Affordability Scoring Weights**:
  - Tier 1: strongly boosts `affordability-high`, filters out destinations with expenditure exceeding the tier ceiling.
  - Tier 2: boosts `affordability-mid`, balances cost and lifestyle quality.
  - Tier 3: matches mid-to-high cost destinations, relaxes strict affordability penalties.
  - Tier 4: completely relaxes affordability constraints and weights towards destinations with top-grade healthcare (`healthcareQuality: A`), high safety (`personalSafety: A`), and strong infrastructure (`infrastructure: A`).

---
