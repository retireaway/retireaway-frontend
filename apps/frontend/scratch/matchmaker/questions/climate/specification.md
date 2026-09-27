# Question: Climate & Weather Preference

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"What type of climate and temperature range do you prefer?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Climate"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Weather shapes your daily energy, outdoor lifestyle, seasonal rhythm, and heating/cooling costs. Select the climate environment that best supports your retirement well-being."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Preferred weather, temperature ranges, and seasonal changes."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Mediterranean

- **Internal Slug**: `mediterranean`
- **Full Label**: **"Mediterranean"**
- **Short Label**: **"Mediterranean"**
- **Icon Concept**: `Lucide.SunMedium`
- **Description**: _"Warm, dry summers and mild, wet winters with abundant year-round sunshine."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: Portugal, Southern Spain, Greece, Italy, Cyprus, Croatia, Malta, Montenegro, Tunisia.
  - **Lifestyle**: 300+ days of annual sunshine, ideal for coastal walks, cafe culture, and al fresco dining.
  - **Seasonal Feel**: Mild winters without snow or freezing coastal temperatures; warm, dry, low-humidity summers.

---

### Option 2: Tropical

- **Internal Slug**: `tropical`
- **Full Label**: **"Tropical"**
- **Short Label**: **"Tropical"**
- **Icon Concept**: `Lucide.Palmtree`
- **Description**: _"Warm and humid year-round with lush green landscapes and seasonal rainfall."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: Thailand, Costa Rica, Panama, Colombia, Philippines, Bali (Indonesia), Vietnam, Belize, Sri Lanka, Dominican Republic, Ecuador, Malaysia, Singapore.
  - **Lifestyle**: Year-round summer warmth (26°C–32°C / 78°F–90°F), eliminating the need for cold-weather clothing or home heating.
  - **Seasonal Feel**: Warm humid weather with defined dry and green/monsoon seasons that keep scenery lush and vibrant.

---

### Option 3: Temperate

- **Internal Slug**: `temperate`
- **Full Label**: **"Temperate"**
- **Short Label**: **"Temperate"**
- **Icon Concept**: `Lucide.Trees`
- **Description**: _"Moderate temperatures with four distinct, balanced seasons and comfortable summers."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: France, Germany, Austria, United Kingdom, Ireland, Czech Republic, Japan, New Zealand, Slovenia, South Korea, Switzerland, Denmark, Netherlands, Australia, Chile, Uruguay.
  - **Lifestyle**: Balanced four-season calendar—crisp autumn foliage, cozy winters, fresh springs, and non-oppressive summers.
  - **Seasonal Feel**: Traditional seasonal changes with standard home heating in winter and moderate summer warmth.

---

### Option 4: Arid

- **Internal Slug**: `arid`
- **Full Label**: **"Arid"**
- **Short Label**: **"Arid"**
- **Icon Concept**: `Lucide.Sun`
- **Description**: _"Hot, dry, and sunny year-round with minimal rainfall and low humidity."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: United Arab Emirates (Dubai, Abu Dhabi), Oman, Morocco.
  - **Lifestyle**: Almost continuous clear blue skies, desert warmth, sea breezes, and virtually zero rainy days.
  - **Seasonal Feel**: Very hot summers requiring high-grade indoor air conditioning, rewarded by warm, pleasant winter months.

---

### Option 5: Subtropical

- **Internal Slug**: `subtropical`
- **Full Label**: **"Subtropical"**
- **Short Label**: **"Subtropical"**
- **Icon Concept**: `Lucide.Flower2`
- **Description**: _"Warm, humid summers and mild, frost-free winters with lush year-round flora."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: Taiwan, along with subtropical island coastal microclimates.
  - **Lifestyle**: Verdant green mountain-and-coastal scenery, extended warm swimming seasons, and gentle winter months.
  - **Seasonal Feel**: Warm humid weather with noticeable mild seasonal transitions without freezing winter temperatures.

---

### Option 6: Cold

- **Internal Slug**: `cold`
- **Full Label**: **"Cold"**
- **Short Label**: **"Cold"**
- **Icon Concept**: `Lucide.Snowflake`
- **Description**: _"Low temperatures for much of the year; winters are long and snowy with crisp, mild summers."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: Norway, Sweden, Finland, Canada.
  - **Lifestyle**: Ideal for retirees sensitive to high heat and humidity who love pine forests, clean mountain air, and snowy landscapes.
  - **Seasonal Feel**: World-class indoor thermal insulation, clean district heating, and long, luminous Nordic summer days.

---

### Option 7: Mixed

- **Internal Slug**: `mixed`
- **Full Label**: **"Mixed"**
- **Short Label**: **"Mixed"**
- **Icon Concept**: `Lucide.Sparkles`
- **Description**: _"Diverse regional climates within a single country, from highland spring weather to coastal heat."_
- **User-Facing Detail Points**:
  - **Typical Destinations**: Mexico (highland spring in San Miguel de Allende vs. Caribbean beach heat in Cancun), Georgia, Turkey, United States.
  - **Lifestyle**: Allows you to pick your ideal microclimate (mountain spring, coastal warm, or four-season interior) within the same national borders.
  - **Seasonal Feel**: Regional flexibility depending on elevation, topography, and proximity to mountain ranges or oceans.

---

## 3. Data Bridge & Scoring Integration

- **Direct 1:1 Mapping to `countries.json` (`country.climate`)**:
  - `mediterranean`: exactly matches `country.climate === "Mediterranean"`.
  - `tropical`: exactly matches `country.climate === "Tropical"`.
  - `temperate`: exactly matches `country.climate === "Temperate"`.
  - `arid`: exactly matches `country.climate === "Arid"`.
  - `subtropical`: exactly matches `country.climate === "Subtropical"`.
  - `cold`: exactly matches `country.climate === "Cold"`.
  - `mixed`: exactly matches `country.climate === "Mixed"`.

---
