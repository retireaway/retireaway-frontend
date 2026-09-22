# Question: Target Property Purchase Budget

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"What is your target property purchase budget?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Purchase Budget"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Property purchasing power varies dramatically worldwide. Specifying your acquisition budget helps us match destinations where your capital delivers the property type, space, and legal protections you want."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Estimated total purchase budget for buying a home abroad."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Value Focus ($75,000 – $150,000)

- **Internal Slug**: `purchase-budget-tier-1`
- **Full Label**: **"$75,000 – $150,000"**
- **Short Label**: **"$75k – $150k"**
- **Icon Concept**: `Lucide.DoorClosed`
- **Description**: _"Outright ownership in emerging value havens; village homes or renovation properties in Southern Europe."_
- **User-Facing Detail Points**:
  - **In Value Havens (Colombia, Georgia, Turkey, SE Asia)**: Secures modern 1 to 2-bedroom condos or newly built townhomes debt-free.
  - **In Mediterranean Hubs (Inland Spain, Portugal interior, Greece regional)**: Covers traditional village stone houses or inland renovation opportunities.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Below standard market entry for residential real estate.

---

### Option 2: Comfortable & Balanced ($150,001 – $300,000)

- **Internal Slug**: `purchase-budget-tier-2`
- **Full Label**: **"$150,001 – $300,000"**
- **Short Label**: **"$150k – $300k"**
- **Icon Concept**: `Lucide.Home`
- **Description**: _"Solid mid-market capital: detached homes in value hubs or quality coastal condos in Southern Europe."_
- **User-Facing Detail Points**:
  - **In Value Havens (Costa Rica, Mexico, SE Asia, Eastern Europe)**: Buys expansive private detached villas with pools, private land, or beachfront property.
  - **In Mediterranean Hubs (Valencia, Costa Blanca, Portugal Silver Coast, Cyprus)**: Secures modern 2 to 3-bedroom condos or townhouses with pools and sea-access.
  - **In High-Cost Capitals (France, UK, Australia, major hubs)**: Entry-level threshold, suitable for compact flats in secondary cities.

---

### Option 3: Spacious & Upscale ($300,001 – $500,000)

- **Internal Slug**: `purchase-budget-tier-3`
- **Full Label**: **"$300,001 – $500,000"**
- **Short Label**: **"$300k – $500k"**
- **Icon Concept**: `Lucide.Building2`
- **Description**: _"Substantial real estate capital: prime Mediterranean villas or luxury estates in emerging markets."_
- **User-Facing Detail Points**:
  - **In Value Havens**: Secures trophy beachfront residences, large acreage estates, or custom luxury compounds with full amenities.
  - **In Mediterranean Hubs (Algarve, Costa del Sol, Italian lakes, Athens Riviera)**: Unlocks detached sea-view villas, historic townhouses, or central luxury flats; often qualifies for Golden Visas.
  - **In High-Cost Capitals**: Buys comfortable, standard 1 to 2-bedroom apartments in major metropolitan centers.

---

### Option 4: Luxury & High-End ($500,001+)

- **Internal Slug**: `purchase-budget-tier-4`
- **Full Label**: **"$500,001+"**
- **Short Label**: **"$500k+"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"Unrestricted global reach: prime luxury estates worldwide with effortless residency qualification."_
- **User-Facing Detail Points**:
  - **In Value Havens**: Elite multi-structure estates, private peninsula retreats, or ultra-luxury branded resort residences.
  - **In Mediterranean Hubs**: Premier architectural villas in top postcodes (Marbella, Cascais, Lake Como, Mykonos) with comprehensive security.
  - **In High-Cost Capitals**: Opens prestigious central penthouses and historic prime properties in global gateway cities.

---

## 3. Data Bridge & Scoring Integration

- **Conditioning**:
  - Displayed when user selects `purchase` in the **Property** question (`scratch/matchmaker/questions/property/specification.md`).
- **Simulated Country Benchmark Evaluation**:
  - Evaluates against simulated `country.property.averagePurchaseCost` (or expat median purchase price):
    - Tier 1 (`$75k – $150k`): matches countries where average entry home purchase price is `<= $150,000`.
    - Tier 2 (`$150k – $300k`): matches countries where average home purchase price is in range `($150k, $300k]`.
    - Tier 3 (`$300k – $500k`): matches countries where average home purchase price is in range `($300k, $500k]`.
    - Tier 4 (`$500k+`): matches premier property markets (`> $500k`) and removes acquisition budget constraints.
- **Investor Visa Synergy**:
  - Tiers 3 and 4 automatically boost candidate countries that feature active real estate residency pathways (e.g. Greece Golden Visa, UAE, Spain, Oman).

---
