# Question: Expat Community Preference

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"How important is living near an active foreign expat community?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Expat Community"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"The presence of fellow international retirees affects how quickly you build a social circle, the availability of English-speaking services, and your day-to-day cultural immersion."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Preferred balance between international expat networks and local cultural immersion."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: High — Established Expat Hub

- **Internal Slug**: `community-expat-high`
- **Full Label**: **"High — Prefer established expat community"**
- **Short Label**: **"Large Expat Hub"**
- **Icon Concept**: `Lucide.Users`
- **Description**: _"A vibrant, active international community with instant social connections and English-speaking services."_
- **User-Facing Detail Points**:
  - **Social Integration**: Easiest transition; active clubs, social groups, volunteer organizations, and meetups from day one.
  - **Daily Convenience**: High concentration of English-speaking doctors, specialists, legal consultants, and international markets.
  - **Typical Destinations**: Algarve (Portugal), Costa del Sol (Spain), Lake Chapala (Mexico), Boquete (Panama), Chiang Mai (Thailand), Malta.

---

### Option 2: Moderate — Balanced Mix

- **Internal Slug**: `community-expat-moderate`
- **Full Label**: **"Moderate — Balanced local and expat mix"**
- **Short Label**: **"Balanced Mix"**
- **Icon Concept**: `Lucide.HeartHandshake`
- **Description**: _"Authentic local neighborhoods with an accessible foreign expat network nearby when needed."_
- **User-Facing Detail Points**:
  - **Social Integration**: Live alongside welcoming locals while keeping access to fellow international retirees for hobbies and social events.
  - **Daily Convenience**: Balanced blend of authentic local markets and modern healthcare, with English commonly understood in key services.
  - **Typical Destinations**: Valencia (Spain), Porto (Portugal), Cuenca (Ecuador), Athens (Greece), Da Nang (Vietnam).

---

### Option 3: Low — Full Local Immersion

- **Internal Slug**: `community-expat-low`
- **Full Label**: **"Low — Prefer full local immersion"**
- **Short Label**: **"Local Immersion"**
- **Icon Concept**: `Lucide.Compass`
- **Description**: _"True cultural immersion living primarily among locals away from foreign retiree enclaves."_
- **User-Facing Detail Points**:
  - **Social Integration**: Deep connection to local traditions, neighborhood daily rhythms, and authentic community life.
  - **Language & Lifestyle**: Ideal for retirees motivated to speak the local language and integrate into domestic social life.
  - **Typical Destinations**: Regional towns in France, inland Spain/Portugal, regional Italy, Slovenia, Georgia, small-town Japan.

---

## 3. Data Bridge & Scoring Integration

- **Mapping to `countries.json` (`country.retirementCommunity`)**:
  - `community-expat-high`: strongly boosts countries with `retirementCommunity: "Thriving Hub"` (Spain, Portugal, Mexico, Panama, Costa Rica, Thailand, Malaysia, Belize, Dominican Republic) and places with large English-speaking retiree infrastructure.
  - `community-expat-moderate`: matches countries with `retirementCommunity: "Growing Scene"` and `"Established"` (Croatia, Cyprus, Greece, Italy, France, Ecuador, Vietnam).
  - `community-expat-low`: removes expat hub requirements and rewards destinations with high cultural immersion and lower foreign saturation.

---
