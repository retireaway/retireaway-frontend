# Question: Relocation Timeline

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"When are you planning to make your move?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Timeline"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Whether you are ready to relocate in the near future or forward planning for down the road, your timeframe helps us highlight destinations with matching visa processing speeds and readiness."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Your target timeframe for relocating abroad."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Within 12 months

- **Internal Slug**: `year-1`
- **Full Label**: **"Within 12 months"**
- **Short Label**: **"< 1 year"**
- **Icon Concept**: `Lucide.CalendarCheck`
- **Description**: _"Ready to relocate in the near future; focusing on immediate visa processing, active rentals, and logistics."_
- **User-Facing Detail Points**:
  - Prioritizes destinations with swift, reliable visa processing times (e.g. 1–3 months) and open application windows.
  - Focuses on real-time rental market rates and immediate cost-of-living data.
  - Ideal for retirees ready to begin consulate document gathering, apostilles, and moving logistics.

---

### Option 2: 1–3 years

- **Internal Slug**: `year-1-3`
- **Full Label**: **"1–3 years"**
- **Short Label**: **"1–3 years"**
- **Icon Concept**: `Lucide.CalendarRange`
- **Description**: _"Active mid-term planning; researching top destinations, planning scouting trips, and organizing finances."_
- **User-Facing Detail Points**:
  - Perfect window to schedule in-person scouting trips and test different neighborhoods across seasons.
  - Allows time to downsize property back home, organize pension rollovers, and structure cross-border finances.
  - Keeps you informed on upcoming immigration updates, tax treaty shifts, and emerging expat communities.

---

### Option 3: 3–5 years

- **Internal Slug**: `year-3-5`
- **Full Label**: **"3–5 years"**
- **Short Label**: **"3–5 years"**
- **Icon Concept**: `Lucide.Hourglass`
- **Description**: _"Strategic forward planning; building language skills, tracking long-term trends, and growing nest eggs."_
- **User-Facing Detail Points**:
  - Provides a generous runway to learn a local language and build cultural fluency in advance.
  - Focuses on countries with demonstrated long-term political stability, dependable bilateral accords, and solid economic fundamentals.
  - Gives maximum flexibility to structure your retirement portfolio and tax timing before departure.

---

### Option 4: Just exploring

- **Internal Slug**: `undecided`
- **Full Label**: **"Just exploring"**
- **Short Label**: **"Exploring"**
- **Icon Concept**: `Lucide.Compass`
- **Description**: _"Gathering inspiration and discovering what’s possible without any fixed departure deadline."_
- **User-Facing Detail Points**:
  - Surfaces a broad spectrum of global destinations based purely on lifestyle, climate, and value.
  - Perfect for comparing different regions and establishing your international retirement benchmarks.
  - Zero pressure: explore, bookmark favorite destinations, and revisit as your plans evolve.

---

## 3. Data Bridge & Scoring Integration

- **Question Slug**: `timeline`
- **Interaction Pattern**: Single-select (User selects exactly 1 target timeframe).
- **Model Field**: `timeline: 'year-1' | 'year-1-3' | 'year-3-5' | 'undecided'`
- **Scoring Engine Integration**:
  - If `year-1`: prioritizes destinations with fast, predictable visa turnaround times (e.g. Costa Rica, Portugal D8/D7, Thailand DTV/O-A) and penalizes destinations with multi-year visa waiting queues or suspended investor categories.
  - If `year-1-3` or `year-3-5`: evaluates full long-term stability metrics and residency pathways without penalizing longer consular processing windows.
  - If `undecided`: neutral weighting across processing timelines, optimizing purely for user lifestyle, budget, and climate preferences.
