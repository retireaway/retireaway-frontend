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

#### Option A1: Value Focus (Up to $1,800 / mo)

- **Internal Slug**: `single-up-to-1800`
- **Full Label**: **"Up to $1,800 / month"**
- **Short Label**: **"Up to $1,800"**
- **Icon Concept**: `Lucide.Wallet`
- **Description**: _"High comfort and active leisure in emerging value havens; modest, thrifty living in regional Europe."_
- **User-Facing Detail Points**:
  - **In Value Havens (Southeast Asia, Latin America, Eastern Europe)**: Comfortably covers a modern 1-bedroom home, dining out daily, local domestic services, and private healthcare.
  - **In Mediterranean Hubs (Portugal interior, Greece regional)**: Covers lean independent living in quieter regional towns focusing on home cooking and local markets.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Below independent baseline costs; requires substantial savings or shared accommodation.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.single <= 1800`. Matches ~24% of destinations in the database (emerging value hubs).

---

#### Option A2: Comfortable & Balanced (Up to $2,500 / mo)

- **Internal Slug**: `single-up-to-2500`
- **Full Label**: **"Up to $2,500 / month"**
- **Short Label**: **"Up to $2,500"**
- **Icon Concept**: `Lucide.Coins`
- **Description**: _"The solo expat sweet spot: relaxed Mediterranean living and upper-tier luxury in emerging destinations."_
- **User-Facing Detail Points**:
  - **In Value Havens (Southeast Asia, Latin America)**: Full luxury lifestyle—serviced apartments, regular domestic travel, and premier private hospital coverage.
  - **In Mediterranean Hubs (Portugal coast, Spain, Greece, Cyprus)**: The benchmark for comfortable European retirement: central 1-bedroom apartment, frequent dining out, and private health insurance.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Baseline suburban budget; manageable with careful expense tracking.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.single <= 2500`. Matches ~58% of destinations in the database.

---

#### Option A3: Generous Lifestyle (Up to $3,500 / mo)

- **Internal Slug**: `single-up-to-3500`
- **Full Label**: **"Up to $3,500 / month"**
- **Short Label**: **"Up to $3,500"**
- **Icon Concept**: `Lucide.CircleDollarSign`
- **Description**: _"Generous flexibility: opens premier Mediterranean coastal towns and comfortable living across Western Europe."_
- **User-Facing Detail Points**:
  - **In Value Havens (Southeast Asia, Latin America)**: Unrestricted luxury—private villas, private drivers, and extensive regional travel with large monthly savings.
  - **In Mediterranean Hubs (Spain coastal, France south, Italy, Malta)**: Prime coastal living in desirable neighborhoods with complete lifestyle freedom.
  - **In High-Cost Capitals (UK, Germany, Japan)**: Solid middle-class comfort in major cultural cities with good access to entertainment and services.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.single <= 3500`. Matches ~84% of destinations in the database.

---

#### Option A4: Unrestricted Global Reach (Up to $5,000 / mo)

- **Internal Slug**: `single-up-to-5000`
- **Full Label**: **"Up to $5,000 / month"**
- **Short Label**: **"Up to $5,000"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"Unrestricted global reach: opens premier world capitals and the most sought-after destinations worldwide."_
- **User-Facing Detail Points**:
  - **In Value Havens & Southern Europe**: Elite, high-net-worth living with private estates, premier club memberships, and effortless financial security.
  - **In High-Cost Capitals (Switzerland, UK, US, Australia, Singapore)**: Comfortable living in the world's most developed, stable, and prestigious destinations without financial compromise.
  - **Global Reach**: 100% of destinations in the database are fully affordable within this budget ceiling.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.single <= 5000`. Matches 100% of destinations in the database.

---

### Set B: Couple or Family Retirees (Household = `couple` | `family`)

#### Option B1: Sensible Dual Living (Up to $2,500 / mo)

