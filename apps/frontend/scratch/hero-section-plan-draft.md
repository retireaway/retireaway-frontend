# Matchmaker Results: Top Match Hero Section (High-Fidelity Plan)

This document outlines the detailed, high-fidelity content and layout structure for the new Hero Section dedicated to the user's #1 match on the results page.

## Core Objective
The hero section must capitalize on the excitement of finding a top match by providing highly personalized reasoning, while clearly pitching the value of the new "Planning" workflow (Plan → Move → Settle) to drive clicks on the primary CTA.

---

## Layout & Content Structure (Example: Portugal)

We will use a spacious, two-column (or split-pane) layout to present this information cleanly without overwhelming the user.

### Left Column: The Match & The Pitch

**1. Kicker & Title**
*   **Kicker:** `🌟 YOUR TOP MATCH` (Small, uppercase, tracked out)
*   **Country Name:** `Portugal` (Large hero typography)
*   **Hero Image:** A high-quality, inspiring background or side-image of Portugal.

**2. The Score & Personalized Fit Summary**
Instead of just a number, we break down *why* it's the top match based on the user's quiz data.
*   **Score Badge:** `87 Match Score — Excellent Fit`
*   **The "Why" (Bullet points or checkmarks):**
    *   *✓ Fits your $2,800/mo budget with room to spare.*
    *   *✓ Strong public–private healthcare network.*
    *   *✓ Clear D7 visa path for your passive income profile.*
*   **Visual Breakdown (Mini progress bars):**
    *   Budget Fit: `[||||||||||  ] 92%`
    *   Healthcare: `[|||||||||   ] 88%`
    *   Visa Path: `[|||||||||   ] 85%`

**3. The "Start Planning" Value Proposition & CTA**
Rather than a standalone button, we explicitly tell the user what "Start Planning" means, pulling from the new workflow mockups.
*   **Pitch Heading:** `Turn this match into reality.`
*   **Pitch Copy:** `Start building your personalized roadmap to Portugal. We'll guide you step-by-step through the Plan, Move, and Settle stages—from checking your D7 visa eligibility to booking a scouting trip and securing a 12-month rental.`
*   **Primary CTA Button:** `[ Start Planning Your Move ]` (Prominent, high-contrast)
*   **Social Proof / Microcopy (under button):** `Join 2,400+ people currently planning a retirement in Portugal.`

---

### Right Column: Immediate Resources & Exploration

To prevent overwhelming the left column's conversion focus, the right side (or a clean bottom panel) will provide immediate exploration tools and introduce the partner network.

**1. Learn More (The Secondary CTA)**
*   **Text:** `Not ready to plan yet? Dive deep into the details of daily life, taxes, and healthcare.`
*   **Secondary CTA Button:** `[ Read the Full Portugal Guide ]` (Ghost button or text link)

**2. Vetted Partner Network Sneak Peek**
Showcasing real specialists adds immense credibility to the "Start Planning" promise.
*   **Section Title:** `Local Experts Ready to Help`
*   **Snippet 1 (Immigration):**
    *   *Role:* Visa & Immigration
    *   *Name:* Marques Immigration Law
    *   *Detail:* D7 & residency filings with a 98% approval rate.
*   **Snippet 2 (Relocation):**
    *   *Role:* Scouting & Settling
    *   *Name:* Lisbon Relocation Co.
    *   *Detail:* Document pre-checks, scouting trips, and local support.
*   **Teaser Text:** `When you start planning, you'll be able to connect directly with these vetted specialists to handle the heavy lifting.`

---

## Design Principles for this Section
1. **Scannability:** The personalized fit data must be easily digestible (use bullet points and small bars, not walls of text).
2. **Clear Intent:** The pitch for "Start Planning" must clearly define what the tool does (Plan, Move, Settle) so the user understands the value before clicking.
3. **Breathing Room:** By separating the conversion pitch (Left) from the exploration resources (Right), the user isn't paralyzed by choice.

