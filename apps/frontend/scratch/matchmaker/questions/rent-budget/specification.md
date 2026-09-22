# Question: Target Monthly Rental Budget

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"What is your target monthly rental budget?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Rent Budget"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Rent varies widely across international markets. Indicating your preferred monthly rent helps us match destinations offering the home standard, lifestyle, and purchasing power you desire."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Estimated monthly rent for your foreign residence."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Value Focus ($500 – $900 / mo)

- **Internal Slug**: `rent-budget-tier-1`
- **Full Label**: **"$500 – $900 / month"**
- **Short Label**: **"$500 – $900"**
- **Icon Concept**: `Lucide.DoorClosed`
- **Description**: _"Modest comfort in Southern Europe; expansive, serviced living in Southeast Asia & Latin America."_
- **User-Facing Detail Points**:
  - **In Value Havens (SE Asia, Latin America, Georgia)**: Secures modern 1-bedroom apartments or condos with pool, gym, and walkable amenities.
  - **In Mediterranean Hubs (Portugal interior, Greece regional, Spain inland)**: Covers cozy 1-bedroom apartments, village homes, or traditional flats.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Typically below market entry, requiring flatshares or peripheral commuter towns.

---

### Option 2: Comfortable & Balanced ($901 – $1,500 / mo)

- **Internal Slug**: `rent-budget-tier-2`
- **Full Label**: **"$901 – $1,500 / month"**
- **Short Label**: **"$900 – $1,500"**
- **Icon Concept**: `Lucide.Home`
- **Description**: _"The expat sweet spot: quality living across Southern Europe, and full luxury in emerging havens."_
- **User-Facing Detail Points**:
  - **In Value Havens (Thailand, Colombia, Mexico, Vietnam)**: Unlocks luxury serviced penthouses, detached villas with private gardens, or gated communities.
  - **In Mediterranean Hubs (Spain coastal, Portugal Silver Coast, Greece, Cyprus)**: Secures modern, well-located 1 to 2-bedroom coastal apartments with terrace or balcony.
  - **In High-Cost Capitals (Western Europe, Anglosphere)**: Covers compact studios or modest 1-bedroom apartments in secondary towns.

---

### Option 3: Spacious & Upscale ($1,501 – $2,500 / mo)

- **Internal Slug**: `rent-budget-tier-3`
- **Full Label**: **"$1,501 – $2,500 / month"**
- **Short Label**: **"$1,500 – $2,500"**
- **Icon Concept**: `Lucide.Building2`
- **Description**: _"Prime coastal living in Europe; elite luxury with private amenities in emerging markets."_
- **User-Facing Detail Points**:
  - **In Value Havens (Southeast Asia, Latin America)**: Top-tier luxury living, expansive beachfront villas, or premier resort estates with dedicated services.
  - **In Mediterranean Hubs (Algarve, Costa del Sol, Italian lakes, Athens Riviera)**: Covers spacious 2 to 3-bedroom residences, sea-view flats, or private villas with pools.
  - **In High-Cost Capitals (France, UK, Australia, major hubs)**: Secures comfortable, standard 1 to 2-bedroom central city apartments.

---

### Option 4: Luxury & High-End ($2,501+ / mo)

- **Internal Slug**: `rent-budget-tier-4`
- **Full Label**: **"$2,501+ / month"**
- **Short Label**: **"$2,500+"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"Global access: premium residences in top world capitals and bespoke coastal retreats worldwide."_
- **User-Facing Detail Points**:
  - **In Value Havens**: Trophy estates, private hilltop sanctuaries, or luxury waterfront compounds with full staff.
  - **In Mediterranean Hubs**: Elite coastal villas with private pools, concierge services, and panoramic sea views.
  - **In High-Cost Capitals**: Unlocks premier central apartments, historic townhouses, and prime city districts without financial compromise.

---

## 3. Data Bridge & Scoring Integration

- **Conditioning**:
  - Displayed when user selects `rent` in the **Property** question (`scratch/matchmaker/questions/property/specification.md`).
- **Simulated Country Benchmark Evaluation**:
  - Evaluates against simulated `country.property.averageRent` (or expat median rent):
    - Tier 1 (`$500 – $900`): matches countries where median expat rent is `<= $900`.
    - Tier 2 (`$901 – $1,500`): matches countries where median expat rent is in range `($900, $1500]`.
    - Tier 3 (`$1,501 – $2,500`): matches countries where median expat rent is in range `($1500, $2500]`.
    - Tier 4 (`$2,501+`): matches high-rent destinations (`> $2500`) and removes rental cost penalties.
- **Cross-Check with Total Living Budget**:
  - Works in synergy with Question 2 (Living Budget) to ensure housing costs do not exceed total living expenditure.

---
