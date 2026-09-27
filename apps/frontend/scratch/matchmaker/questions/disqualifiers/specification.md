# Question: Non-Negotiable Deal-Breakers

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"Are there any absolute deal-breakers for you?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Deal-Breakers"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Knowing what you want to avoid is just as crucial as knowing what you love. Select any conditions that completely rule a country out for you, even if it scores well on every other front."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Select any non-negotiable factors that rule a destination out."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Substandard or inaccessible healthcare

- **Internal Slug**: `healthcare-bad`
- **Full Label**: **"Substandard or inaccessible healthcare"**
- **Short Label**: **"Poor Healthcare"**
- **Icon Concept**: `Lucide.HeartCrack`
- **Description**: _"Rule out countries with inadequate hospital facilities, long specialist wait times, or unreliable emergency services."_
- **User-Facing Detail Points**:
  - Excludes destinations lacking modern tertiary hospitals or internationally accredited facilities.
  - Filters out locations where quality private healthcare is prohibitively difficult to access.
  - Ensures peace of mind for managing chronic conditions, ongoing therapies, and unexpected medical emergencies.

---

### Option 2: High crime or personal safety concerns

- **Internal Slug**: `crime-high`
- **Full Label**: **"High crime or personal safety concerns"**
- **Short Label**: **"High Crime"**
- **Icon Concept**: `Lucide.ShieldAlert`
- **Description**: _"Rule out destinations with elevated violent crime, safety concerns, or neighborhood instability."_
- **User-Facing Detail Points**:
  - Excludes countries with lower global peace rankings or elevated petty and violent crime rates.
  - Prioritizes personal freedom of movement and secure day-or-night walkability.
  - Filters for stable communities with dependable policing, low corruption, and strong rule of law.

---

### Option 3: Complex or restrictive visa hurdles

- **Internal Slug**: `visa-hard`
- **Full Label**: **"Complex or restrictive visa hurdles"**
- **Short Label**: **"Difficult Visas"**
- **Icon Concept**: `Lucide.FileWarning`
- **Description**: _"Rule out places with prohibitive income barriers, heavy bureaucracy, or uncertain renewal rules."_
- **User-Facing Detail Points**:
  - Excludes countries without clear, dedicated retirement, passive income, or long-term residency routes.
  - Filters out destinations requiring unrealistic capital deposits or onerous annual paperwork.
  - Eliminates administrative stress, arbitrary immigration changes, and uncertain renewal procedures.

---

### Option 4: High or inflated cost of living

- **Internal Slug**: `cost-high`
- **Full Label**: **"High or inflated cost of living"**
- **Short Label**: **"High Cost"**
- **Icon Concept**: `Lucide.TrendingUp`
- **Description**: _"Rule out expensive destinations where rent, dining, utilities, and daily essentials stretch budgets thin."_
- **User-Facing Detail Points**:
  - Excludes high-cost global capitals and pricey Western territories that demand high monthly spending.
  - Shields your accumulated savings, investment returns, and fixed pensions from rapid drawdown.
  - Focuses exclusively on locations where you can live generously without financial anxiety.

---

### Option 5: Heavy tax burdens on foreign income

- **Internal Slug**: `tax-high`
- **Full Label**: **"Heavy tax burdens on foreign income"**
- **Short Label**: **"High Taxes"**
- **Icon Concept**: `Lucide.Receipt`
- **Description**: _"Rule out jurisdictions with aggressive worldwide taxation, high capital gains, or heavy pension taxes."_
- **User-Facing Detail Points**:
  - Excludes countries that heavily tax foreign-source pensions, annuities, or investment dividends.
  - Filters out destinations with complex net-wealth taxes or punitive inheritance levies.
  - Focuses on territorial tax systems, non-domiciled frameworks, or favorable double-taxation agreements.

---

### Option 6: Extreme heat and humidity

