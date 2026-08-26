# Matchmaker Results Page Redesign & "Start Planning" Flow

## 1. Overview & Goals
The goal of this redesign is to elevate the #1 match to create a stronger emotional connection and immediate call-to-action for the user, while simultaneously teasing our upcoming interactive planning/workflow features using a "fake door" approach. This will help validate user demand for the planning tools and drive sign-ups.

## 2. Matchmaker Results Page (Base State)

### A. The Hero Section (Top Match)
The top result will be transformed into a large, immersive hero card.
- **Visuals:** A high-quality, full-width (or container-wide) hero image/illustration of the top matched country.
- **Typography & Score:** The country name should be large and bold, accompanied prominently by the Match Score (e.g., "95% Match"). 
- **Summary Points:** Include 2-3 key highlights explaining *why* it's their top match (e.g., "Fits your $2,500/mo budget," "Top-tier healthcare," "Warm climate").
- **Primary CTA:** A prominent **"Start Planning"** button.
- **Secondary CTA:** A **"View Country Guide"** text link or secondary button linking directly to the country detail page.

### B. Secondary Matches & Gated Content (The "Login Wall")
- The remaining matches (2nd, 3rd, etc.) will be displayed as smaller, standard cards below the hero section.
- **The Fade Effect:** We will apply a CSS `backdrop-filter: blur()` and a semi-transparent gradient overlay that increases in opacity as the user scrolls down, effectively fading out the lower matches.
- **The Prompt:** Overlaid on this blurred section will be a clear prompt: *"Sign in to see your other matches"* or *"Unlock your full top 10 list by creating a free account."*
- **Action:** A "Sign Up / Log In" button that prompts the user to authenticate to view the rest of their results.

## 3. The "Start Planning" Flow

When a user clicks the primary **"Start Planning"** button on the top match hero card:

### A. Unauthenticated User Flow
1. **Redirect to Auth:** The user is taken to the Login/Sign Up page.
2. **Contextual Messaging:** The auth page will display dynamic messaging based on their intent. For example: *"Almost there! Log in or create a free account to start planning your retirement in [Country]."* (This can be passed via URL query parameters, e.g., `?intent=plan&country=pt`).
3. **Post-Auth Redirect:** Once successfully logged in or signed up, they are redirected to the "Coming Soon" planning page.

### B. Authenticated User Flow
If the user is already logged in, clicking the CTA takes them directly to the "Coming Soon" planning page.

## 4. The "Coming Soon" Planning Page

This page acts as the destination for the "fake door" test. It should look polished and explicitly detail the future value of the platform based on the new workflow mockups.

### A. Feature Teasers (The Pitch)
- **Messaging:** Explain that the interactive journey and planning tools for [Country] are currently in active development.
- **Visual Teasers:** Use screenshots or styled components from the `retireaway-workflow-mockup.html` to show what's coming:
  - Step-by-step task tracking (Plan → Move → Settle).
  - Visa deadlines and document checklists.
  - Progress and milestone tracking.

### B. Destination & Resource Snippets
While they wait for the full feature, provide immediate value:
- **Country Snippets:** Brief, scannable information about their top match (cost of living summary, visa options, healthcare quality).
- **CTA:** *"Read the full [Country] guide."*
- **Partner/Specialist Preview:** Introduce the concept of vetted partners. *"Soon, you'll be able to connect directly with vetted experts in [Country], from immigration lawyers to relocation scouts."* Display 1 or 2 sample expert profiles if available.

### C. The Comparison Hook
- Capitalize on their secondary matches by offering a comparison tool.
- **Messaging:** *"Not entirely sure about [Country 1]? See how it stacks up against your #2 match, [Country 2]."*
- **Action:** A CTA linking to the compare page, pre-populated with their #1 and #2 matches (e.g., `/compare?c1=portugal&c2=spain`).

## 5. Technical Implementation Steps

1. **Routing & State:**
   - Update the Matchmaker Results page to read the user's authentication state.
   - Implement query string parsing on the Auth pages to support contextual messaging (`?intent=...`).
2. **UI Components to Build/Modify:**
   - `TopMatchHeroCard`: The new large layout for the #1 match.
   - `GatedMatchesOverlay`: The gradient/blur wrapper for the secondary matches.
   - `ComingSoonPlanningView`: The new page layout for the fake-door landing page, incorporating the teaser assets.
3. **Data Fetching:**
   - Ensure the results query can efficiently return rich data for the top match (for the hero) and just enough data for the secondary matches to render behind the blur.
   - On the Coming Soon page, fetch both the 1st and 2nd match details to populate the Comparison Hook.
