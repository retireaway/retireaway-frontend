# Question: Residency & Visa Pathways

---

## 1. Question Framing

### Titles

- **Full Title (Long)**: **"Which visa or residency pathway best fits your plans?"**  
  _Usage_: Primary question canvas, main card header
- **Short Title**: **"Visa Pathway"**  
  _Usage_: Navigation sidebar, step trackers, breadcrumbs, compact mobile topbars

### Descriptions

- **Full Description (Long)**: _"Countries offer different legal routes for long-term relocation. Choose the single primary pathway that best matches your financial situation and retirement profile."_  
  _Usage_: Primary question header subtext
- **Short Description**: _"Choose your primary visa or residency pathway."_  
  _Usage_: Mobile screen views, drawer subheaders

---

## 2. Options

### Option 1: Pension or statutory retirement visa

- **Internal Slug**: `retirement`
- **Full Label**: **"Pension or statutory retirement visa"**
- **Short Label**: **"Pension"**
- **Icon Concept**: `Lucide.Award`
- **Description**: _"Qualifying through a government or private pension, social security, or reaching a country's official retirement age."_
- **User-Facing Detail Points**:
  - Based on guaranteed monthly pension income or age milestones (e.g. Panama Jubilado, Thailand Non-O, Costa Rica Pensionado, Philippines SRRV).
  - Often unlocks dedicated senior benefits, duty-free household goods importation, and municipal discounts.
  - Straightforward paperwork requiring official pension award letters and background checks.

---

### Option 2: Passive income or independent means

- **Internal Slug**: `passive-income`
- **Full Label**: **"Passive income or independent means"**
- **Short Label**: **"Passive Income"**
- **Icon Concept**: `Lucide.TrendingUp`
- **Description**: _"Proving steady monthly income from investments, dividends, rental properties, royalties, or annuities."_
- **User-Facing Detail Points**:
  - Ideal for self-funded retirees who have not yet reached official statutory pension age.
  - Satisfies classic European and Latin American non-lucrative programs (e.g., Portugal D7, Spain Non-Lucrative Visa, France Visiteur, Italy Elective Residency).
  - Evaluated through bank statements, tax returns, or investment portfolio dividend distributions.

---

### Option 3: Liquid savings or bank deposit

- **Internal Slug**: `savings`
- **Full Label**: **"Liquid savings or bank deposit"**
- **Short Label**: **"Savings / Deposit"**
- **Icon Concept**: `Lucide.Landmark`
- **Description**: _"Depositing a lump sum in a local bank account or government-approved bond to secure residency."_
- **User-Facing Detail Points**:
  - Matches countries that grant residency based on available capital reserves rather than recurring monthly paychecks.
  - Common across Southeast Asia and Latin America (e.g. Philippines SRRV Classic, Panama Friendly Nations deposit, Spain wealth proof).
  - Capital remains your liquid asset in your own account while earning interest or fulfilling visa escrow rules.

---

### Option 4: Real estate or capital investment

- **Internal Slug**: `investment`
- **Full Label**: **"Real estate or capital investment"**
- **Short Label**: **"Investment"**
- **Icon Concept**: `Lucide.Building2`
- **Description**: _"Purchasing qualifying residential property or making a qualifying capital investment to gain residency."_
- **User-Facing Detail Points**:
  - Unlocks Golden Visa and investment residency programs (e.g., Greece Golden Visa, UAE 10-Year Golden Visa, Cyprus Fast-Track, Malta MPRP).
  - Directly bundles long-term legal residence with acquiring a private home, villa, or vacation asset.
  - Frequently features flexible or minimal in-country physical presence requirements.

---

## 3. Data Bridge & Scoring Integration

- **Question Slug**: `visas`
- **Interaction Pattern**: Single-select (User selects exactly 1 primary pathway).
- **Model Field**: `visas: 'retirement' | 'passive-income' | 'savings' | 'investment'`
- **Scoring Engine Integration**:
  - Matches and scores candidate destinations based on the availability, income thresholds, and processing rules of this specific visa track.
  - Destinations that do not offer the selected pathway are either penalized or flagged as requiring an alternative legal route.