## Implementation Design Document (Technical Spec)

This section translates the content plan into the specific React/Tailwind design language established in the `homepage-version-2.html` draft and `src/app/home/index.tsx`. The goal is to reuse the precise typography, color scheme, and component paradigms of the new brand identity.

### 1. Global Styling & Layout
*   **Container:** Use a standard `section` with `mx-auto max-w-310 px-8`.
*   **Grid System:** Utilize a two-column layout matching the homepage hero: `grid grid-cols-1 items-center gap-14 md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))]`.
*   **Typography Base:** The page relies heavily on the `Poppins` font family (via `font-sans`).
*   **Background:** The section will sit on `bg-brand-surface` (#f8f5ef).

### 2. Left Column: Typography & Badges
*   **Kicker (Your Top Match):** Render as a pill badge.
    *   *Classes:* `inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1.5 text-xs font-medium text-brand-primary`.
    *   *Accent:* Include a pulsing dot: `<span className="size-1.5 rounded-full bg-brand-primary" />`.
*   **Country Name:** Rendered as a massive, high-contrast heading.
    *   *Classes:* `text-4xl leading-10 font-semibold tracking-tighter text-balance md:text-5xl lg:text-6xl text-brand-text`.
*   **Pitch Heading:** A slightly smaller sub-heading, e.g., `text-2xl font-medium text-brand-text`.
*   **Paragraph/Text (The "Why" & Pitch Copy):**
    *   *Classes:* `text-lg leading-relaxed text-brand-text-muted max-w-120`.

### 3. Visual Breakdown & Progress Bars
*   **Match Score Badge:** 
    *   *Design:* `text-brand-primary font-semibold text-lg`.
*   **Fit Progress Bars:** Mimic the stage indicator from the homepage hero.
    *   *Container:* `grid grid-cols-5 gap-1.5 w-full max-w-xs`.
    *   *Active Bar segment:* `h-1.5 rounded-sm bg-brand-primary`.
    *   *Inactive Bar segment:* `h-1.5 rounded-sm bg-brand-base/10`.

### 4. Buttons (Primary & Secondary CTAs)
*   **Primary CTA (Start Planning):**
    *   *Classes:* `inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-7 py-4 text-base font-semibold text-brand-surface no-underline shadow-[0_12px_26px_-14px_rgba(28,59,48,0.75)] transition-colors hover:bg-brand-primary-dark`.
    *   *Icon:* Append `<Lucide.MoveRight className="size-5" />`.
*   **Secondary CTA (View Guide):**
    *   *Classes:* `inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-brand-base/20 bg-brand-surface-light px-7 py-4 text-base font-semibold text-brand-text no-underline transition-colors hover:border-brand-primary`.
*   **Social Proof Microcopy:**
    *   *Classes:* `text-xs text-brand-text-lighter mt-2 block`.

### 5. Right Column: Floating Cards & Content
*   **Main Hero Image:**
    *   *Container:* `relative flex min-h-95 items-start overflow-hidden rounded-2xl bg-black md:h-132`.
    *   *Image:* `size-full object-cover opacity-95`.
*   **Floating Vetted Partner Card:** Overlay a card on the image, exactly like the task list in the homepage hero.
    *   *Card Container:* `absolute right-auto -bottom-4 -left-4 flex w-9/10 max-w-xs flex-col gap-4 rounded-lg border border-brand-base/20 bg-brand-surface-light p-4 shadow-xl lg:-bottom-4 lg:-left-8 lg:p-6`.
    *   *Partner Rows:* Use `flex items-center justify-between gap-3`.
    *   *Partner Name:* `text-sm font-medium text-brand-text`.
    *   *Partner Subtext (Detail):* `text-xs text-brand-text-muted border-t border-brand-base/10 pt-3 mt-1`.
    *   *Urgency/Success Tag (e.g., 98% approval):* `rounded-full bg-brand-accent/10 px-2 py-1 text-xs font-semibold whitespace-nowrap text-brand-accent`.