- **Internal Slug**: `climate-hot`
- **Full Label**: **"Extreme heat and humidity"**
- **Short Label**: **"Extreme Heat"**
- **Icon Concept**: `Lucide.Flame`
- **Description**: _"Rule out places with oppressive summer heat, stifling humidity, or year-round tropical swelter."_
- **User-Facing Detail Points**:
  - Excludes desert regions with scorching summer temperatures and high-humidity tropical lowlands.
  - Prevents mandatory confinement indoors with continuous air conditioning.
  - Prioritizes destinations with mild Mediterranean, temperate four-season, or refreshing mountain climates.

---

### Option 7: Harsh, freezing winters

- **Internal Slug**: `climate-cold`
- **Full Label**: **"Harsh, freezing winters"**
- **Short Label**: **"Cold Winters"**
- **Icon Concept**: `Lucide.Snowflake`
- **Description**: _"Rule out destinations with prolonged freezing temperatures, heavy snowfall, or short, dark winter days."_
- **User-Facing Detail Points**:
  - Excludes northern or continental climates with sub-zero winter temperatures, ice hazards, and snow shoveling.
  - Eliminates bulky winter clothing, icy roads, and high seasonal home heating expenses.
  - Focuses on sunny, temperate, or mild winter regions that allow year-round outdoor lifestyle.

---

### Option 8: Steep language barrier (little English)

- **Internal Slug**: `english-low`
- **Full Label**: **"Steep language barrier (little English)"**
- **Short Label**: **"Language Barrier"**
- **Icon Concept**: `Lucide.Languages`
- **Description**: _"Rule out locations where navigating healthcare, daily commerce, and bureaucracy in English is difficult."_
- **User-Facing Detail Points**:
  - Excludes destinations where English is rarely understood outside of major tourism enclaves.
  - Reduces daily friction when visiting pharmacies, supermarket shopping, or managing household repairs.
  - Ensures clear, stress-free communication during medical consultations and official administrative filings.

---

### Option 9: Difficult or remote flight connections

- **Internal Slug**: `poor-flights`
- **Full Label**: **"Difficult or remote flight connections"**
- **Short Label**: **"Poor Flights"**
- **Icon Concept**: `Lucide.PlaneTakeoff`
- **Description**: _"Rule out isolated regions or destinations lacking convenient, direct flight routes back home."_
- **User-Facing Detail Points**:
  - Excludes remote islands or landlocked destinations requiring multi-leg journeys and exhausting layovers.
  - Keeps visiting family, children, and lifelong friends straightforward, fast, and affordable.
  - Minimizes travel fatigue and logistical headaches during urgent family visits or routine holiday travel.

---

### Option 10: Unreliable infrastructure & transport

- **Internal Slug**: `infrastructure-bad`
- **Full Label**: **"Unreliable infrastructure & transport"**
- **Short Label**: **"Bad Infrastructure"**
- **Icon Concept**: `Lucide.AlertTriangle`
- **Description**: _"Rule out countries with frequent utility outages, poor road quality, or inadequate public transportation."_
- **User-Facing Detail Points**:
  - Excludes locations prone to erratic electrical blackouts, water cuts, or unstable home fiber broadband.
  - Filters out destinations lacking safe pedestrian sidewalks or clean, reliable public transit systems.
  - Eliminates the mandatory need for aggressive driving in chaotic or poorly maintained road networks.

---

## 3. Data Bridge & Scoring Integration

- **Question Slug**: `disqualifiers`
- **Interaction Pattern**: Multi-select (Optional; users can select 0 to all options).
- **Model Field**: `disqualifiers: DisqualifierSlug[]` (Array of selected strings).
- **Scoring Engine Integration**:
  - Acts as a hard exclusion filter or severe penalty:
    - Any destination country that triggers a selected disqualifier is either eliminated from the candidate list or subjected to a major penalty score (e.g. `-100` points), preventing it from appearing in top recommendations.
    - If no disqualifiers are selected, all destinations remain eligible under standard category weighting.
