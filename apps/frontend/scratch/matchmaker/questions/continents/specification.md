# Question: Preferred Continents

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"Which continents are on your radar for retirement?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Continents"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Whether you have specific regions in mind or are drawn to several parts of the world, choosing the continents that appeal to you narrows down your destination search."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Continents and global regions that interest you for relocation."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Europe

- **Internal Slug**: `europe`
- **Full Label**: **"Europe"**
- **Short Label**: **"Europe"**
- **Icon Concept**: `Lucide.Castle`
- **Description**: _"Rich history, world-class healthcare, walkable cities, and diverse Mediterranean to Nordic lifestyles."_
- **User-Facing Detail Points**:
  - **Key Destinations**: Portugal, Spain, France, Italy, Greece, Cyprus, Croatia, Austria, Germany.
  - **Lifestyle Appeal**: Exceptional public infrastructure, high personal safety, ancient culture, and seamless regional travel.
  - **Residency Pathways**: Established passive-income routes (e.g. Portugal D7, Spain Non-Lucrative) and Golden Visa programs.

---

### Option 2: The Americas

- **Internal Slug**: `americas`
- **Full Label**: **"The Americas"**
- **Short Label**: **"Americas"**
- **Icon Concept**: `Lucide.Sun`
- **Description**: _"Vibrant cultures, tropical coastlines, low living costs, and convenient proximity to North America."_
- **User-Facing Detail Points**:
  - **Key Destinations**: Mexico, Costa Rica, Panama, Colombia, Belize, Dominican Republic, Ecuador, Uruguay.
  - **Lifestyle Appeal**: Warm welcoming communities, abundant biodiversity, and significant currency purchasing power.
  - **Residency Pathways**: World-renowned pensioner programs (e.g. Panama Pensionado, Costa Rica Pensionado) with accessible income thresholds.

---

### Option 3: Asia

- **Internal Slug**: `asia`
- **Full Label**: **"Asia"**
- **Short Label**: **"Asia"**
- **Icon Concept**: `Lucide.Palmtree`
- **Description**: _"Unmatched financial value, world-renowned hospitality, tropical islands, and rich ancient traditions."_
- **User-Facing Detail Points**:
  - **Key Destinations**: Thailand, Malaysia, Vietnam, Philippines, Indonesia (Bali), Japan, Taiwan.
  - **Lifestyle Appeal**: Ultra-affordable living, world-class private hospitals at a fraction of Western costs, and vibrant cuisine.
  - **Residency Pathways**: Dedicated long-stay retirement programs (e.g. Thailand Long Stay, Malaysia MM2H, Philippines SRRV).

---

### Option 4: Oceania

- **Internal Slug**: `oceania`
- **Full Label**: **"Oceania"**
- **Short Label**: **"Oceania"**
- **Icon Concept**: `Lucide.Waves`
- **Description**: _"Breathtaking natural beauty, English-speaking stability, pristine beaches, and relaxed outdoor living."_
- **User-Facing Detail Points**:
  - **Key Destinations**: Australia, New Zealand.
  - **Lifestyle Appeal**: World-leading safety indices, pristine clean environments, outdoor recreation, and familiar Western lifestyle.
  - **Residency Pathways**: Selective immigration routes; best suited for retirees with family ties, citizenship, or significant investment capital.

---

### Option 5: Africa & Middle East

- **Internal Slug**: `africa-middle-east`
- **Full Label**: **"Africa & Middle East"**
- **Short Label**: **"Africa & Middle East"**
- **Icon Concept**: `Lucide.Globe`
- **Description**: _"Historic Mediterranean coastlines, desert mountain landscapes, and dynamic modern hubs."_
- **User-Facing Detail Points**:
  - **Key Destinations**: Morocco, Tunisia, United Arab Emirates (Dubai/Abu Dhabi), Oman.
  - **Lifestyle Appeal**: Historic medinas, year-round sunshine, ultra-modern infrastructure in tax-free emirates, and strategic global flight connections.
  - **Residency Pathways**: Straightforward North African retiree permits and modern UAE/Oman long-term retiree and investor visas.

---

## 3. Data Bridge & Scoring Integration

- **Mapping to `countries.json` (`country.region`)**:
  - `europe`: matches countries where `country.region === "Europe"`.
  - `americas`: matches countries where `country.region === "Americas"`.
  - `asia`: matches countries where `country.region === "Asia"`.
  - `oceania`: matches countries where `country.region === "Oceania"`.
  - `africa-middle-east`: matches countries where `country.region === "Middle East & North Africa"`.
- **Filtering Logic**:
  - When one or more continents are selected, candidate countries must match at least one of the selected regions. Destinations located in unselected continents are filtered out from the final recommendations.

---
