# Question: Preferred Living Setting & Environment

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"What type of setting or surroundings do you picture living in?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Setting"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Whether you thrive in the energy of a bustling metropolis, the relaxed rhythm of a coastal town, or the quiet beauty of the countryside, your surroundings define your daily retirement lifestyle."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Choose your preferred living environment and surroundings."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Bustling metropolis or big city

- **Internal Slug**: `city-large`
- **Full Label**: **"Bustling metropolis or big city"**
- **Short Label**: **"Big City"**
- **Icon Concept**: `Lucide.Building2`
- **Description**: _"Vibrant metropolitan living with world-class dining, top hospitals, direct transit, and rich arts & culture."_
- **User-Facing Detail Points**:
  - Immediate proximity to leading international tertiary hospitals, specialist medical clinics, and modern pharmacies.
  - Comprehensive public transit systems, eliminating the need, hassle, or expense of car ownership.
  - Boundless cultural life: world-class museums, concert halls, international cuisine, and energetic social venues.

---

### Option 2: Charming mid-sized city

- **Internal Slug**: `city-small`
- **Full Label**: **"Charming mid-sized city"**
- **Short Label**: **"Mid-Sized City"**
- **Icon Concept**: `Lucide.Building`
- **Description**: _"A balanced urban feel with full amenities, vibrant culture, and manageable crowds without big-city frenzy."_
- **User-Facing Detail Points**:
  - High-standard regional healthcare facilities and full municipal services at a lower cost than capital cities.
  - Highly walkable historic centers, relaxed neighborhood cafes, and lively local weekly markets.
  - A friendly, community-oriented pace of life with easier neighborhood integration and minimal traffic.

---

### Option 3: Picturesque town or historic village

- **Internal Slug**: `town-small`
- **Full Label**: **"Picturesque town or historic village"**
- **Short Label**: **"Town / Village"**
- **Icon Concept**: `Lucide.Home`
- **Description**: _"Charming, tight-knit community living with a peaceful daily pace, historic character, and local markets."_
- **User-Facing Detail Points**:
  - Peaceful, low-traffic streets where neighbors know each other and daily life moves at an unhurried pace.
  - Affordable living costs with traditional village bakeries, weekly fresh produce markets, and authentic local traditions.
  - Easy walking distance to town squares, village plazas, and scenic countryside borders.

---

### Option 4: Seaside town or coastal beach haven

- **Internal Slug**: `coastal`
- **Full Label**: **"Seaside town or coastal beach haven"**
- **Short Label**: **"Coastal Haven"**
- **Icon Concept**: `Lucide.Waves`
- **Description**: _"Relaxed seaside living with ocean breezes, beach promenades, fresh seafood, and al fresco dining."_
- **User-Facing Detail Points**:
  - Daily access to seaside promenades, waterfront cafes, swimming, boating, and year-round marine recreation.
  - The lifestyle and wellness benefits of clean sea air, abundant sunshine, and outdoor coastal walking.
  - Established international retiree communities along popular coastlines, ensuring accessible English services.

---

### Option 5: Tranquil countryside or nature retreat

- **Internal Slug**: `countryside`
- **Full Label**: **"Tranquil countryside or nature retreat"**
- **Short Label**: **"Countryside Retreat"**
- **Icon Concept**: `Lucide.Trees`
- **Description**: _"Tranquil rural landscapes, expansive natural beauty, fresh air, and spacious living away from urban hustle."_
- **User-Facing Detail Points**:
  - Maximum space, privacy, and peaceful greenery—ideal for gardening, hiking, and quiet personal hobbies.
  - Exceptional value for money on property size, acreage, and farm-to-table local living.
  - Pure mountain or valley air, minimal light pollution, starry night skies, and deep restorative quiet.

---

### Option 6: Idyllic island escape

- **Internal Slug**: `island`
- **Full Label**: **"Idyllic island escape"**
- **Short Label**: **"Island Escape"**
- **Icon Concept**: `Lucide.Palmtree`
- **Description**: _"Laid-back island pace surrounded by the sea, distinct maritime culture, and close-knit communities."_
- **User-Facing Detail Points**:
  - An intimate, carefree lifestyle centered on maritime leisure, coastal panoramas, and year-round vacation ambiance.
  - Strong community spirit where fellow expats and friendly locals form close, supportive bonds.
  - Ideal for retirees seeking an idyllic coastal haven with distinct island heritage and mild coastal breezes.

---

## 3. Data Bridge & Scoring Integration

- **Question Slug**: `setting`
- **Interaction Pattern**: Single-select (or multi-select if the user is open to multiple environments).
- **Model Field**: `setting: SettingSlug | SettingSlug[]`
- **Scoring Engine Integration**:
  - Matches countries with geographic regions, provinces, and expat hub cities that specialize in the selected setting.
  - Connects to destination regional taxonomy (e.g. coastal regions in Portugal/Spain, major metropolitan hubs like Tokyo/Madrid, or island destinations like Malta/Cyprus/Crete).