- **Internal Slug**: `couple-up-to-2500`
- **Full Label**: **"Up to $2,500 / month"**
- **Short Label**: **"Up to $2,500"**
- **Icon Concept**: `Lucide.Wallet`
- **Description**: _"Sensible dual living: excellent lifestyle leverage in value havens, or thrifty living in rural Europe."_
- **User-Facing Detail Points**:
  - **In Value Havens (Southeast Asia, Latin America)**: High dual comfort—spacious 2-bedroom home, frequent dining out, housekeeping, and private insurance for two.
  - **In Mediterranean Hubs (Portugal interior, Greece regional)**: Modest dual living in charming inland or smaller towns focusing on local markets and community life.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Below standard dual retirement thresholds; requires supplementary capital reserves.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.couple <= 2500`. Matches ~34% of destinations in the database.

---

#### Option B2: Classic Dual Benchmark (Up to $3,500 / mo)

- **Internal Slug**: `couple-up-to-3500`
- **Full Label**: **"Up to $3,500 / month"**
- **Short Label**: **"Up to $3,500"**
- **Icon Concept**: `Lucide.Coins`
- **Description**: _"The classic couple's benchmark: relaxed Southern European living and premium comfort in the Americas."_
- **User-Facing Detail Points**:
  - **In Value Havens (Southeast Asia, Latin America)**: Upper-tier luxury for two—prime coastal condos or villas with full domestic help and generous leisure travel.
  - **In Mediterranean Hubs (Spain coastal, Portugal, Cyprus, Greece)**: The classic dual retirement standard: quality 2-bedroom home near the sea, regular dining out, car ownership, and private health coverage.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Practical baseline for outer suburban living in developed countries.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.couple <= 3500`. Matches ~66% of destinations in the database.

---

#### Option B3: Generous Dual Lifestyle (Up to $4,500 / mo)

- **Internal Slug**: `couple-up-to-4500`
- **Full Label**: **"Up to $4,500 / month"**
- **Short Label**: **"Up to $4,500"**
- **Icon Concept**: `Lucide.CircleDollarSign`
- **Description**: _"Generous dual lifestyle: spacious living along prime Mediterranean coastlines and major cultural cities."_
- **User-Facing Detail Points**:
  - **In Value Havens & Southern Europe**: Expansive living in premier neighborhoods, detached homes or sea-view penthouses, and frequent international travel.
  - **In High-Cost Capitals (France, Germany, Italy, Japan, UK regional)**: Comfortable living in major cultural centers with comprehensive healthcare and active social lives.
  - **In Premier Global Hubs**: Solid financial foundation covering standard living costs without strict penny-pinching.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.couple <= 4500`. Matches ~84% of destinations in the database.

---

#### Option B4: High-Capacity Dual Reach (Up to $6,500 / mo)

- **Internal Slug**: `couple-up-to-6500`
- **Full Label**: **"Up to $6,500 / month"**
- **Short Label**: **"Up to $6,500"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"High-capacity dual budget: comfortable living in premier global capitals with zero lifestyle compromises."_
- **User-Facing Detail Points**:
  - **In Value Havens & Southern Europe**: Elite, top-tier luxury living with complete financial peace of mind.
  - **In High-Cost Capitals (Switzerland, US, UK, Australia, Singapore, Nordic)**: Effortless dual living in the world's most prestigious, safe, and highly developed destinations.
  - **Global Reach**: 100% of global destinations in the database are fully affordable within this dual budget ceiling.
- **Data Bridge Note**:
  > Evaluated against `country.expenditure.couple <= 6500`. Matches 100% of destinations in the database.

---

## 3. Data Bridge & Scoring Integration

- **Model Field**: `budget: string`
- **Option Schema**:
  ```ts
  export interface BudgetOption {
    slug: string;
    max: number;
    title: string;
    subtitle: string;
  }
  ```
- **Affordability Scoring Rule (Pure Maximum / Ceiling)**:
  ```ts
  const isAffordable = countryMonthlyCost <= userBudgetMax;
  ```
  - Any country whose monthly expenditure is less than or equal to `userBudgetMax` receives full budget compatibility points (100%).
  - Financial surplus (`userBudgetMax - countryMonthlyCost`) is celebrated as a purchasing power / geographic arbitrage bonus.
  - Destinations exceeding `userBudgetMax` are penalized proportionally to the budget shortfall.
