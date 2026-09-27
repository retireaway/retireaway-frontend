# Question: Property Strategy (Rent vs. Purchase)

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"Are you planning to rent long-term or purchase property?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Property"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Property ownership rules for foreign nationals vary widely worldwide, impacting both your residency visa pathway and upfront capital commitments."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Determines property ownership visa routes and capital commitments."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Rent

- **Internal Slug**: `rent`
- **Full Label**: **"Rent long-term"**
- **Short Label**: **"Rent"**
- **Icon Concept**: `Lucide.KeyRound`
- **Description**: _"Moving with maximum flexibility without long-term capital lockup or property ownership bureaucracy."_
- **User-Facing Detail Points**:
  - Eliminates foreign property purchase restrictions, title taxes, and long-term capital risk.
  - Retains freedom to explore different neighborhoods or move easily if your lifestyle needs change.
  - Directly satisfies standard passive income and retirement visa requirements with a signed lease agreement.

---

### Option 2: Purchase property

- **Internal Slug**: `purchase`
- **Full Label**: **"Purchase property"**
- **Short Label**: **"Purchase"**
- **Icon Concept**: `Lucide.Home`
- **Description**: _"Acquiring real estate to establish permanent roots, build equity, or access investor visa routes."_
- **User-Facing Detail Points**:
  - Prioritizes destinations with clear freehold protections and transparent ownership rights for foreign buyers.
  - Unlocks property-based residency pathways and Golden Visas where available.
  - Guarantees permanent security of tenure without landlord lease renewals or rental inflation.

---

### Option 3: Open to either

- **Internal Slug**: `either`
- **Full Label**: **"Open to either"**
- **Short Label**: **"Either"**
- **Icon Concept**: `Lucide.Scale`
- **Description**: _"Flexible between renting first or purchasing once settled, keeping all residency and housing options open."_
- **User-Facing Detail Points**:
  - Ideal for testing a destination by renting initially with the intention to buy once familiar with local neighborhoods.
  - Keeps all residency pathways open, from lease-based pensionado visas to direct real estate investment routes.
  - Allows the matching engine to consider both rental market affordability and foreign freehold purchase opportunities.

---

## 3. Data Bridge & Scoring Integration

- **Scoring Engine Integration**:
  - If `rent`: matches destinations with strong rental protections and straightforward lease-based retirement visas (e.g., Portugal, Spain, Costa Rica).
  - If `purchase`: penalizes countries that restrict foreign freehold land ownership (e.g., Thailand, New Zealand) and boosts countries offering open foreign freehold rights and real estate investor visas (e.g., Greece, Spain, UAE).
  - If `either`: evaluates both rental affordability and purchase viability without penalizing either pathway; triggers both rent and purchase budget questions (or defaults to general housing budget) depending on questionnaire branching logic.

---
