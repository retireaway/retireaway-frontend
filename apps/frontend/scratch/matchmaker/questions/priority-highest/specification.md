# Question: Highest Priority Factor

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"Out of your top 3 priorities, which is most important?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Top Priority"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Every relocation involves trade-offs. Selecting your #1 priority tells our matching engine which of your 3 chosen pillars is most essential to your peace of mind."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"The single most critical pillar of your top 3."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Affordable cost of living

- **Internal Slug**: `cost`
- **Full Label**: **"Affordable cost of living"**
- **Short Label**: **"Cost of Living"**
- **Icon Concept**: `Lucide.Coins`
- **Description**: _"Maximize your purchasing power so your retirement savings, pension, or passive income stretch further."_
- **User-Facing Detail Points**:
  - Prioritizes countries where daily groceries, dining out, utilities, and domestic services cost significantly less.
  - Shields your monthly lifestyle from inflation and fixed-income currency swings.
  - Allows you to enjoy an elevated quality of life on a sensible retirement budget.

---

### Option 2: Healthcare

- **Internal Slug**: `healthcare`
- **Full Label**: **"Healthcare"**
- **Short Label**: **"Healthcare"**
- **Icon Concept**: `Lucide.HeartPulse`
- **Description**: _"World-class hospitals, accessible specialists, modern emergency care, and affordable health coverage."_
- **User-Facing Detail Points**:
  - Favors destinations with internationally accredited (JCI) hospital systems and modern medical facilities.
  - Prioritizes countries with accessible private insurance without prohibitive senior surcharges.
  - Ensures short wait times for specialist consultations and English-speaking doctors.

---

### Option 3: Safety

- **Internal Slug**: `safety`
- **Full Label**: **"Safety"**
- **Short Label**: **"Safety"**
- **Icon Concept**: `Lucide.ShieldCheck`
- **Description**: _"A peaceful, low-crime environment where you can walk freely day or night without personal security worries."_
- **User-Facing Detail Points**:
  - Prioritizes countries with high Global Peace Index rankings and low violent crime rates.
  - Ensures peace of mind with secure neighborhoods, dependable policing, and safe public transit.
  - Gives solo retirees, couples, and families confident day-or-night walkability.

---

### Option 4: Easy residency / visa

- **Internal Slug**: `residency`
- **Full Label**: **"Easy residency / visa"**
- **Short Label**: **"Residency"**
- **Icon Concept**: `Lucide.FileCheck`
- **Description**: _"Straightforward visa requirements, low income thresholds, and clear pathways to long-term residency."_
- **User-Facing Detail Points**:
  - Boosts destinations with dedicated retirement, passive income, or pensionado programs with minimal red tape.
  - Emphasizes predictable renewal procedures and realistic financial qualification criteria.
  - Rewards countries offering clear routes to permanent residency or hassle-free annual extensions.

---

### Option 5: Climate

- **Internal Slug**: `climate`
- **Full Label**: **"Climate"**
- **Short Label**: **"Climate"**
- **Icon Concept**: `Lucide.SunMedium`
- **Description**: _"Pleasant year-round weather, abundant sunshine, and outdoor comfort tailored to your preferences."_
- **User-Facing Detail Points**:
  - Heavily weights destinations that match your target temperature ranges and seasonal calendar.
  - Maximizes comfortable outdoor days for coastal walks, sports, gardening, and al fresco living.
  - Minimizes extreme temperature swings, seasonal affective slumps, and excessive seasonal utility bills.

---

### Option 6: Favourable taxes

- **Internal Slug**: `tax`
- **Full Label**: **"Favourable taxes"**
- **Short Label**: **"Taxes"**
- **Icon Concept**: `Lucide.Percent`
- **Description**: _"Favorable tax treaties, low or zero tax on foreign pensions, and attractive expat tax regimes."_
- **User-Facing Detail Points**:
  - Prioritizes jurisdictions with territorial tax systems, non-domiciled status, or special flat retiree tax programs.
  - Promotes countries with comprehensive bilateral double-taxation agreements.
  - Reduces or eliminates exposure to wealth taxes, high capital gains, or foreign pension taxation.

---

### Option 7: Housing

- **Internal Slug**: `housing`
- **Full Label**: **"Housing"**
- **Short Label**: **"Housing"**
- **Icon Concept**: `Lucide.Home`
- **Description**: _"Accessible, high-standard rental housing or transparent foreign property ownership frameworks."_
- **User-Facing Detail Points**:
  - Prioritizes markets with ample high-quality rental stock and sensible tenant protections.
  - Favors destinations that grant straightforward freehold property ownership rights to foreign nationals.
  - Maximizes living space, build quality, and amenities relative to your capital outlay.

---

### Option 8: Lifestyle and location

- **Internal Slug**: `lifestyle`
- **Full Label**: **"Lifestyle and location"**
- **Short Label**: **"Lifestyle"**
- **Icon Concept**: `Lucide.Compass`
- **Description**: _"Vibrant cultural scenes, scenic natural landscapes, rich culinary traditions, and active community life."_
- **User-Facing Detail Points**:
  - Elevates destinations near beautiful coastlines, historic old towns, vineyards, or mountain landscapes.
  - Connects you with rich gastronomy, outdoor recreation, arts festivals, and active retiree social life.
  - Tailors your destination match to your desired pace of life, from serene coastal villages to lively towns.

---

### Option 9: Language

- **Internal Slug**: `english`
- **Full Label**: **"Language"**
- **Short Label**: **"Language"**
- **Icon Concept**: `Lucide.Languages`
- **Description**: _"Widespread English proficiency or an easy language environment for effortless day-to-day living."_
- **User-Facing Detail Points**:
  - Favors destinations where English is widely understood in daily commerce, banking, and government offices.
  - Reduces day-to-day communication friction when shopping, navigating public transport, or handling utility setups.
  - Speeds up social integration and makes building meaningful connections in your community effortless.

---

### Option 10: International connectivity

- **Internal Slug**: `connectivity`
- **Full Label**: **"International connectivity"**
- **Short Label**: **"Connectivity"**
- **Icon Concept**: `Lucide.Plane`
- **Description**: _"Major international airport hubs, direct flight routes back home, and reliable high-speed fiber internet."_
- **User-Facing Detail Points**:
  - Prioritizes destinations with robust direct flight networks, making return visits to family easy and fast.
  - Guarantees modern telecommunications infrastructure with high-speed fiber internet and widespread 5G.
  - Minimizes layovers and long transit travel days when journeying internationally.

---

## 3. Data Bridge & Scoring Integration

- **Question Slug**: `priority-highest`
- **Interaction Pattern**: Single-select (User selects exactly 1 highest priority factor).
- **Dynamic Options Source**:
  - The options rendered in this question are **dynamically filtered** to display **only the 3 pillars selected by the user in `priorities`**.
- **Model Field**: `priority_highest: 'cost' | 'healthcare' | 'safety' | 'residency' | 'climate' | 'tax' | 'housing' | 'lifestyle' | 'english' | 'connectivity'`
- **Scoring Engine Integration**:
  - Assigns the #1 rank to this pillar with the highest boost coefficient (e.g. `3.0x` multiplier).
  - **Dynamic Feed into Follow-Up**: The option selected here is removed from the choices presented in `priority-lowest`, leaving only the remaining 2 pillars.
