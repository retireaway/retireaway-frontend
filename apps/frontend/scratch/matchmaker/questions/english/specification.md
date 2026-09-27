# Question: English Proficiency & Comfort

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"How comfortable are you navigating daily life in a language other than English?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"English"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Communication is fundamental to feeling independent and secure abroad. Tell us your linguistic comfort zone so we can match you with destinations where healthcare, daily shopping, and bureaucracy feel manageable."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Your comfort level with navigating daily life and healthcare in English."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: English is essential

- **Internal Slug**: `essential`
- **Full Label**: **"English is essential"**
- **Short Label**: **"English Essential"**
- **Icon Concept**: `Lucide.MessageSquare`
- **Description**: _"I need English widely spoken for healthcare, official bureaucracy, and day-to-day interactions."_
- **User-Facing Detail Points**:
  - **Daily Routine**: Shopping, dining, banking, and public transit can be managed entirely in English without friction.
  - **Critical Services**: Guarantees fluent English-speaking doctors, hospital staff, legal advisors, and utility support.
  - **Target Destinations**: Native English-speaking nations (UK, Ireland, Canada, Australia, NZ, Belize, Malta) and high-proficiency global hubs (Netherlands, Nordics, Singapore, Malaysia, Cyprus).

---

### Option 2: Comfortable with basics & learning

- **Internal Slug**: `moderate`
- **Full Label**: **"Comfortable with basics & learning"**
- **Short Label**: **"Basic & Learning"**
- **Icon Concept**: `Lucide.Languages`
- **Description**: _"I'm happy to learn conversational local phrases, as long as English is available for healthcare and emergencies."_
- **User-Facing Detail Points**:
  - **Daily Routine**: Happy using everyday pleasantries, food vocabulary, and translation apps, while enjoying a gradual learning curve.
  - **Critical Services**: Requires reliable English in private clinics, expat legal offices, and popular coastal or urban hubs.
  - **Target Destinations**: Popular retiree favorites across Southern Europe (Portugal, Spain, Greece, Italy) and Central America (Costa Rica, Panama, Mexico).

---

### Option 3: Open to full local immersion

- **Internal Slug**: `flexible`
- **Full Label**: **"Open to full local immersion"**
- **Short Label**: **"Full Immersion"**
- **Icon Concept**: `Lucide.Compass`
- **Description**: _"I'm eager to learn a new language and embrace living like a local in authentic communities."_
- **User-Facing Detail Points**:
  - **Daily Routine**: Motivated by cultural integration, linguistic challenges, and living away from tourist-heavy or insulated expat bubbles.
  - **Critical Services**: Comfortable relying on translation tools, bilingual facilitators, or personal language study for administrative tasks.
  - **Target Destinations**: Unlocks all global destinations, including authentic regional towns in France, inland Spain/Italy, Colombia, Japan, and Vietnam.

---

## 3. Data Bridge & Scoring Integration

- **Mapping to `countries.json` (`country.englishUsage`)**:
  - `essential`: heavily boosts countries with `englishUsage: "Widely Spoken"` (Australia, Belize, Canada, Cyprus, Denmark, Finland, Ireland, Malaysia, Malta, Netherlands, New Zealand, Norway, Oman, Philippines, Singapore, Sweden, Switzerland, UAE, UK, US). Strongly penalizes destinations tagged `"Minimal"`.
  - `moderate`: matches countries with `englishUsage: "Commonly Used"` (Portugal, Spain, Greece, France, Germany, Austria, Croatia, Slovenia, etc.) and `"Basic Available"` (Costa Rica, Panama, Thailand), where English is standard in private healthcare and expat hubs.
  - `flexible`: removes all linguistic penalties, treating countries with `"Minimal"` English usage on an equal playing field.

---
