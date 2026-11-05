# Ory Landing Page — Comprehensive Design System & Compositional Specification (`DESIGN.md`)

> **Reference Target**: [ory/home/reference/home.png](file:///home/jeremiah/code/jeremiah/sandbox/design-replication/ory/home/reference/home.png) (`1839px × 9624px`)  
> **Production Implementation**: [ory/home/src/index.html](file:///home/jeremiah/code/jeremiah/sandbox/design-replication/ory/home/src/index.html)  
> **Primary Design Paradigm**: Exposed Architectural Blueprint Grid (`1px` structural hairlines), High-Contrast Polarity Alternation (Crisp White `#ffffff` vs. Deep Slate `#0f172a` & Obsidian `#020617`), and Strict Modular Composability.

---

## Table of Contents

1. [Conceptual Layering Philosophy & Compositional Architecture](#1-conceptual-layering-philosophy--compositional-architecture)
2. [Layer 0: Global Foundations, Theme, Grid Scaffolding & Design Tokens](#2-layer-0-global-foundations-theme-grid-scaffolding--design-tokens)
   - [0.1 Viewport & Exposed Architectural Grid System](#01-viewport--exposed-architectural-grid-system)
   - [0.2 Vertical Pageflow & 17-Section Coordinate Map](#02-vertical-pageflow--17-section-coordinate-map)
   - [0.3 Color System & Theme Polarity Tokens](#03-color-system--theme-polarity-tokens)
   - [0.4 Typography Scale & Hierarchy](#04-typography-scale--hierarchy)
   - [0.5 Spacing, Padding & Border Radius Matrix](#05-spacing-padding--border-radius-matrix)
   - [0.6 Layer 0 Base Scaffolding Sandbox](#06-layer-0-base-scaffolding-sandbox)
3. [Layer 1: Atomic Primitives & Micro-Components](#3-layer-1-atomic-primitives--micro-components)
   - [1.1 Buttons & Interactive Controls](#11-buttons--interactive-controls)
   - [1.2 Badges, Tags & Status Pills](#12-badges-tags--status-pills)
   - [1.3 Typography Primitives](#13-typography-primitives)
   - [1.4 Backgrounds, Canvases & Decorative Surfaces](#14-backgrounds-canvases--decorative-surfaces)
   - [1.5 Icons, Brand Marks & Isometric 3D Vector Graphics](#15-icons-brand-marks--isometric-3d-vector-graphics)
   - [1.6 Form Inputs & Bordered Action Link Rows](#16-form-inputs--bordered-action-link-rows)
4. [Layer 2: Composite Molecules, Lists, Cards & Widgets](#4-layer-2-composite-molecules-lists-cards--widgets)
   - [2.1 Hero Telemetry Dashboard Cards](#21-hero-telemetry-dashboard-cards)
   - [2.2 Solution, Deployment & Feature Cards](#22-solution-deployment--feature-cards)
   - [2.3 Case Study & Testimonial Composites](#23-case-study--testimonial-composites)
   - [2.4 Lists, Accordions, Code Windows & Directory Structures](#24-lists-accordions-code-windows--directory-structures)
5. [Layer 3: Full Page Sections (Macro-Organisms)](#5-layer-3-full-page-sections-macro-organisms)
   - [3.1 Top Announcement Bar](#31-top-announcement-bar)
   - [3.2 Main Navigation Header](#32-main-navigation-header)
   - [3.3 Hero Section](#33-hero-section)
   - [3.4 Brand Logo Marquee Strip](#34-brand-logo-marquee-strip)
   - [3.5 Value Proposition Statement Section](#35-value-proposition-statement-section)
   - [3.6 IAM Solutions Section](#36-iam-solutions-section)
   - [3.7 Flexible IAM Deployment Section](#37-flexible-iam-deployment-section)
   - [3.8 Client Case Studies Section](#38-client-case-studies-section)
   - [3.9 OpenAI Executive Quote Section](#39-openai-executive-quote-section)
   - [3.10 Ory in Numbers Section](#310-ory-in-numbers-section)
   - [3.11 Why Customers Choose Ory Section](#311-why-customers-choose-ory-section)
   - [3.12 Make Identity Your Own Section](#312-make-identity-your-own-section)
   - [3.13 Forbes CEO Quote Section](#313-forbes-ceo-quote-section)
   - [3.14 Recent Articles & Updates Section](#314-recent-articles--updates-section)
   - [3.15 Try Ory Today CTA Section](#315-try-ory-today-cta-section)
   - [3.16 Ory FAQ Section](#316-ory-faq-section)
   - [3.17 Three-Tier Global Footer](#317-three-tier-global-footer)
6. [Layer 4: Master Pageflow Assembly & Compositional Rules](#6-layer-4-master-pageflow-assembly--compositional-rules)

---

## 1. Conceptual Layering Philosophy & Compositional Architecture

The Ory landing page is engineered as a **strictly composable, four-layer design system**. Rather than treating sections as monolithic blocks, every visual region on the `9624px`-tall page is constructed by combining lower-level primitives into mid-level molecules, which are then slotted into structural grid organisms.

```mermaid
flowchart TD
  subgraph L0["Layer 0: Global Foundations & Scaffolding"]
    T0["Color Polarity Tokens<br/>(#ffffff / #0f172a / #020617)"]
    T1["Typography Scale<br/>(Inter + JetBrains Mono)"]
    T2["1229px Structural Spine<br/>& 1px Exposed Hairlines"]
  end

  subgraph L1["Layer 1: Atomic Primitives"]
    A1["Buttons & Switches<br/>(.btn-pill-*, .nav-btn, .dash-toggle)"]
    A2["Badges & Metadata Tags<br/>(.announcement-new, .numbers-badge, .article-meta)"]
    A3["Typography Primitives<br/>(.hero-title, .case-stat-num, .quote-text)"]
    A4["Surface Canvases<br/>(.bg-dots, .quote-arcs-svg, .why-blurred-box)"]
    A5["Vector Icons & 3D Stacks<br/>(.ory-logo, .iam-card-icon, Isometric SVGs)"]
    A6["Inputs & Bordered Link Rows<br/>(.footer-news-input, .make-link-row)"]
  end

  subgraph L2["Layer 2: Composite Molecules & Lists"]
    M1["Telemetry Dashboard Cards<br/>(Control Plane, Tool Calls, Owners)"]
    M2["Solution & Deployment Cards<br/>(.iam-card, .deploy-card, .why-feature)"]
    M3["Case Study & Quote Panels<br/>(.case-col, .quote-right)"]
    M4["Lists, Feeds & Accordions<br/>(.articles-list, .faq-list, .make-links-list)"]
    M5["Code Window & Footer Columns<br/>(.make-code-window, .footer-col)"]
  end

  subgraph L3["Layer 3: Full Page Sections (17 Macro-Organisms)"]
    S1["Header Stack (Announcement + Navbar + Hero + Logo Strip)"]
    S2["Core Product Stack (Value Statement + IAM Solutions + Deployment)"]
    S3["Social Proof Stack (Case Studies + OpenAI Quote + Ory in Numbers)"]
    S4["Architecture & Dev Stack (Why Ory + Make Identity Your Own + Forbes Quote)"]
    S5["Conversion & Editorial Stack (Articles + Try Ory CTA + FAQ + Footer)"]
  end

  L0 --> L1
  L1 --> L2
  L2 --> L3
```

### Core Architectural Principles

1. **The Exposed Structural Spine (`1229px`)**: Almost every section shares a centered `1229px` container (`x = 305px` to `x = 1533px` on an `1839px` viewport) bounded on the left and right by continuous `1px` vertical hairlines. When sections stack vertically, their left and right borders align to the exact pixel, creating two continuous vertical rails running down the entire `9624px` page.
2. **Polarity-Driven Border Inversion**:
   - On **Light Sections (`#ffffff`)**, all structural borders (container rails, column dividers, full-bleed section dividers) are `1px solid #0f1729`.
   - On **Dark Sections (`#0f172a` and `#020617`)**, all structural borders invert to `1px solid #ffffff` (with `#67e8f9` cyan rails on the top announcement bar).
3. **Zero-Margin Grid Cells with Standardized `26px` Horizontal Inset**:
   - Structural cards and columns do **not** use floating margins or rounded card boxes (except for the internal dark UI telemetry widgets in the Hero). Instead, columns touch edge-to-edge, separated by `1px` hairlines, and internal content is inset by a standardized **`26px` horizontal padding** from the nearest structural hairline.

---

## 2. Layer 0: Global Foundations, Theme, Grid Scaffolding & Design Tokens

### 0.1 Viewport & Exposed Architectural Grid System

```
|<-------------------------------------- 1839px Reference Viewport -------------------------------------->|
|<-- 305px Gutter -->|<-------------------------- 1229px Container -------------------------->|<-- 305px -->|
x=0                x=305                                                                   x=1533      x=1839
                     |                                                                        |
                     |======================= 1/1 Full Container (1227px) ====================|
                     |                           |                                            |
                     |==== 1/2 Left (613.5px) ===|=== 1/2 Right (613.5px) ====================|
                     |                  x=919 (1px divider)                                   |
                     |                                                                        |
                     |== 1/3 (409px) ==|== 1/3 (409px) ==|== 1/3 (409px) =====================|
                     |               x=714             x=1124                                 |
                     |                                                                        |
                     |= 1/4 (306.75) =|= 1/4 (306.75) =|= 1/4 (306.75) =|= 1/4 (306.75) ======|
                     |              x=612            x=919            x=1226                  |
                     |                                                                        |
                     |========= 5/8 Quote Left (768px) =========|=== 3/8 Arcs Right (459px) ==|
                     |                                        x=1073                          |
```

| Grid Configuration                     | CSS Grid Definition                             | Column Widths (Inside `1229px` Spine)                   | Vertical Divider X-Coordinates                          | Used In Sections                                                     |
| :------------------------------------- | :---------------------------------------------- | :------------------------------------------------------ | :------------------------------------------------------ | :------------------------------------------------------------------- |
| **1-Column Full**                      | `block` / `flex`                                | `1227px` (`1229px` minus `2px` outer rails)             | `x = 305`, `x = 1533`                                   | Announcement, Navbar, Control Statement, Section Headers             |
| **2-Column Symmetric (`50/50`)**       | `grid-template-columns: 613.5px 613.5px`        | `613.5px` + `613.5px`                                   | `x = 305`, `x = 919`, `x = 1533`                        | Hero, Case Studies, Why Customers Choose Ory, Make Identity Your Own |
| **3-Column Symmetric (`33/33/33`)**    | `grid-template-columns: 409px 409px 409px`      | `409px` × 3                                             | `x = 305`, `x = 714`, `x = 1124`, `x = 1533`            | IAM Solutions Cards & Links, Flexible IAM Deployment Cards           |
| **4-Column Symmetric (`25/25/25/25`)** | `grid-template-columns: repeat(4, 306.75px)`    | `306.75px` × 4                                          | `x = 305`, `x = 612`, `x = 919`, `x = 1226`, `x = 1533` | Ory in Numbers Metrics Row                                           |
| **Asymmetric Quote (`5/8 + 3/8`)**     | `grid-template-columns: 768px 459px`            | `768px` (Left) + `459px` (Right)                        | `x = 305`, `x = 1073`, `x = 1533`                       | OpenAI Quote Section, Forbes CEO Quote Section                       |
| **Asymmetric Editorial (`2/3 + 1/3`)** | `grid-template-columns: 768px 384px; gap: 25px` | `768px` (Left) + `25px` gap + `384px` (Right)           | `x = 305`, `x = 1533` (internal top borders)            | Recent Articles & Updates                                            |
| **Asymmetric CTA (`1/2 + 1/4 + 1/4`)** | `grid-template-columns: 613.5px 307px 306.5px`  | `613.5px` + `307px` + `306.5px`                         | `x = 305`, `x = 919`, `x = 1226` (bg split), `x = 1533` | Try Ory Today CTA Section                                            |
| **5-Column Footer Directory**          | `position: absolute` offsets                    | Offsets at `137px`, `345px`, `568px`, `864px`, `1047px` | `x = 305`, `x = 1533`                                   | Footer Top Directory                                                 |

---

### 0.2 Vertical Pageflow & 17-Section Coordinate Map

Every section on the page has an exact vertical position and pixel height:

| #        | Section Name                     | Y-Start (`px`) | Y-End (`px`) | Total Height (`px`) | Surface Theme         | Full-Width Horizontal Borders           | Container Rail Color |
| :------- | :------------------------------- | :------------- | :----------- | :------------------ | :-------------------- | :-------------------------------------- | :------------------- |
| **3.1**  | **Top Announcement Bar**         | `0`            | `29`         | `29px`              | Dark (`#0f172a`)      | None                                    | Cyan (`#67e8f9`)     |
| **3.2**  | **Main Navigation Header**       | `29`           | `91`         | `62px`              | Light (`#ffffff`)     | Bottom `1px #0f1729` (`y=90`)           | Dark (`#0f1729`)     |
| **3.3**  | **Hero Section**                 | `91`           | `756`        | `665px`             | Light + Dark Canvas   | Bottom `1px #0f1729` (`y=755`)          | Dark (`#0f1729`)     |
| **3.4**  | **Brand Logo Marquee Strip**     | `756`          | `816`        | `60px`              | Light (`#ffffff`)     | Bottom `1px #0f1729` (`y=815`)          | None (Full-bleed)    |
| **3.5**  | **"Control..." Value Statement** | `816`          | `1176`       | `360px`             | Light (`#ffffff`)     | Transitions to Dark at `y=1176`         | Dark (`#0f1729`)     |
| **3.6**  | **IAM Solutions Section**        | `1176`         | `1680`       | `504px`             | Dark (`#0f172a`)      | Bottom `1px #ffffff` (`y=1679`)         | White (`#ffffff`)    |
| **3.7**  | **Flexible IAM Deployment**      | `1680`         | `2557`       | `877px`             | Dark (`#0f172a`)      | Transitions to Light at `y=2557`        | White (`#ffffff`)    |
| **3.8**  | **Client Case Studies**          | `2557`         | `3021`       | `464px`             | Light (`#ffffff`)     | Bottom `1px #0f1729` (`y=3020`)         | Dark (`#0f1729`)     |
| **3.9**  | **OpenAI Executive Quote**       | `3021`         | `3534`       | `513px`             | Light (`#ffffff`)     | Transitions to Dark at `y=3534`         | Dark (`#0f1729`)     |
| **3.10** | **Ory in Numbers**               | `3534`         | `4147`       | `613px`             | Dark Glow (`#0f172a`) | Transitions to Light at `y=4147`        | White (`#ffffff`)    |
| **3.11** | **Why Customers Choose Ory**     | `4147`         | `5971`       | `1824px`            | Light + Dotted Right  | Bottom `1px #0f1729` (`y=5970`)         | Dark (`#0f1729`)     |
| **3.12** | **Make Identity Your Own**       | `5971`         | `6811`       | `840px`             | Light + Dotted/Code   | Bottom `1px #0f1729` (`y=6810`)         | Dark (`#0f1729`)     |
| **3.13** | **Forbes CEO Quote**             | `6811`         | `7323`       | `512px`             | Light (`#ffffff`)     | Bottom `1px #0f1729` (`y=7322`)         | Dark (`#0f1729`)     |
| **3.14** | **Recent Articles & Updates**    | `7323`         | `8051`       | `728px`             | Light (`#ffffff`)     | Bottom `1px #0f1729` (`y=8050`)         | Dark (`#0f1729`)     |
| **3.15** | **Try Ory Today CTA**            | `8051`         | `8513`       | `462px`             | Dark + Pastel Mesh    | Top & Bottom `1px #0f1729`              | White (`#ffffff`)    |
| **3.16** | **Ory FAQ Section**              | `8513`         | `8932`       | `419px`             | Light (`#ffffff`)     | Transitions to `#020617` (`y=8932`)     | Dark (`#0f1729`)     |
| **3.17** | **Three-Tier Global Footer**     | `8932`         | `9624`       | `692px`             | Obsidian (`#020617`)  | Internal `1px #ffffff` (`y=9415, 9576`) | White (`#ffffff`)    |

---

### 0.3 Color System & Theme Polarity Tokens

#### A. Core Surface & Structural Tokens

| CSS Custom Property / Token | Hex Value | RGB                  | Usage Specification                                                                                                       |
| :-------------------------- | :-------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| `--bg-light`                | `#ffffff` | `rgb(255, 255, 255)` | Primary light section background, card surface, and inverted button background.                                           |
| `--bg-dots-surface`         | `#f8fafc` | `rgb(248, 250, 252)` | Base surface for dotted architectural matrix columns (Hero bottom right, Why Ory right, Make Identity right).             |
| `--bg-dark`                 | `#0f172a` | `rgb(15, 23, 42)`    | Primary dark section background (Announcement, IAM Solutions, Deployment, Ory in Numbers, Try Ory CTA, Newsletter input). |
| `--bg-darker`               | `#020617` | `rgb(2, 6, 23)`      | Deepest obsidian background (Global Footer, Code Window header bar, `Ory in numbers` eyebrow badge).                      |
| `--border-dark`             | `#0f1729` | `rgb(15, 23, 41)`    | `1px` structural hairline border across all light sections.                                                               |
| `--border-light`            | `#ffffff` | `rgb(255, 255, 255)` | `1px` structural hairline border across all dark and obsidian sections.                                                   |
| `--border-subtle`           | `#e1e7ef` | `rgb(225, 231, 239)` | `1px` border on navbar action buttons (`Contact`, `Login`, `Get Started`) and outline pill buttons.                       |

#### B. Brand Accent & Highlight Tokens

| Token Name             | Hex Value | Usage Specification                                                                                                                                                                                                               |
| :--------------------- | :-------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--accent-indigo`      | `#5048e5` | Primary brand indigo used for hero display highlight (`Ory Agent Security`), value keywords (`Control`, `API-first`, `scale`), case study metrics (`80%`, `8-10%`, `$200,000`, `20%`), pull-quote marks (`“`), and feature icons. |
| `--accent-indigo-arc`  | `#635bff` | `0.9px` stroke color for concentric circle geometry in the OpenAI and Forbes quote panels.                                                                                                                                        |
| `--accent-cyan`        | `#59c8da` | Secondary brand cyan used on dark sections (`our stats speak for themselves`, `Start for free`).                                                                                                                                  |
| `--accent-cyan-bright` | `#67e8f9` | High-luminance cyan for `New` announcement text and top bar `1px` side border rails.                                                                                                                                              |
| `--accent-cyan-icon`   | `#38bdf8` | Cyan stroke color for 16px icons inside the Dark IAM Solutions cards.                                                                                                                                                             |
| `--accent-cyan-arc`    | `#4ba7b8` | `1px` stroke color for concentric arcs in the middle column of `Try Ory today`.                                                                                                                                                   |
| `--btn-dark`           | `#1d283a` | Primary dark pill button fill (`Get started`, `Case Studies`).                                                                                                                                                                    |

#### C. Dashboard, Code Syntax & Isometric Palette Tokens

| Context                 | Token / Element                                        | Hex Values                                                                                                                    |
| :---------------------- | :----------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| **Hero Dashboard UI**   | Card Fill / Header Fill / Border                       | Fill: `#1d293a`, Dark Header/Footer: `#0f1629`, Card Border: `#3c485e`, Divider: `#2e3b4f`                                    |
| **Hero Tool Call Bars** | Claude / Codex / Gemini / OpenCode / OpenClaw / Cline  | `#e06c4f` (Orange), `#10b981` (Emerald), `#6366f1` (Indigo), `#eab308` (Yellow), `#22d3ee` (Cyan), `#64748b` (Slate)          |
| **NodeJS Code Window**  | Header / Body / Comment / Keyword / Fn / String / Prop | Header: `#020617`, Body: `#111729`, Comment: `#6e7681`, Keyword: `#ff7b72`, Fn: `#d2a8ff`, String: `#a5d6ff`, Prop: `#79c0ff` |
| **3D Isometric Stacks** | Layer 1..6 + Frosted Cap                               | Blue `#3b82f6`, Pink `#ec4899`, Red `#dc2626`, Orange `#ea580c`, Gold `#d97706`, Green `#00b84c`, Frosted Cyan `#8ccdcb`      |

---

### 0.4 Typography Scale & Hierarchy

The design uses two font families loaded from Google Fonts:

- **Primary UI & Editorial Sans**: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Code & Technical Monospace**: `'JetBrains Mono', monospace`

| Typographic Role             | CSS Class                                                                                       | Font Family      | Size (`px`)     | Line Height | Letter Spacing | Weight      | Color (Light / Dark)            |
| :--------------------------- | :---------------------------------------------------------------------------------------------- | :--------------- | :-------------- | :---------- | :------------- | :---------- | :------------------------------ |
| **Hero Display H1**          | `.hero-title`                                                                                   | `Inter`          | `51.5px`        | `1.04`      | `-0.032em`     | `400`       | `#0f172a` + `#5048e5`           |
| **CTA Display H2**           | `.cta-heading`                                                                                  | `Inter`          | `51.0px`        | `1.06`      | `-0.028em`     | `400`       | `#ffffff` + `#59c8da`           |
| **Case Study Metric**        | `.case-stat-num`                                                                                | `Inter`          | `47.0px`        | `1.00`      | `-0.030em`     | `400`       | `#5048e5`                       |
| **Global Stat Value**        | `.numbers-stat-val`                                                                             | `Inter`          | `46.0px`        | `1.00`      | `-0.025em`     | `400`       | `#ffffff`                       |
| **Value Statement H2**       | `.control-heading`                                                                              | `Inter`          | `35.5px`        | `1.14`      | `-0.025em`     | `400`       | `#0f172a` + `#5048e5`           |
| **Section Heading H2**       | `.iam-title`, `.deploy-title`, `.cases-title`, `.why-title`, `.make-title`, `.articles-heading` | `Inter`          | `35.0px`        | `1.12`      | `-0.022em`     | `400`       | `#0f172a` or `#ffffff`          |
| **Pull-Quote Text**          | `.quote-text`                                                                                   | `Inter`          | `35.0px`        | `1.13`      | `-0.024em`     | `400`       | `#0f172a`                       |
| **FAQ Section H2**           | `.faq-heading`                                                                                  | `Inter`          | `24.0px`        | `1.20`      | `-0.020em`     | `400`       | `#0f172a`                       |
| **Card / Feature H3**        | `.iam-card-title`, `.why-feature-title`, `.article-featured-title`, `.article-list-title`       | `Inter`          | `15.5px`        | `1.32`      | `-0.010em`     | `400–500`   | `#0f172a` or `#ffffff`          |
| **Section Lead Copy**        | `.hero-desc`, `.iam-lead`, `.deploy-sub`, `.why-lead`, `.make-lead`                             | `Inter`          | `15.0px–15.2px` | `1.46`      | `-0.010em`     | `400`       | `#0f172a`, `#1e293b`, `#ffffff` |
| **Bordered Action Link**     | `.case-link-cell`, `.quote-footer-row`, `.make-link-row`                                        | `Inter`          | `13.5px`        | `1.00`      | `0`            | `400`       | `#0f172a`                       |
| **Nav & Pill Buttons**       | `.nav-links`, `.btn-pill-*`, `.nav-btn`                                                         | `Inter`          | `12.0px–12.5px` | `1.00`      | `-0.010em`     | `400–500`   | `#0f172a` or `#ffffff`          |
| **Card Body / FAQ / Footer** | `.iam-card-desc`, `.why-feature-desc`, `.deploy-card-text`, `.faq-item`, `.footer-col a`        | `Inter`          | `11.2px–11.5px` | `1.56–2.02` | `0`            | `400`       | `#334155`, `#cbd5e1`, `#8794aa` |
| **Code Snippet Body**        | `.make-code-body`                                                                               | `JetBrains Mono` | `11.2px`        | `1.56`      | `0`            | `400`       | `#e6edf3` (syntax tokens)       |
| **Micro Metadata Tag**       | `.article-meta`                                                                                 | `Inter`          | `9.0px`         | `1.00`      | `0`            | `600 / 400` | `#0f172a` / `#64748b`           |

---

### 0.5 Spacing, Padding & Border Radius Matrix

- **Standard Structural Cell Horizontal Padding**: `26px` (`padding-left: 26px; padding-right: 26px`). Almost every text column, header bar, card, and footer bar aligns its left edge `26px` inside the `x = 305px` or `x = 919px` vertical grid line (`x = 331px` / `x = 945px`).
- **Standard Section Top Editorial Offset**: `98px–103px` (`padding-top: 102px`) for major light and dark content sections (`Control`, `Deploy`, `Why Ory`, `Make Identity`, `Recent Articles`, `FAQ`).
- **Compact Section Top Offset**: `49px–52px` for dense multi-row sections (`IAM Solutions Header`, `Ory in Numbers`, `Footer 5-Column Directory`).
- **Border Radius Scale**:
  - `0px`: All structural grid cells, sections, code window, and blurred preview container.
  - `2px–3px`: Micro badges (`.numbers-badge`), author avatars (`.quote-avatar`), dark square arrow button (`.article-arrow-btn`).
  - `4px`: Navbar action buttons (`.nav-btn`), article thumbnail (`.article-thumb`), newsletter email input & submit button (`.footer-news-input`, `.footer-news-submit`), system status badge.
  - `10px`: Hero right telemetry dashboard cards (`.dash-card`).
  - `9999px` (Full Pill): Primary CTA buttons (`.btn-pill-*`) and Observe Mode toggle switch (`.dash-toggle`).

---

### 0.6 Layer 0 Base Scaffolding Sandbox

Copy and paste this standalone HTML snippet to view the **Layer 0 Exposed Architectural Grid & Theme Polarity Scaffolding** in isolation:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Layer 0 — Base Grid Scaffolding Sandbox</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      :root {
        --bg-light: #ffffff;
        --bg-dark: #0f172a;
        --bg-darker: #020617;
        --border-dark: #0f1729;
        --border-light: #ffffff;
        --accent-indigo: #5048e5;
        --accent-cyan: #59c8da;
        --accent-cyan-bright: #67e8f9;
        --container-width: 1229px;
      }
      body {
        font-family: "Inter", sans-serif;
        background: var(--bg-light);
        color: var(--bg-dark);
        min-width: 1280px;
      }
      .section-light {
        width: 100%;
        background: var(--bg-light);
        color: var(--bg-dark);
      }
      .section-dark {
        width: 100%;
        background: var(--bg-dark);
        color: #ffffff;
      }
      .section-darker {
        width: 100%;
        background: var(--bg-darker);
        color: #ffffff;
      }
      .bb-dark {
        border-bottom: 1px solid var(--border-dark);
      }
      .bb-light {
        border-bottom: 1px solid var(--border-light);
      }
      .container {
        width: var(--container-width);
        margin: 0 auto;
        position: relative;
      }
      .container-bordered-dark {
        border-left: 1px solid var(--border-dark);
        border-right: 1px solid var(--border-dark);
      }
      .container-bordered-light {
        border-left: 1px solid var(--border-light);
        border-right: 1px solid var(--border-light);
      }
      .container-bordered-cyan {
        border-left: 1px solid var(--accent-cyan-bright);
        border-right: 1px solid var(--accent-cyan-bright);
      }
      .grid-2 {
        display: grid;
        grid-template-columns: 613.5px 613.5px;
      }
      .grid-3 {
        display: grid;
        grid-template-columns: 409px 409px 409px;
      }
      .grid-4 {
        display: grid;
        grid-template-columns: repeat(4, 306.75px);
      }
      .cell-demo {
        padding: 24px 26px;
        font-size: 12px;
        font-family: "JetBrains Mono", monospace;
      }
      .br-dark {
        border-right: 1px solid var(--border-dark);
      }
      .br-light {
        border-right: 1px solid var(--border-light);
      }
    </style>
  </head>
  <body>
    <div class="section-dark" style="height:29px;">
      <div
        class="container container-bordered-cyan"
        style="height:100%; padding:0 26px; display:flex; align-items:center; font-size:11.5px;"
      >
        <span style="color:var(--accent-cyan-bright); margin-right:8px;"
          >Layer 0</span
        >
        Cyan-Bordered Top Bar Spine (1229px)
      </div>
    </div>
    <section class="section-light bb-dark">
      <div class="container container-bordered-dark grid-2">
        <div class="cell-demo br-dark">
          1/2 Column Left (613.5px, 26px inset)
        </div>
        <div class="cell-demo">1/2 Column Right (613.5px, 26px inset)</div>
      </div>
    </section>
    <section class="section-dark bb-light">
      <div class="container container-bordered-light grid-3">
        <div class="cell-demo br-light">1/3 Dark Cell (409px)</div>
        <div class="cell-demo br-light">1/3 Dark Cell (409px)</div>
        <div class="cell-demo">1/3 Dark Cell (409px)</div>
      </div>
    </section>
    <section class="section-darker bb-light">
      <div class="container container-bordered-light grid-4">
        <div class="cell-demo br-light">1/4 Cell (306.75px)</div>
        <div class="cell-demo br-light">1/4 Cell (306.75px)</div>
        <div class="cell-demo br-light">1/4 Cell (306.75px)</div>
        <div class="cell-demo">1/4 Cell (306.75px)</div>
      </div>
    </section>
  </body>
</html>
```

---

## 3. Layer 1: Atomic Primitives & Micro-Components

Layer 1 contains the smallest indivisible UI building blocks. These primitives have zero external layout dependencies and are used repeatedly to assemble Layer 2 composites and Layer 3 sections.

---

### 1.1 Buttons & Interactive Controls

#### 1.1.1 Primary Dark Pill Button (`.btn-pill-dark`)

- **Purpose**: Primary call-to-action on light backgrounds (`Get started` in Hero, `Case Studies` in Client Case Studies header).
- **Dimensions**: Fixed `height: 34px`, horizontal `padding: 0 18px`, `border-radius: 9999px`.
- **Colors**: Background `#1d283a`, text `#ffffff`, border `1px solid #1d283a`.
- **Typography**: `Inter`, `12px`, `font-weight: 500`, `letter-spacing: -0.01em`.
- **Interactive State**: `opacity: 0.9` on hover (`0.15s ease`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.1.1 Primary Dark Pill Button</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
      }
      .btn-pill-dark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background-color: #1d283a;
        color: #ffffff;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: -0.01em;
        border: 1px solid #1d283a;
        text-decoration: none;
        cursor: pointer;
        transition: opacity 0.15s ease;
      }
      .btn-pill-dark:hover {
        opacity: 0.9;
      }
    </style>
  </head>
  <body>
    <a href="#" class="btn-pill-dark">Get started</a>
    <a href="#" class="btn-pill-dark" style="margin-left: 12px;"
      >Case Studies</a
    >
  </body>
</html>
```

---

#### 1.1.2 Secondary Outline Pill Button (`.btn-pill-outline`)

- **Purpose**: Secondary action paired alongside `.btn-pill-dark` on light backgrounds (`Talk to an expert` in Hero).
- **Dimensions**: Fixed `height: 34px`, `padding: 0 18px`, `border-radius: 9999px`.
- **Colors**: Background `#ffffff`, text `#0f172a`, border `1px solid #e2e8f0`, hover background `#f8fafc`.
- **Typography**: `Inter`, `12px`, `font-weight: 500`, `letter-spacing: -0.01em`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.1.2 Secondary Outline Pill Button</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
      }
      .btn-pill-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background-color: #ffffff;
        color: #0f172a;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: -0.01em;
        border: 1px solid #e2e8f0;
        text-decoration: none;
        cursor: pointer;
        transition: background-color 0.15s ease;
      }
      .btn-pill-outline:hover {
        background-color: #f8fafc;
      }
    </style>
  </head>
  <body>
    <a href="#" class="btn-pill-outline">Talk to an expert</a>
  </body>
</html>
```

---

#### 1.1.3 Inverted White Pill Button & Dark Ghost Pill Button (`.btn-pill-white` & `.btn-pill-dark-outline`)

- **Purpose**: Primary and secondary CTA button pair on dark `#0f172a` backgrounds (`Get Started` and `Talk to an expert` in Section 3.15 `Try Ory today`).
- **Dimensions**: Both share `height: 34px`, `padding: 0 18px`, `border-radius: 9999px`, `8px` horizontal gap.
- **Colors**:
  - `.btn-pill-white`: Background `#ffffff`, text `#0f172a`, border `1px solid #ffffff`.
  - `.btn-pill-dark-outline`: Background `transparent`, text `#ffffff`, border `1px solid #334155`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.1.3 Inverted Dark-Mode Pill Buttons</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #0f172a;
        display: flex;
        gap: 8px;
      }
      .btn-pill-white {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background-color: #ffffff;
        color: #0f172a;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: -0.01em;
        border: 1px solid #ffffff;
        text-decoration: none;
      }
      .btn-pill-dark-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background-color: transparent;
        color: #ffffff;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: -0.01em;
        border: 1px solid #334155;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <a href="#" class="btn-pill-white">Get Started</a>
    <a href="#" class="btn-pill-dark-outline">Talk to an expert</a>
  </body>
</html>
```

---

#### 1.1.4 Header Outlined Action Button (`.nav-btn`)

- **Purpose**: Utility action buttons in the right cluster of the Main Navigation Header (`Contact`, `Login`, `Get Started`).
- **Dimensions**: `height: 32px`, `padding: 0 12px`, `border-radius: 4px`, `gap: 7px` when grouped.
- **Colors**: Background `#ffffff`, text `#0f172a`, border `1px solid #e1e7ef`.
- **Typography**: `Inter`, `12px`, `font-weight: 400`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.1.4 Header Outlined Action Buttons</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
        display: flex;
        gap: 7px;
      }
      .nav-btn {
        height: 32px;
        padding: 0 12px;
        border: 1px solid #e1e7ef;
        border-radius: 4px;
        background: #ffffff;
        color: #0f172a;
        font-size: 12px;
        font-weight: 400;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
      }
      .nav-btn:hover {
        border-color: #cbd5e1;
        background: #f8fafc;
      }
    </style>
  </head>
  <body>
    <a href="#" class="nav-btn">Contact</a>
    <a href="#" class="nav-btn">Login</a>
    <a href="#" class="nav-btn">Get Started</a>
  </body>
</html>
```

---

#### 1.1.5 Square Icon Action Buttons (`.article-arrow-btn` & `.footer-news-submit`)

- **Purpose**: Compact square directional arrow buttons used in the Featured Article card (`.article-arrow-btn`, dark fill) and the Footer Newsletter form (`.footer-news-submit`, white fill).
- **Dimensions**:
  - `.article-arrow-btn`: `38px × 38px`, `border-radius: 3px`, background `#0f172a`, text `#ffffff`.
  - `.footer-news-submit`: `37px × 38px`, `border-radius: 4px`, background `#ffffff`, text `#020617`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.1.5 Square Icon Action Buttons</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #64748b;
        display: flex;
        gap: 20px;
        align-items: center;
      }
      .article-arrow-btn {
        width: 38px;
        height: 38px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 3px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
      }
      .footer-news-submit {
        width: 37px;
        height: 38px;
        background-color: #ffffff;
        border: none;
        border-radius: 4px;
        color: #020617;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <a href="#" class="article-arrow-btn" aria-label="Read article">&rarr;</a>
    <button type="button" class="footer-news-submit" aria-label="Subscribe">
      &rarr;
    </button>
  </body>
</html>
```

---

#### 1.1.6 Observe Mode Pill Toggle Switch (`.dash-toggle`)

- **Purpose**: Interactive binary switch inside the Hero `AGENT CONTROL PLANE` telemetry card.
- **Dimensions**: Track `44px × 23px`, `border-radius: 999px`, `border: 1.5px solid #ffffff`, background `#111827`. Knob `17px × 17px`, circular `50%`, `#ffffff`, `top: 1.5px`, `right: 2px` (ON) or `left: 2px` (OFF).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.1.6 Observe Mode Toggle Switch</title>
    <style>
      body {
        padding: 40px;
        background: #1d293a;
      }
      .dash-toggle {
        width: 44px;
        height: 23px;
        border-radius: 999px;
        background-color: #111827;
        border: 1.5px solid #ffffff;
        position: relative;
        cursor: pointer;
        box-sizing: border-box;
      }
      .dash-toggle-knob {
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background-color: #ffffff;
        position: absolute;
        right: 2px;
        top: 1.5px;
      }
    </style>
  </head>
  <body>
    <div
      class="dash-toggle"
      onclick="const k=this.firstElementChild; k.style.left = k.style.left==='2px' ? '' : '2px'; k.style.right = k.style.left==='2px' ? '' : '2px';"
    >
      <div class="dash-toggle-knob"></div>
    </div>
  </body>
</html>
```

---

### 1.2 Badges, Tags & Status Pills

#### 1.2.1 Announcement "New" Highlight Tag, Dark Eyebrow Badge, Article Metadata & System Status Pill

- **`.announcement-new`**: Inline text badge (`color: #67e8f9`, `font-size: 11.5px`, `font-weight: 500`) used in the top announcement bar.
- **`.numbers-badge`**: Solid obsidian rectangular badge (`background: #020617`, `color: #ffffff`, `font-size: 10px`, `font-weight: 500`, `padding: 3px 7px`, `border-radius: 2px`) used in Section 3.10 (`Ory in numbers`).
- **`.article-meta`**: Two-part micro metadata row (`font-size: 9px`, `gap: 9px`) pairing `.article-meta-tag` (`#0f172a`, `font-weight: 600`) with `.article-meta-date` (`#64748b`, `font-weight: 400`).
- **`.system-status-pill`**: Footer status indicator (`background: #0f172a`, `color: #8794aa`, `padding: 3px 8px`, `border-radius: 4px`, `font-size: 10px`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.2 Badges, Tags & Status Pills</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #f1f5f9;
        display: flex;
        flex-direction: column;
        gap: 20px;
        align-items: flex-start;
      }
      .demo-dark-box {
        background: #0f172a;
        padding: 14px 20px;
        border-radius: 6px;
        color: #fff;
        font-size: 11.5px;
      }
      .demo-darker-box {
        background: #020617;
        padding: 14px 20px;
        border-radius: 6px;
        color: #8794aa;
        font-size: 10.5px;
      }
      .announcement-new {
        color: #67e8f9;
        font-weight: 500;
        margin-right: 8px;
      }
      .numbers-badge {
        display: inline-block;
        background-color: #020617;
        color: #ffffff;
        font-size: 10px;
        font-weight: 500;
        padding: 3px 7px;
        border-radius: 2px;
      }
      .article-meta {
        font-size: 9px;
        display: flex;
        align-items: center;
        gap: 9px;
        background: #ffffff;
        padding: 10px 14px;
        border: 1px solid #e2e8f0;
      }
      .article-meta-tag {
        font-weight: 600;
        color: #0f172a;
      }
      .article-meta-date {
        color: #64748b;
      }
      .system-status-pill {
        background-color: #0f172a;
        color: #8794aa;
        padding: 3px 8px;
        border-radius: 4px;
        font-size: 10px;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="demo-dark-box">
      <span class="announcement-new">New</span>What are your agents doing?
    </div>
    <div class="demo-dark-box">
      <span class="numbers-badge">Ory in numbers</span>
    </div>
    <div class="article-meta">
      <span class="article-meta-tag">Blog</span>
      <span class="article-meta-date">October 22, 2026</span>
    </div>
    <div class="demo-darker-box">
      <a href="#" class="system-status-pill">System Status</a>
    </div>
  </body>
</html>
```

---

### 1.3 Typography Primitives

#### 1.3.1 Display H1 & Dual-Tone CTA Headings (`.hero-title` & `.cta-heading`)

- **`.hero-title`**: `51.5px`, `line-height: 1.04`, `letter-spacing: -0.032em`, `font-weight: 400`, `#0f172a` with `.indigo` span in `#5048e5`.
- **`.cta-heading`**: `51.0px`, `line-height: 1.06`, `letter-spacing: -0.028em`, `font-weight: 400`, `#ffffff` with `.cyan` span in `#59c8da`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.3.1 Display Headings</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        margin: 0;
      }
      .light-pad {
        padding: 40px;
        background: #ffffff;
      }
      .dark-pad {
        padding: 40px;
        background: #0f172a;
      }
      .hero-title {
        font-size: 51.5px;
        line-height: 1.04;
        letter-spacing: -0.032em;
        font-weight: 400;
        color: #0f172a;
        margin: 0;
      }
      .hero-title .indigo {
        color: #5048e5;
      }
      .cta-heading {
        font-size: 51px;
        line-height: 1.06;
        letter-spacing: -0.028em;
        font-weight: 400;
        color: #ffffff;
        margin: 0;
      }
      .cta-heading .cyan {
        color: #59c8da;
      }
    </style>
  </head>
  <body>
    <div class="light-pad">
      <h1 class="hero-title">
        Security at the<br />
        point of execution.<br />
        <span class="indigo">Ory Agent Security</span>
      </h1>
    </div>
    <div class="dark-pad">
      <h2 class="cta-heading">
        Try Ory today<br />
        <span class="cyan">Start for free</span>
      </h2>
    </div>
  </body>
</html>
```

---

#### 1.3.2 Value Statement & Section H2 Headings (`.control-heading`, `.iam-title`, `.numbers-title`)

- **`.control-heading`**: `35.5px`, `line-height: 1.14`, `letter-spacing: -0.025em`, `font-weight: 400`, `#0f172a` with inline `<span class="indigo">` highlights (`#5048e5`).
- **Standard Section H2 (`.iam-title`, `.deploy-title`, `.cases-title`, `.why-title`, `.make-title`, `.articles-heading`)**: `35.0px`, `line-height: 1.12–1.13`, `letter-spacing: -0.022em`, `font-weight: 400`.
- **Dual-Tone Dark H2 (`.numbers-title`)**: `35.0px`, `line-height: 1.13`, `#ffffff` with `<span class="cyan">` (`#59c8da`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.3.2 Section H2 Headings</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        margin: 0;
      }
      .box-light {
        padding: 36px;
        background: #ffffff;
        border-bottom: 1px solid #0f1729;
      }
      .box-dark {
        padding: 36px;
        background: #0f172a;
      }
      .control-heading {
        font-size: 35.5px;
        line-height: 1.14;
        letter-spacing: -0.025em;
        font-weight: 400;
        color: #0f172a;
        max-width: 810px;
        margin: 0;
      }
      .control-heading .indigo {
        color: #5048e5;
      }
      .numbers-title {
        font-size: 35px;
        line-height: 1.13;
        letter-spacing: -0.022em;
        font-weight: 400;
        color: #ffffff;
        max-width: 650px;
        margin: 0;
      }
      .numbers-title .cyan {
        color: #59c8da;
      }
    </style>
  </head>
  <body>
    <div class="box-light">
      <h2 class="control-heading">
        <span class="indigo">Control</span>. Every agent, human, and partner<br />
        needs an identity and permissions. Ory's<br />
        modern <span class="indigo">API-first</span> approach handles web and<br />
        agent <span class="indigo">scale</span> and complexity with ease.
      </h2>
    </div>
    <div class="box-dark">
      <h2 class="numbers-title">
        We operate around the clock to make<br />
        sure your IAM runs the way you need<br />
        it to&mdash;<span class="cyan">our stats speak for themselves</span>
      </h2>
    </div>
  </body>
</html>
```

---

#### 1.3.3 Display Metric Figures & Editorial Pull-Quotes (`.case-stat-num`, `.numbers-stat-val`, `.quote-text`)

- **`.case-stat-num`**: `47px`, `line-height: 1`, `letter-spacing: -0.03em`, `color: #5048e5`, paired with `13px` `.case-stat-desc` (`margin-top: 14px`).
- **`.numbers-stat-val`**: `46px`, `line-height: 1`, `letter-spacing: -0.025em`, `color: #ffffff`, paired with `13.5px` `.numbers-stat-lbl` (`margin-top: 11px`).
- **`.quote-mark` + `.quote-text`**: `37px × 30px` SVG double-quote mark in `#5048e5` (`margin-bottom: 24px`) above a `35px` (`line-height: 1.13`, `letter-spacing: -0.024em`, `max-width: 560px`) blockquote.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.3.3 Metrics & Editorial Pull-Quotes</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        gap: 36px;
      }
      .case-stat-num {
        font-size: 47px;
        line-height: 1;
        letter-spacing: -0.03em;
        color: #5048e5;
      }
      .case-stat-desc {
        margin-top: 14px;
        font-size: 13px;
        line-height: 1.45;
        color: #0f172a;
      }
      .quote-mark {
        margin-bottom: 24px;
      }
      .quote-text {
        font-size: 35px;
        line-height: 1.13;
        letter-spacing: -0.024em;
        color: #0f172a;
        max-width: 560px;
        margin: 0;
      }
    </style>
  </head>
  <body>
    <div>
      <div class="case-stat-num">$200,000</div>
      <div class="case-stat-desc">
        Annual savings from modernizing<br />CIAM with Ory
      </div>
    </div>
    <div>
      <div class="quote-mark">
        <svg width="37" height="30" viewBox="0 0 37 30" fill="none">
          <path
            d="M0 16.5C0 8.5 3.8 2.8 11.2 0L14.5 5.2C9.8 7.4 7.6 10.8 7.4 15.2H14.2V30H0V16.5ZM22.2 16.5C22.2 8.5 26 2.8 33.4 0L36.7 5.2C32 7.4 29.8 10.8 29.6 15.2H36.4V30H22.2V16.5Z"
            fill="#5048E5"
          />
        </svg>
      </div>
      <blockquote class="quote-text">
        OpenAI wanted a partner that could help enable our vision for owning our
        identity processes, data, and success.
      </blockquote>
    </div>
  </body>
</html>
```

---

#### 1.3.4 Lead Copy & Card Body Paragraphs (`.hero-desc`, `.iam-lead`, `.why-lead`, `.iam-card-desc`, `.deploy-card-text`)

- **Lead Paragraphs (`.hero-desc`, `.iam-lead`, `.deploy-sub`, `.why-lead`, `.make-lead`)**:
  - `font-size: 15px–15.2px`, `line-height: 1.46`, `letter-spacing: -0.01em`, `font-weight: 400`.
  - Constrained to specific editorial measure widths: `535px` (Hero), `540px` (IAM Solutions), `605px` (Deployment), `445px` (Why Ory), `550px` (Make Identity).
- **Card Body Copy (`.iam-card-desc`, `.why-feature-desc`, `.article-featured-desc`)**:
  - `font-size: 11.5px`, `line-height: 1.56–1.62`, `color: #334155` (Light mode) or `#cbd5e1` (Dark mode).
- **Deployment Bold Lead-In Copy (`.deploy-card-text`)**:
  - `font-size: 11.5px`, `line-height: 1.56`, `color: #94a3b8` with inline `<strong style="color:#ffffff; font-weight:500">` prefix followed by `&mdash;`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.3.4 Lead Copy & Card Body Paragraphs</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        margin: 0;
      }
      .light-zone {
        padding: 32px 40px;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      .dark-zone {
        padding: 32px 40px;
        background: #0f172a;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      .hero-desc {
        font-size: 15.2px;
        line-height: 1.46;
        letter-spacing: -0.01em;
        color: #1e293b;
        max-width: 535px;
        margin: 0;
      }
      .why-feature-desc {
        font-size: 11.5px;
        line-height: 1.62;
        color: #334155;
        max-width: 365px;
        margin: 0;
      }
      .iam-lead {
        font-size: 15px;
        line-height: 1.46;
        color: #ffffff;
        max-width: 540px;
        margin: 0;
      }
      .deploy-card-text {
        font-size: 11.5px;
        line-height: 1.56;
        color: #94a3b8;
        max-width: 345px;
        margin: 0;
      }
      .deploy-card-text strong {
        color: #ffffff;
        font-weight: 500;
      }
    </style>
  </head>
  <body>
    <div class="light-zone">
      <p class="hero-desc">
        Ory is identity security for the Agentic Era. From building and
        deploying AI agents to observing and enforcing their actions, Ory
        delivers identity-powered security across the complete Agent Security
        Lifecycle.
      </p>
      <p class="why-feature-desc">
        Built cloud native for any cloud, Ory features a true modular "mix &amp;
        match" architecture and a headless design that grants you unlimited
        UI/UX ownership.
      </p>
    </div>
    <div class="dark-zone">
      <p class="iam-lead">
        Ory provides secure, friction-free identity and access management for
        customers, partners, machines, and agents - with seamless access,
        granular permissions, and real-time protection.
      </p>
      <p class="deploy-card-text">
        <strong>Open Source Deployment</strong> &mdash; Run and try Ory&rsquo;s
        open-source identity and access management components on your own
        infrastructure.
      </p>
    </div>
  </body>
</html>
```

---

### 1.4 Backgrounds, Canvases & Decorative Surfaces

#### 1.4.1 Dotted Architectural Matrix Surface (`.bg-dots`)

- **Purpose**: Technical drafting-paper texture used in the right column of the Hero bottom strip (`52px`), the right column of `Why customers choose Ory` (`103px` top + `1336px` bottom), and the right column of `Make identity your own` (`102px` top + `287px` bottom).
- **CSS Formula**:
  - `background-color: #f8fafc`
  - `background-image: radial-gradient(#64748b 1px, transparent 1px)`
  - `background-size: 13px 13px`
  - `background-position: 6px 6px`

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.4.1 Dotted Architectural Matrix Surface</title>
    <style>
      body {
        margin: 0;
        padding: 40px;
        background: #ffffff;
      }
      .bg-dots {
        width: 613.5px;
        height: 180px;
        border: 1px solid #0f1729;
        background-color: #f8fafc;
        background-image: radial-gradient(#64748b 1px, transparent 1px);
        background-size: 13px 13px;
        background-position: 6px 6px;
      }
    </style>
  </head>
  <body>
    <div class="bg-dots"></div>
  </body>
</html>
```

---

#### 1.4.2 Dark Hero Grid & Gradient Canvas (`.hero-dashboard-canvas`)

- **Purpose**: `613.5px × 612px` dark architectural backdrop behind the three floating telemetry cards in the Hero right column.
- **CSS Formula**:
  - Base gradient: `linear-gradient(180deg, #11192c 0%, #162035 55%, #2b384e 85%, #48566b 100%)`
  - Overlay grid (`::before`): `1px` white lines at `3.5%` opacity (`rgba(255, 255, 255, 0.035)`) spaced on a `122.7px × 122.4px` 5×5 subdivision grid.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.4.2 Dark Hero Grid & Gradient Canvas</title>
    <style>
      body {
        margin: 0;
        padding: 40px;
        background: #ffffff;
      }
      .hero-dashboard-canvas {
        width: 613.5px;
        height: 360px;
        position: relative;
        border: 1px solid #0f1729;
        background: linear-gradient(
          180deg,
          #11192c 0%,
          #162035 55%,
          #2b384e 85%,
          #48566b 100%
        );
        overflow: hidden;
      }
      .hero-dashboard-canvas::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(
            to right,
            rgba(255, 255, 255, 0.035) 1px,
            transparent 1px
          ),
          linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.035) 1px,
            transparent 1px
          );
        background-size: 122.7px 122.4px;
      }
    </style>
  </head>
  <body>
    <div class="hero-dashboard-canvas"></div>
  </body>
</html>
```

---

#### 1.4.3 Concentric Arc Geometry Canvases (Indigo Quote Arcs & Cyan CTA Arcs)

- **Purpose**: Mathematical radial line-art patterns that provide visual counterbalance in Quote sections (`.quote-arcs-svg`, `459px × 462px`, indigo `#635bff` circles centered at `(485, 300)` stepping by `40px` from `r=85` to `r=525`) and the CTA middle column (`.cta-middle-arcs`, `307px × 462px`, cyan `#4ba7b8` circles centered at `(460, 440)` stepping by `40px` from `r=180` to `r=580`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.4.3 Concentric Arc Geometry Canvases</title>
    <style>
      body {
        margin: 0;
        padding: 40px;
        display: flex;
        gap: 24px;
        background: #f1f5f9;
      }
      .arc-box-light {
        width: 459px;
        height: 462px;
        background: #ffffff;
        border: 1px solid #0f1729;
        position: relative;
        overflow: hidden;
      }
      .arc-box-dark {
        width: 307px;
        height: 462px;
        background: #0f172a;
        border: 1px solid #0f1729;
        position: relative;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div class="arc-box-light">
      <svg width="459" height="462" viewBox="0 0 459 462" fill="none">
        <circle cx="485" cy="300" r="85" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="125" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="165" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="205" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="245" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="285" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="325" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="365" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="405" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="445" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="485" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="525" stroke="#635BFF" stroke-width="0.9" />
      </svg>
    </div>
    <div class="arc-box-dark">
      <svg width="307" height="462" viewBox="0 0 307 462" fill="none">
        <circle cx="460" cy="440" r="180" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="220" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="260" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="300" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="340" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="380" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="420" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="460" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="500" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="540" stroke="#4BA7B8" stroke-width="1" />
        <circle cx="460" cy="440" r="580" stroke="#4BA7B8" stroke-width="1" />
      </svg>
    </div>
  </body>
</html>
```

---

#### 1.4.4 Frosted / Blurred UI Preview Frames (`.why-blurred-box` & `.article-thumb`)

- **Purpose**: Abstracted, Gaussian-blurred UI preview containers in `Why customers choose Ory` (`613.5px × 384px`, `filter: blur(22px)`) and `Recent articles & updates` (`348px × 182px`, `border-radius: 4px`, `filter: blur(16px)`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.4.4 Blurred UI Preview Frames</title>
    <style>
      body {
        margin: 0;
        padding: 40px;
        display: flex;
        flex-direction: column;
        gap: 28px;
        background: #ffffff;
      }
      .why-blurred-box {
        width: 613.5px;
        height: 384px;
        border: 1px solid #0f1729;
        position: relative;
        overflow: hidden;
        background-color: #cbd5e1;
      }
      .why-blurred-inner {
        position: absolute;
        inset: -25px;
        background: linear-gradient(
          90deg,
          #d8d9dc 0%,
          #464c5c 18%,
          #464c5c 42%,
          #d8d9dc 55%,
          #d8d9dc 100%
        );
        filter: blur(22px);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 75px;
      }
      .why-blurred-glow {
        position: absolute;
        left: 10px;
        bottom: -10px;
        width: 140px;
        height: 90px;
        border-radius: 50%;
        background: #c2f0f7;
      }
      .why-blurred-card {
        width: 310px;
        height: 315px;
        background: #ffffff;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 28px;
      }
      .why-blurred-logo {
        width: 90px;
        height: 75px;
        border-radius: 50%;
        background: linear-gradient(
          135deg,
          #d9cbb8 0%,
          #b59e84 60%,
          #7d8c75 100%
        );
      }
      .why-blurred-btn {
        width: 255px;
        height: 44px;
        background: #2f374c;
        border-radius: 8px;
      }
      .article-thumb {
        width: 348px;
        height: 182px;
        border: 1px solid #0f1729;
        border-radius: 4px;
        overflow: hidden;
        position: relative;
        background-color: #eef2f6;
      }
      .article-thumb-blur {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: blur(16px);
      }
      .article-thumb-bar {
        width: 310px;
        height: 44px;
        background: linear-gradient(
          90deg,
          #6366f1 0%,
          #1e293b 30%,
          #0f172a 100%
        );
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="why-blurred-box">
      <div class="why-blurred-inner">
        <div class="why-blurred-glow"></div>
        <div class="why-blurred-card">
          <div class="why-blurred-logo"></div>
          <div class="why-blurred-btn"></div>
        </div>
      </div>
    </div>
    <div class="article-thumb">
      <div class="article-thumb-blur">
        <div class="article-thumb-bar"></div>
      </div>
    </div>
  </body>
</html>
```

---

#### 1.4.5 Dark Radial Navy Glow & Pastel Atmospheric Mesh Surfaces (`.numbers-upper` & `.cta-right-gradient`)

- **`.numbers-upper`**: `1227px × 460px` dark canvas with an off-center royal-navy radial spotlight (`radial-gradient(ellipse 650px 380px at 62% 48%, #131e3d 0%, #0f172a 75%)`).
- **`.cta-right-gradient`**: Multi-stop pastel mesh gradient (`radial-gradient(circle at 65% 20%, #cbd5f7 0%, transparent 55%), radial-gradient(circle at 80% 75%, #c8dce8 0%, transparent 60%), linear-gradient(135deg, #d9dde5 0%, #e8ecf2 55%, #d5dfec 100%)`) used on the right third of Section 3.15 (`Try Ory today`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.4.5 Radial Navy Glow & Pastel Mesh Surfaces</title>
    <style>
      body {
        margin: 0;
        padding: 40px;
        display: flex;
        gap: 24px;
        background: #f8fafc;
      }
      .numbers-glow-sample {
        width: 520px;
        height: 260px;
        border: 1px solid #0f1729;
        background: radial-gradient(
          ellipse 350px 200px at 62% 48%,
          #131e3d 0%,
          #0f172a 75%
        );
      }
      .pastel-mesh-sample {
        width: 520px;
        height: 260px;
        border: 1px solid #0f1729;
        background:
          radial-gradient(circle at 65% 20%, #cbd5f7 0%, transparent 55%),
          radial-gradient(circle at 80% 75%, #c8dce8 0%, transparent 60%),
          linear-gradient(135deg, #d9dde5 0%, #e8ecf2 55%, #d5dfec 100%);
      }
    </style>
  </head>
  <body>
    <div class="numbers-glow-sample"></div>
    <div class="pastel-mesh-sample"></div>
  </body>
</html>
```

---

### 1.5 Icons, Brand Marks & Isometric 3D Vector Graphics

#### 1.5.1 Ory Geometric Wordmark & 16px Line Feature Icons

- **`.ory-logo`**: `35px × 14px` geometric vector wordmark (`#0f172a`).
- **Dark-Mode IAM Card Icons (`.iam-card-icon`)**: `16px × 16px` stroke icons (`stroke: #38bdf8`, `stroke-width: 1.2`) representing Customer Identity, B2B Identity, and AI Agent Identity.
- **Light-Mode Feature Icons (`.why-feature-icon`)**: `16px × 16px` stroke icons (`stroke: #5048e5`, `stroke-width: 1.2`) representing Modular/Flexible IAM, Trillion-Scale Globe, and Observability Eye.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.5.1 Brand Wordmark & 16px Line Icons</title>
    <style>
      body {
        padding: 40px;
        display: flex;
        flex-direction: column;
        gap: 24px;
        background: #f8fafc;
      }
      .row-light {
        display: flex;
        gap: 24px;
        align-items: center;
        background: #ffffff;
        padding: 20px;
        border: 1px solid #e2e8f0;
      }
      .row-dark {
        display: flex;
        gap: 24px;
        align-items: center;
        background: #0f172a;
        padding: 20px;
      }
    </style>
  </head>
  <body>
    <div class="row-light">
      <!-- ORY Wordmark -->
      <svg width="35" height="14" viewBox="0 0 35 14" fill="none">
        <path
          d="M5.8 1.2C2.9 1.2 0.8 3.5 0.8 7C0.8 10.5 2.9 12.8 5.8 12.8C8.7 12.8 10.8 10.5 10.8 7C10.8 3.5 8.7 1.2 5.8 1.2ZM5.8 10.7C4.1 10.7 3.1 9.2 3.1 7C3.1 4.8 4.1 3.3 5.8 3.3C7.5 3.3 8.5 4.8 8.5 7C8.5 9.2 7.5 10.7 5.8 10.7Z"
          fill="#0F172A"
        />
        <path
          d="M13.2 1.4H17.9C20.2 1.4 21.6 2.7 21.6 4.8C21.6 6.3 20.8 7.4 19.4 7.9L21.9 12.6H19.4L17.2 8.2H15.5V12.6H13.2V1.4ZM17.6 6.4C18.8 6.4 19.4 5.8 19.4 4.8C19.4 3.8 18.8 3.3 17.6 3.3H15.5V6.4H17.6Z"
          fill="#0F172A"
        />
        <path
          d="M27.3 8.2L23.5 1.4H26.1L28.5 6.1L30.9 1.4H33.5L29.6 8.2V12.6H27.3V8.2Z"
          fill="#0F172A"
        />
      </svg>
      <!-- Indigo Feature Icons -->
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect
          x="2"
          y="2"
          width="8.5"
          height="8.5"
          rx="1.5"
          stroke="#5048E5"
          stroke-width="1.2"
        />
        <rect
          x="5.5"
          y="5.5"
          width="8.5"
          height="8.5"
          rx="1.5"
          stroke="#5048E5"
          stroke-width="1.2"
        />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="7.5" cy="7.5" r="5.5" stroke="#5048E5" stroke-width="1.2" />
        <ellipse
          cx="7.5"
          cy="7.5"
          rx="2.5"
          ry="5.5"
          stroke="#5048E5"
          stroke-width="1.2"
        />
        <path d="M2.2 7.5H12.8" stroke="#5048E5" stroke-width="1.2" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M1.5 8C2.8 5 5.2 3.5 8 3.5C10.8 3.5 13.2 5 14.5 8C13.2 11 10.8 12.5 8 12.5C5.2 12.5 2.8 11 1.5 8Z"
          stroke="#5048E5"
          stroke-width="1.2"
        />
        <circle cx="8" cy="8" r="2" stroke="#5048E5" stroke-width="1.2" />
      </svg>
    </div>
    <div class="row-dark">
      <!-- Cyan IAM Icons -->
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="6" cy="5" r="2.2" stroke="#38BDF8" stroke-width="1.2" />
        <path
          d="M2 13C2 10.8 3.8 9.2 6 9.2C8.2 9.2 10 10.8 10 13"
          stroke="#38BDF8"
          stroke-width="1.2"
        />
        <circle cx="12" cy="6" r="1.5" stroke="#38BDF8" stroke-width="1.2" />
        <path d="M10.5 11.5H14" stroke="#38BDF8" stroke-width="1.2" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M5.5 10.5L3.5 8.5L5.5 6.5M10.5 6.5L12.5 8.5L10.5 10.5"
          stroke="#38BDF8"
          stroke-width="1.2"
          stroke-linecap="round"
        />
        <circle cx="8" cy="8.5" r="2.5" stroke="#38BDF8" stroke-width="1.2" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect
          x="3.5"
          y="5"
          width="9"
          height="7.5"
          rx="1.5"
          stroke="#38BDF8"
          stroke-width="1.2"
        />
        <path
          d="M8 2.5V5M6 8.5H6.01M10 8.5H10.01M6 10.5H10"
          stroke="#38BDF8"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </svg>
    </div>
  </body>
</html>
```

---

#### 1.5.2 Isometric 3D Layer-Stack Illustrations (`.deploy-illustration`)

- **Purpose**: Three progressive `409px × 400px` isometric vector illustrations visualizing Ory's three deployment models:
  1. **Open Source Stack**: Isometric circuit base diamond (`#c4cad4` / `#b0b8c5`) + 6 extruded 3D layers (`24px` vertical step per layer) in Blue (`#3b82f6`), Pink (`#ec4899`), Red (`#dc2626`), Orange (`#ea580c`), Gold (`#d97706`), and Green (`#00b84c` with 3×3 isometric grid lines `#8bf9a2`).
  2. **Self-Hosted (OEL) Stack**: Adds a 7th translucent frosted cyan cap (`#8ccdcb` at `78%` opacity) + outer white wireframe bounding lines (`#f8fafc`).
  3. **Fully-Managed Cloud (Ory Network) Stack**: Wraps all 6 middle layers inside a translucent indigo/periwinkle glass cube (`#c7d2fe` left face at `46%` opacity, `#818cf8` right face at `38%` opacity) beneath the frosted cyan cap.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.5.2 Isometric 3D Layer-Stack Illustrations</title>
    <style>
      body {
        margin: 0;
        padding: 30px;
        background: #0f172a;
        display: flex;
        gap: 1px;
      }
      .deploy-illustration {
        width: 409px;
        height: 400px;
        background: linear-gradient(
          180deg,
          #d4d7dc 0%,
          #e0e3e7 55%,
          #eaeaec 100%
        );
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div class="deploy-illustration">
      <svg width="409" height="400" viewBox="0 0 409 400" fill="none">
        <path
          d="M0 120L409 356M0 240L280 400M130 0L409 160M409 120L0 356M409 240L130 400"
          stroke="#CBD5E1"
          stroke-width="0.7"
          opacity="0.55"
        />
        <polygon
          points="205,228 334,303 205,378 76,303"
          fill="#C4CAD4"
          opacity="0.65"
        />
        <polygon
          points="205,232 326,302 205,372 84,302"
          fill="#B0B8C5"
          opacity="0.55"
        />
        <polygon
          points="205,220 296,273 205,326 114,273"
          fill="#475569"
          opacity="0.35"
        />
        <g transform="translate(0, 125)">
          <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
          <polygon points="205,74 301,129 205,184 109,129" fill="#3B82F6" />
          <polygon points="109,129 205,184 205,198 109,143" fill="#38BDF8" />
          <polygon points="301,129 205,184 205,198 301,143" fill="#1D4ED8" />
        </g>
        <g transform="translate(0, 101)">
          <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
          <polygon points="205,74 301,129 205,184 109,129" fill="#EC4899" />
          <polygon points="109,129 205,184 205,198 109,143" fill="#F472B6" />
          <polygon points="301,129 205,184 205,198 301,143" fill="#9D174D" />
        </g>
        <g transform="translate(0, 77)">
          <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
          <polygon points="205,74 301,129 205,184 109,129" fill="#DC2626" />
          <polygon points="109,129 205,184 205,198 109,143" fill="#F87171" />
          <polygon points="301,129 205,184 205,198 301,143" fill="#7F1D1D" />
        </g>
        <g transform="translate(0, 53)">
          <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
          <polygon points="205,74 301,129 205,184 109,129" fill="#EA580C" />
          <polygon points="109,129 205,184 205,198 109,143" fill="#FB923C" />
          <polygon points="301,129 205,184 205,198 301,143" fill="#9A3412" />
        </g>
        <g transform="translate(0, 29)">
          <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
          <polygon points="205,74 301,129 205,184 109,129" fill="#D97706" />
          <polygon points="109,129 205,184 205,198 109,143" fill="#FACC15" />
          <polygon points="301,129 205,184 205,198 301,143" fill="#A16207" />
        </g>
        <g transform="translate(0, 5)">
          <polygon points="205,74 301,129 205,184 109,129" fill="#00B84C" />
          <path
            d="M173,92.3L269,147.3M141,110.6L237,165.6M237,92.3L141,147.3M269,110.6L173,165.6"
            stroke="#8BF9A2"
            stroke-width="0.9"
          />
          <polygon points="109,129 205,184 205,198 109,143" fill="#22E568" />
          <polygon points="301,129 205,184 205,198 301,143" fill="#008A37" />
        </g>
      </svg>
    </div>
  </body>
</html>
```

---

### 1.6 Form Inputs & Bordered Action Link Rows

#### 1.6.1 Dark Newsletter Email Input & Full-Bleed Bordered Action Link Rows

- **`.footer-news-input`**: `224px × 38px`, `background: #0f172a`, `border: 1px solid #334155`, `border-radius: 4px`, `padding: 0 12px`, `font-size: 12px`, placeholder `#8794aa`.
- **Bordered Action Link Rows**:
  - `.iam-link-cell` (Dark mode): `height: 38px`, `padding: 0 13px`, `font-size: 11.5px`, `color: #f1f5f9`, right arrow `→`.
  - `.case-link-cell` / `.quote-footer-row` (Light mode): `height: 49px–50px`, `padding: 0 26px`, `font-size: 13.5px`, `color: #0f172a`, right arrow `→`.
  - `.make-link-row` (Light external link row): `width: 562px`, `height: 48.75px`, `border-top: 1px solid #0f1729`, `font-size: 13.5px`, northeast arrow `↗`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>1.6 Inputs & Bordered Action Link Rows</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        display: flex;
        flex-direction: column;
        gap: 24px;
        background: #f8fafc;
      }
      .dark-wrap {
        background: #020617;
        padding: 20px;
        width: 420px;
      }
      .footer-news-input {
        width: 224px;
        height: 38px;
        background-color: #0f172a;
        border: 1px solid #334155;
        border-radius: 4px;
        padding: 0 12px;
        font-size: 12px;
        color: #ffffff;
        outline: none;
      }
      .footer-news-input::placeholder {
        color: #8794aa;
      }
      .iam-link-cell {
        width: 409px;
        height: 38px;
        background: #0f172a;
        border: 1px solid #ffffff;
        padding: 0 13px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11.5px;
        color: #f1f5f9;
        text-decoration: none;
      }
      .make-link-row {
        width: 562px;
        height: 48.75px;
        background: #ffffff;
        border-top: 1px solid #0f1729;
        border-bottom: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="dark-wrap">
      <input
        type="email"
        class="footer-news-input"
        placeholder="Enter your email address"
      />
    </div>
    <a href="#" class="iam-link-cell"
      ><span>Explore Agent IAM</span><span>&rarr;</span></a
    >
    <a href="#" class="make-link-row"
      ><span>Documentation</span><span>&#8599;</span></a
    >
  </body>
</html>
```

---

## 4. Layer 2: Composite Molecules, Lists, Cards & Widgets

Layer 2 components are **self-contained functional assemblies** constructed by combining Layer 1 primitives into cards, data lists, accordions, code blocks, and attribution panels.

---

### 2.1 Hero Telemetry Dashboard Cards

#### 2.1.1 Agent Control Plane Card (`.dash-card-left`)

- **Compositional Recipe (Built from Layer 1)**:
  1. Outer shell `.dash-card` (`335px × 446px`, `background: #1d293a`, `border: 1px solid #3c485e`, `border-radius: 10px`).
  2. Top Header Bar `.dash-hdr-dark` (`height: 31px`, `background: #0f1629`, `border-bottom: 1px solid #283447`, `10px` uppercase tracking `0.05em`).
  3. Observe Mode Block `.dash-observe-block` (`height: 97px`, `padding: 15px 16px`, `border-bottom: 1px solid #2e3b4f`) containing `16×16` shield icon + title/subtitle + **Layer 1.1.6 `.dash-toggle` switch** + description.
  4. Metric Block `.dash-metric-block` (`height: 91px`, `padding: 16px`, `border-bottom: 1px solid #2e3b4f`) pairing `31px` counter `1,247` (`AI agents tracked`) with green delta `▲ 38` (`#22c55e`, `this week`).
  5. Enforcement Area `.dash-enforcement-block` (`flex: 1`, `padding: 13px 16px`) with `ENFORCEMENT` and `LAST 24h` header labels.
  6. Bottom Audit Bar `.dash-ftr-dark` (`height: 29px`, `background: #0f1629`, `border-top: 1px solid #283447`, `1,247 tracked • 100% audit coverage`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.1.1 Agent Control Plane Card</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #162035;
      }
      .dash-card-left {
        width: 335px;
        height: 446px;
        background-color: #1d293a;
        border: 1px solid #3c485e;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 16px 36px rgba(2, 6, 23, 0.35);
        color: #ffffff;
        display: flex;
        flex-direction: column;
      }
      .dash-hdr-dark {
        height: 31px;
        background-color: #0f1629;
        border-bottom: 1px solid #283447;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.05em;
        color: #94a3b8;
      }
      .dash-observe-block {
        height: 97px;
        border-bottom: 1px solid #2e3b4f;
        padding: 15px 16px;
      }
      .dash-observe-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
      }
      .dash-observe-title-group {
        display: flex;
        align-items: flex-start;
        gap: 9px;
      }
      .dash-observe-title {
        font-size: 14px;
        font-weight: 600;
        color: #ffffff;
        line-height: 1.2;
      }
      .dash-observe-sub {
        font-size: 10.5px;
        color: #94a3b8;
        margin-top: 2px;
      }
      .dash-toggle {
        width: 44px;
        height: 23px;
        border-radius: 999px;
        background-color: #111827;
        border: 1.5px solid #ffffff;
        position: relative;
        cursor: pointer;
      }
      .dash-toggle-knob {
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background-color: #ffffff;
        position: absolute;
        right: 2px;
        top: 1.5px;
      }
      .dash-observe-desc {
        margin-top: 8px;
        padding-left: 25px;
        font-size: 10.5px;
        line-height: 1.38;
        color: #8b98ad;
      }
      .dash-metric-block {
        height: 91px;
        border-bottom: 1px solid #2e3b4f;
        padding: 16px 16px 14px 16px;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
      }
      .dash-metric-num {
        font-size: 31px;
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1;
        color: #ffffff;
      }
      .dash-metric-label {
        font-size: 11px;
        color: #7c8b9f;
        margin-top: 7px;
      }
      .dash-metric-delta {
        text-align: right;
      }
      .dash-delta-up {
        font-size: 11.5px;
        font-weight: 600;
        color: #22c55e;
      }
      .dash-delta-period {
        font-size: 10.5px;
        color: #7c8b9f;
        margin-top: 2px;
      }
      .dash-enforcement-block {
        flex: 1;
        padding: 13px 16px;
      }
      .dash-enforcement-hdr {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        letter-spacing: 0.04em;
        color: #8b98ad;
      }
      .dash-ftr-dark {
        height: 29px;
        background-color: #0f1629;
        border-top: 1px solid #283447;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-size: 10px;
        color: #8b98ad;
      }
    </style>
  </head>
  <body>
    <div class="dash-card-left">
      <div class="dash-hdr-dark"><span>AGENT CONTROL PLANE</span></div>
      <div class="dash-observe-block">
        <div class="dash-observe-top">
          <div class="dash-observe-title-group">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style="margin-top:2px;"
            >
              <path
                d="M8 1.5L2.5 3.8V7.6C2.5 11.1 4.8 14.1 8 15C11.2 14.1 13.5 11.1 13.5 7.6V3.8L8 1.5Z"
                stroke="#94A3B8"
                stroke-width="1.2"
              />
              <circle cx="8" cy="8" r="1.3" fill="#94A3B8" />
            </svg>
            <div>
              <div class="dash-observe-title">Observe mode</div>
              <div class="dash-observe-sub">Permissions aren't checked.</div>
            </div>
          </div>
          <div class="dash-toggle"><div class="dash-toggle-knob"></div></div>
        </div>
        <div class="dash-observe-desc">
          Every tool call is logged and allowed, whoever is enrolled.
        </div>
      </div>
      <div class="dash-metric-block">
        <div>
          <div class="dash-metric-num">1,247</div>
          <div class="dash-metric-label">AI agents tracked</div>
        </div>
        <div class="dash-metric-delta">
          <div class="dash-delta-up">&#9650; 38</div>
          <div class="dash-delta-period">this week</div>
        </div>
      </div>
      <div class="dash-enforcement-block">
        <div class="dash-enforcement-hdr">
          <span>ENFORCEMENT</span><span>LAST 24h</span>
        </div>
      </div>
      <div class="dash-ftr-dark">
        1,247 tracked &nbsp;&bull;&nbsp; 100% audit coverage
      </div>
    </div>
  </body>
</html>
```

---

#### 2.1.2 AI Tool Calls Progress List Card & Delegated Agents by Owner List Card (`.dash-card-top-right` & `.dash-card-bot-right`)

- **Compositional Recipe**:
  - **AI Tool Calls Card (`208px × 240px`)**: Combines `.dash-hdr-slate` (`AI TOOL CALLS` / `LAST 24h`), a 6-row `.tool-calls-list` where each `.tool-row` pairs an `11×11px` color swatch (`.tool-dot`), a `68px` label (`.tool-name`), a `3.5px`-tall progress bar track (`.tool-bar-track` + `.tool-bar-fill`), and a right-aligned count (`.tool-val`), plus `.dash-ftr-slate` (`across 1,247 active agents`).
  - **Delegated Agents by Owner Card (`208px × 194px`)**: Combines `.dash-hdr-slate` (`DELEGATED AGENTS BY OWNER`), a 4-row `.owners-list` of `.owner-row` key-value pairs (`email` + `count`), and `.dash-ftr-slate` (`1,201 allowed` in `#22c55e` and `0 errors` in `#ffffff`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.1.2 AI Tool Calls & Delegated Agents Cards</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #162035;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .dash-card {
        width: 208px;
        background-color: #1d293a;
        border: 1px solid #3c485e;
        border-radius: 10px;
        overflow: hidden;
        color: #ffffff;
        display: flex;
        flex-direction: column;
      }
      .dash-hdr-slate {
        height: 31px;
        border-bottom: 1px solid #2e3b4f;
        padding: 0 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.04em;
        color: #94a3b8;
      }
      .tool-calls-list {
        flex: 1;
        padding: 11px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .tool-row {
        display: flex;
        align-items: center;
        font-size: 11px;
      }
      .tool-dot {
        width: 11px;
        height: 11px;
        border-radius: 2.5px;
        margin-right: 8px;
        flex-shrink: 0;
      }
      .tool-name {
        width: 68px;
        font-size: 10.5px;
        color: #f1f5f9;
        white-space: nowrap;
      }
      .tool-bar-track {
        flex: 1;
        height: 3.5px;
        background-color: #283548;
        border-radius: 2px;
        margin: 0 8px;
        overflow: hidden;
      }
      .tool-bar-fill {
        height: 100%;
        border-radius: 2px;
      }
      .tool-val {
        width: 22px;
        text-align: right;
        font-size: 10px;
        color: #8b98ad;
      }
      .dash-ftr-slate {
        height: 30px;
        border-top: 1px solid #2e3b4f;
        padding: 0 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10px;
        color: #7c8b9f;
      }
      .owners-list {
        flex: 1;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .owner-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10.5px;
      }
      .owner-email {
        color: #f1f5f9;
      }
      .owner-count {
        color: #7c8b9f;
      }
    </style>
  </head>
  <body>
    <div class="dash-card" style="height: 240px;">
      <div class="dash-hdr-slate">
        <span>AI TOOL CALLS</span><span style="color:#64748b">LAST 24h</span>
      </div>
      <div class="tool-calls-list">
        <div class="tool-row">
          <span class="tool-dot" style="background:#e06c4f"></span
          ><span class="tool-name">Claude Code</span>
          <div class="tool-bar-track">
            <div
              class="tool-bar-fill"
              style="width:100%; background:#e06c4f"
            ></div>
          </div>
          <span class="tool-val">591</span>
        </div>
        <div class="tool-row">
          <span class="tool-dot" style="background:#10b981"></span
          ><span class="tool-name">Codex</span>
          <div class="tool-bar-track">
            <div
              class="tool-bar-fill"
              style="width:48%; background:#10b981"
            ></div>
          </div>
          <span class="tool-val">283</span>
        </div>
        <div class="tool-row">
          <span class="tool-dot" style="background:#6366f1"></span
          ><span class="tool-name">Gemini CLI</span>
          <div class="tool-bar-track">
            <div
              class="tool-bar-fill"
              style="width:33%; background:#6366f1"
            ></div>
          </div>
          <span class="tool-val">196</span>
        </div>
        <div class="tool-row">
          <span class="tool-dot" style="background:#eab308"></span
          ><span class="tool-name">OpenCode</span>
          <div class="tool-bar-track">
            <div
              class="tool-bar-fill"
              style="width:16%; background:#eab308"
            ></div>
          </div>
          <span class="tool-val">94</span>
        </div>
        <div class="tool-row">
          <span class="tool-dot" style="background:#22d3ee"></span
          ><span class="tool-name">OpenClaw</span>
          <div class="tool-bar-track">
            <div
              class="tool-bar-fill"
              style="width:12%; background:#22d3ee"
            ></div>
          </div>
          <span class="tool-val">72</span>
        </div>
        <div class="tool-row">
          <span class="tool-dot" style="background:#64748b"></span
          ><span class="tool-name">Cline</span>
          <div class="tool-bar-track">
            <div
              class="tool-bar-fill"
              style="width:11%; background:#64748b"
            ></div>
          </div>
          <span class="tool-val">64</span>
        </div>
      </div>
      <div class="dash-ftr-slate"><span>across 1,247 active agents</span></div>
    </div>

    <div class="dash-card" style="height: 194px;">
      <div class="dash-hdr-slate"><span>DELEGATED AGENTS BY OWNER</span></div>
      <div class="owners-list">
        <div class="owner-row">
          <span class="owner-email">s.rogers@email.net</span
          ><span class="owner-count">16</span>
        </div>
        <div class="owner-row">
          <span class="owner-email">c_barton@examp.com</span
          ><span class="owner-count">9</span>
        </div>
        <div class="owner-row">
          <span class="owner-email">odinson@ory.com</span
          ><span class="owner-count">8</span>
        </div>
        <div class="owner-row">
          <span class="owner-email">wanda_m@email.org</span
          ><span class="owner-count">4</span>
        </div>
      </div>
      <div class="dash-ftr-slate">
        <span
          ><strong style="color:#22c55e; font-weight:600">1,201</strong>
          allowed</span
        >
        <span
          ><strong style="color:#ffffff; font-weight:600">0</strong>
          errors</span
        >
      </div>
    </div>
  </body>
</html>
```

---

### 2.2 Solution, Deployment & Feature Cards

#### 2.2.1 Dark IAM Solution Card + Action Link (`.iam-card` + `.iam-link-cell`)

- **Compositional Recipe (Built from Layer 1)**:
  - Upper Cell `.iam-card` (`409px × 299px`, `background: #0f172a`, `padding: 58px 26px 0 26px`, `border-bottom: 1px solid #ffffff`):
    - **Layer 1.5.1 `.iam-card-icon`** (`18px × 18px`, `margin-bottom: 18px`, `#38bdf8`).
    - **Layer 1.3 `.iam-card-title`** (`15.5px`, `font-weight: 500`, `#ffffff`).
    - **Layer 1.3 `.iam-card-desc`** (`11.5px`, `line-height: 1.62`, `#cbd5e1`, `max-width: 290px`, `margin-top: 11px`).
  - Lower Action Link `.iam-link-cell` (**Layer 1.6.1**, `409px × 38px`, `padding: 0 13px`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.2.1 Dark IAM Solution Card Composite</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #0f172a;
      }
      .iam-composite {
        width: 409px;
        border: 1px solid #ffffff;
        background: #0f172a;
        color: #ffffff;
      }
      .iam-card {
        height: 299px;
        padding: 58px 26px 0 26px;
        border-bottom: 1px solid #ffffff;
      }
      .iam-card-icon {
        width: 18px;
        height: 18px;
        margin-bottom: 18px;
      }
      .iam-card-title {
        font-size: 15.5px;
        font-weight: 500;
        color: #ffffff;
        letter-spacing: -0.01em;
      }
      .iam-card-desc {
        margin-top: 11px;
        font-size: 11.5px;
        line-height: 1.62;
        color: #cbd5e1;
        max-width: 290px;
      }
      .iam-link-cell {
        height: 38px;
        padding: 0 13px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11.5px;
        color: #f1f5f9;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="iam-composite">
      <div class="iam-card">
        <div class="iam-card-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="3.5"
              y="5"
              width="9"
              height="7.5"
              rx="1.5"
              stroke="#38BDF8"
              stroke-width="1.2"
            />
            <path
              d="M8 2.5V5M6 8.5H6.01M10 8.5H10.01M6 10.5H10"
              stroke="#38BDF8"
              stroke-width="1.2"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <h3 class="iam-card-title">AI Agent Identity (Agent IAM)</h3>
        <p class="iam-card-desc">
          Machine-scale identity and access management for AI agents, autonomous
          workflows, and machine-to-machine systems &mdash; with the auth,
          audit, and authorization controls every agentic system needs.
        </p>
      </div>
      <a href="#" class="iam-link-cell"
        ><span>Explore Agent IAM</span><span>&rarr;</span></a
      >
    </div>
  </body>
</html>
```

---

#### 2.2.2 Isometric Deployment Stack Card (`.deploy-card`)

- **Compositional Recipe (Built from Layer 1)**:
  - Outer Flex Column `.deploy-card` (`409px × 622px`).
  - Top Visual Canvas **Layer 1.5.2 `.deploy-illustration`** (`409px × 400px` light slate gradient + isometric 3D stack SVG).
  - Bottom Dark Copy Panel `.deploy-body` (`409px × 222px`, `background: #0f172a`, `padding: 25px 26px 24px 26px`, `justify-content: space-between`):
    - Top header row `.deploy-card-hdr` (`15px`, `font-weight: 500`, `#ffffff`, title + `→`).
    - Bottom description `.deploy-card-text` (`11.5px`, `line-height: 1.56`, `#94a3b8`, bold white lead-in `<strong>` + em-dash).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.2.2 Isometric Deployment Stack Card</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #0f172a;
      }
      .deploy-card {
        width: 409px;
        height: 622px;
        border: 1px solid #ffffff;
        display: flex;
        flex-direction: column;
      }
      .deploy-illustration {
        height: 400px;
        background: linear-gradient(
          180deg,
          #d4d7dc 0%,
          #e0e3e7 55%,
          #eaeaec 100%
        );
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .deploy-body {
        flex: 1;
        background-color: #0f172a;
        padding: 25px 26px 24px 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .deploy-card-hdr {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 15px;
        font-weight: 500;
        color: #ffffff;
        letter-spacing: -0.01em;
      }
      .deploy-card-text {
        font-size: 11.5px;
        line-height: 1.56;
        color: #94a3b8;
        max-width: 345px;
      }
      .deploy-card-text strong {
        color: #ffffff;
        font-weight: 500;
      }
    </style>
  </head>
  <body>
    <div class="deploy-card">
      <div class="deploy-illustration">
        <svg width="409" height="400" viewBox="0 0 409 400" fill="none">
          <path
            d="M0 120L409 356M0 240L280 400M130 0L409 160M409 120L0 356M409 240L130 400"
            stroke="#CBD5E1"
            stroke-width="0.7"
            opacity="0.55"
          />
          <polygon
            points="205,228 334,303 205,378 76,303"
            fill="#C4CAD4"
            opacity="0.65"
          />
          <polygon
            points="205,220 296,273 205,326 114,273"
            fill="#475569"
            opacity="0.35"
          />
          <g transform="translate(0, 125)">
            <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
            <polygon points="205,74 301,129 205,184 109,129" fill="#3B82F6" />
            <polygon points="109,129 205,184 205,198 109,143" fill="#38BDF8" />
            <polygon points="301,129 205,184 205,198 301,143" fill="#1D4ED8" />
          </g>
          <g transform="translate(0, 101)">
            <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
            <polygon points="205,74 301,129 205,184 109,129" fill="#EC4899" />
            <polygon points="109,129 205,184 205,198 109,143" fill="#F472B6" />
            <polygon points="301,129 205,184 205,198 301,143" fill="#9D174D" />
          </g>
          <g transform="translate(0, 77)">
            <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
            <polygon points="205,74 301,129 205,184 109,129" fill="#DC2626" />
            <polygon points="109,129 205,184 205,198 109,143" fill="#F87171" />
            <polygon points="301,129 205,184 205,198 301,143" fill="#7F1D1D" />
          </g>
          <g transform="translate(0, 53)">
            <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
            <polygon points="205,74 301,129 205,184 109,129" fill="#EA580C" />
            <polygon points="109,129 205,184 205,198 109,143" fill="#FB923C" />
            <polygon points="301,129 205,184 205,198 301,143" fill="#9A3412" />
          </g>
          <g transform="translate(0, 29)">
            <polygon points="205,82 293,133 205,184 117,133" fill="#1E293B" />
            <polygon points="205,74 301,129 205,184 109,129" fill="#D97706" />
            <polygon points="109,129 205,184 205,198 109,143" fill="#FACC15" />
            <polygon points="301,129 205,184 205,198 301,143" fill="#A16207" />
          </g>
          <g transform="translate(0, 5)">
            <polygon points="205,74 301,129 205,184 109,129" fill="#00B84C" />
            <path
              d="M173,92.3L269,147.3M141,110.6L237,165.6M237,92.3L141,147.3M269,110.6L173,165.6"
              stroke="#8BF9A2"
              stroke-width="0.9"
            />
            <polygon points="109,129 205,184 205,198 109,143" fill="#22E568" />
            <polygon points="301,129 205,184 205,198 301,143" fill="#008A37" />
          </g>
        </svg>
      </div>
      <div class="deploy-body">
        <div class="deploy-card-hdr">
          <span>Open Source IAM</span><span>&rarr;</span>
        </div>
        <p class="deploy-card-text">
          <strong>Open Source Deployment</strong> &mdash; Run and try
          Ory&rsquo;s open-source identity and access management components on
          your own infrastructure. Full transparency, no vendor lock-in &mdash;
          ideal to test your specific use-cases or proof-of-concept your next
          big idea.
        </p>
      </div>
    </div>
  </body>
</html>
```

---

#### 2.2.3 Vertical Editorial Feature Block (`.why-feature`)

- **Compositional Recipe (Built from Layer 1)**:
  - Container `.why-feature` (`max-width: 365px`).
  - Top Icon: **Layer 1.5.1 `.why-feature-icon`** (`18px × 18px`, `margin-bottom: 18px`, stroke `#5048e5`).
  - Middle Heading: **Layer 1.3 `.why-feature-title`** (`15.5px`, `font-weight: 500`, `#0f172a`, `letter-spacing: -0.01em`).
  - Bottom Copy: **Layer 1.3.4 `.why-feature-desc`** (`11.5px`, `line-height: 1.62`, `#334155`, `margin-top: 12px`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.2.3 Vertical Editorial Feature Block</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
        display: flex;
        gap: 48px;
      }
      .why-feature {
        max-width: 365px;
      }
      .why-feature-icon {
        width: 18px;
        height: 18px;
        margin-bottom: 18px;
      }
      .why-feature-title {
        font-size: 15.5px;
        font-weight: 500;
        color: #0f172a;
        letter-spacing: -0.01em;
      }
      .why-feature-desc {
        margin-top: 12px;
        font-size: 11.5px;
        line-height: 1.62;
        color: #334155;
      }
    </style>
  </head>
  <body>
    <div class="why-feature">
      <div class="why-feature-icon">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect
            x="2"
            y="2"
            width="8.5"
            height="8.5"
            rx="1.5"
            stroke="#5048E5"
            stroke-width="1.2"
          />
          <rect
            x="5.5"
            y="5.5"
            width="8.5"
            height="8.5"
            rx="1.5"
            stroke="#5048E5"
            stroke-width="1.2"
          />
        </svg>
      </div>
      <h3 class="why-feature-title">Flexible IAM</h3>
      <p class="why-feature-desc">
        Built cloud native for any cloud, Ory features a true modular "mix &amp;
        match" architecture and a headless design that grants you unlimited
        UI/UX ownership.
      </p>
    </div>
  </body>
</html>
```

---

### 2.3 Case Study & Testimonial Composites

#### 2.3.1 Client Case Study Metric Card (`.case-col` + `.case-link-cell`)

- **Compositional Recipe (Built from Layer 1)**:
  - Upper Metric Cell `.case-col` (`613.5px × 259px`, `padding: 27px 26px 0 26px`, `border-bottom: 1px solid #0f1729`):
    - Brand wordmark (`.case-logo-deriv` or `.case-logo-rmn`).
    - Subtitle `.case-subtitle` (`15px`, `#0f172a`, `margin-top: 6px`).
    - 2-Column Metric Sub-Grid `.case-stats-row` (`grid-template-columns: 280px 1fr`, `gap: 20px`, `margin-top: 30px`) containing two **Layer 1.3.3 `.case-stat-num` + `.case-stat-desc`** pairs.
  - Lower Action Link `.case-link-cell` (**Layer 1.6.1**, `613.5px × 49px`, `padding: 0 26px`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.3.1 Client Case Study Metric Card</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;800&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #f8fafc;
      }
      .case-card-wrap {
        width: 613.5px;
        background: #ffffff;
        border: 1px solid #0f1729;
      }
      .case-col {
        height: 259px;
        padding: 27px 26px 0 26px;
        border-bottom: 1px solid #0f1729;
      }
      .case-logo-deriv {
        font-size: 29px;
        font-weight: 800;
        font-style: italic;
        letter-spacing: -0.04em;
        color: #000000;
        line-height: 1;
      }
      .case-subtitle {
        margin-top: 6px;
        font-size: 15px;
        color: #0f172a;
      }
      .case-stats-row {
        margin-top: 30px;
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 20px;
      }
      .case-stat-num {
        font-size: 47px;
        line-height: 1;
        letter-spacing: -0.03em;
        color: #5048e5;
      }
      .case-stat-desc {
        margin-top: 14px;
        font-size: 13px;
        line-height: 1.45;
        color: #0f172a;
      }
      .case-link-cell {
        height: 49px;
        padding: 0 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="case-card-wrap">
      <div class="case-col">
        <div class="case-logo-deriv">deriv</div>
        <div class="case-subtitle">Migrated 3M users to Ory</div>
        <div class="case-stats-row">
          <div>
            <div class="case-stat-num">80%</div>
            <div class="case-stat-desc">
              Cut engineering overhead by<br />deploying Ory
            </div>
          </div>
          <div>
            <div class="case-stat-num">8-10%</div>
            <div class="case-stat-desc">
              Increase in visitor sign-ups after<br />deploying Ory
            </div>
          </div>
        </div>
      </div>
      <a href="#" class="case-link-cell"
        ><span>Deriv case study</span><span>&rarr;</span></a
      >
    </div>
  </body>
</html>
```

---

#### 2.3.2 Concentric Arc Author Attribution Panel (`.quote-right`)

- **Compositional Recipe (Built from Layer 1)**:
  - Container `.quote-right` (`459px × 462px`, `position: relative`, `overflow: hidden`, `background: #ffffff`).
  - Background **Layer 1.4.3 `.quote-arcs-svg`** (`12` concentric `#635bff` circles).
  - Floating Author Badge `.quote-author-badge` (`position: absolute`, `background: #ffffff`, `padding: 6px 10px`, `gap: 14px`):
    - Square Avatar `.quote-avatar` (`38px × 38px`, `border: 1px solid #0f1729`, `border-radius: 3px`, grayscale radial gradient).
    - Name `.quote-author-name` (`11px`, `font-weight: 600`, `#0f172a`) + Role `.quote-author-role` (`11px`, `#475569`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.3.2 Concentric Arc Author Attribution Panel</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #f8fafc;
      }
      .quote-right {
        width: 459px;
        height: 462px;
        position: relative;
        overflow: hidden;
        background: #ffffff;
        border: 1px solid #0f1729;
      }
      .quote-arcs-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .quote-author-badge {
        position: absolute;
        left: 93px;
        top: 228px;
        display: flex;
        align-items: center;
        gap: 14px;
        background: #ffffff;
        padding: 6px 10px;
        z-index: 2;
      }
      .quote-avatar {
        width: 38px;
        height: 38px;
        border: 1px solid #0f1729;
        border-radius: 3px;
        background: radial-gradient(
          circle at 50% 40%,
          #9ca3af 0%,
          #4b5563 70%,
          #374151 100%
        );
        flex-shrink: 0;
      }
      .quote-author-name {
        font-size: 11px;
        font-weight: 600;
        color: #0f172a;
        line-height: 1.35;
      }
      .quote-author-role {
        font-size: 11px;
        color: #475569;
        line-height: 1.35;
      }
    </style>
  </head>
  <body>
    <div class="quote-right">
      <svg class="quote-arcs-svg" viewBox="0 0 459 462" fill="none">
        <circle cx="485" cy="300" r="85" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="125" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="165" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="205" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="245" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="285" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="325" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="365" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="405" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="445" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="485" stroke="#635BFF" stroke-width="0.9" />
        <circle cx="485" cy="300" r="525" stroke="#635BFF" stroke-width="0.9" />
      </svg>
      <div class="quote-author-badge">
        <div class="quote-avatar"></div>
        <div>
          <div class="quote-author-name">Benjamin Billings</div>
          <div class="quote-author-role">
            Engineering Manager, Identity Platforms
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
```

---

### 2.4 Lists, Accordions, Code Windows & Directory Structures

#### 2.4.1 External Resource Link List (`.make-links-list`)

- **Compositional Recipe (Built from Layer 1)**:
  - Vertical stack of 4 **Layer 1.6.1 `.make-link-row`** items (`width: 562px`, `height: 48.75px` each, `border-top: 1px solid #0f1729`) used in `Make identity your own`: `Documentation`, `Integrations`, `Community`, and `Ory Agent Plugins`.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.4.1 External Resource Link List</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
      }
      .make-links-list {
        width: 562px;
      }
      .make-link-row {
        height: 48.75px;
        border-top: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
      .make-link-row:hover {
        color: #5048e5;
      }
    </style>
  </head>
  <body>
    <div class="make-links-list">
      <a href="#" class="make-link-row"
        ><span>Documentation</span><span>&#8599;</span></a
      >
      <a href="#" class="make-link-row"
        ><span>Integrations</span><span>&#8599;</span></a
      >
      <a href="#" class="make-link-row"
        ><span>Community</span><span>&#8599;</span></a
      >
      <a href="#" class="make-link-row"
        ><span>Ory Agent Plugins</span><span>&#8599;</span></a
      >
    </div>
  </body>
</html>
```

---

#### 2.4.2 Featured Article Card & Stacked Articles Feed List (`.article-featured` & `.articles-list`)

- **Compositional Recipe (Built from Layer 1)**:
  - **Featured Article Card (`.article-featured`, `768px` wide)**:
    - Top `1px solid #0f1729` border (`padding-top: 22px`, `display: flex`, `gap: 26px`).
    - Left: **Layer 1.4.4 `.article-thumb`** (`348px × 182px` blurred thumbnail).
    - Middle: **Layer 1.2.1 `.article-meta`** (`Blog` + `October 22, 2026`) + `.article-featured-title` (`15.5px`) + `.article-featured-desc` (`11.5px`, `max-width: 335px`).
    - Right: **Layer 1.1.5 `.article-arrow-btn`** (`38px × 38px` dark square button, `margin-top: 31px`).
  - **Stacked Articles Feed List (`.articles-list`, `384px` wide)**:
    - 4 stacked `.article-list-item` rows, each with `border-top: 1px solid #0f1729`, `padding: 21px 0 22px 0`, combining **Layer 1.2.1 `.article-meta`** + `.article-list-title` (`15.5px`, `line-height: 1.34`, `margin-top: 13px`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.4.2 Featured Article & Stacked Articles Feed List</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
      }
      .articles-grid {
        display: grid;
        grid-template-columns: 768px 384px;
        gap: 25px;
      }
      .article-featured {
        border-top: 1px solid #0f1729;
        padding-top: 22px;
        display: flex;
        align-items: flex-start;
        gap: 26px;
      }
      .article-thumb {
        width: 348px;
        height: 182px;
        border: 1px solid #0f1729;
        border-radius: 4px;
        overflow: hidden;
        position: relative;
        background-color: #eef2f6;
        flex-shrink: 0;
      }
      .article-thumb-blur {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: blur(16px);
      }
      .article-thumb-bar {
        width: 310px;
        height: 44px;
        background: linear-gradient(
          90deg,
          #6366f1 0%,
          #1e293b 30%,
          #0f172a 100%
        );
        border-radius: 8px;
      }
      .article-featured-content {
        flex: 1;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
      }
      .article-meta {
        font-size: 9px;
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .article-meta-tag {
        font-weight: 600;
        color: #0f172a;
      }
      .article-meta-date {
        color: #64748b;
      }
      .article-featured-title {
        margin-top: 14px;
        font-size: 15.5px;
        line-height: 1.32;
        font-weight: 400;
        color: #0f172a;
      }
      .article-featured-desc {
        margin-top: 10px;
        font-size: 11.5px;
        line-height: 1.56;
        color: #334155;
        max-width: 335px;
      }
      .article-arrow-btn {
        width: 38px;
        height: 38px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 31px;
        text-decoration: none;
        flex-shrink: 0;
      }
      .articles-list {
        display: flex;
        flex-direction: column;
      }
      .article-list-item {
        border-top: 1px solid #0f1729;
        padding: 21px 0 22px 0;
        text-decoration: none;
        color: inherit;
      }
      .article-list-item:first-child {
        padding-bottom: 20px;
      }
      .article-list-title {
        margin-top: 13px;
        font-size: 15.5px;
        line-height: 1.34;
        font-weight: 400;
        color: #0f172a;
        max-width: 350px;
      }
    </style>
  </head>
  <body>
    <div class="articles-grid">
      <div class="article-featured">
        <div class="article-thumb">
          <div class="article-thumb-blur">
            <div class="article-thumb-bar"></div>
          </div>
        </div>
        <div class="article-featured-content">
          <div>
            <div class="article-meta">
              <span class="article-meta-tag">Blog</span
              ><span class="article-meta-date">October 22, 2026</span>
            </div>
            <h3 class="article-featured-title">
              Ory Powers The New<br />Agent Security Lifecycle
            </h3>
            <p class="article-featured-desc">
              Ory's new Build and Deploy capabilities complete the AI agent
              security lifecycle, bringing visibility, identity, and control
              together in one platform.
            </p>
          </div>
          <a href="#" class="article-arrow-btn">&rarr;</a>
        </div>
      </div>
      <div class="articles-list">
        <a href="#" class="article-list-item"
          ><div class="article-meta">
            <span class="article-meta-tag">Blog</span
            ><span class="article-meta-date">October 22, 2026</span>
          </div>
          <h4 class="article-list-title">
            Ory Powers The New Agent Security Lifecycle
          </h4></a
        >
        <a href="#" class="article-list-item"
          ><div class="article-meta">
            <span class="article-meta-tag">Blog</span
            ><span class="article-meta-date">October 22, 2026</span>
          </div>
          <h4 class="article-list-title">
            The Agent Security Solution Guide: Observe, Enforce, Build, and
            Deploy
          </h4></a
        >
        <a href="#" class="article-list-item"
          ><div class="article-meta">
            <span class="article-meta-tag">Blog</span
            ><span class="article-meta-date">October 22, 2026</span>
          </div>
          <h4 class="article-list-title">
            Technical Deep Dive: Building and Deploying Secure AI Agents
          </h4></a
        >
        <a href="#" class="article-list-item"
          ><div class="article-meta">
            <span class="article-meta-tag">Blog</span
            ><span class="article-meta-date">October 22, 2026</span>
          </div>
          <h4 class="article-list-title">
            Ory&rsquo;s Response to the eMudhra and PHP Vulnerabilities
          </h4></a
        >
      </div>
    </div>
  </body>
</html>
```

---

#### 2.4.3 Interactive FAQ Accordion List (`.faq-list`)

- **Compositional Recipe**:
  - Container `.faq-list` (`width: 575px`).
  - 5 stacked `.faq-item` rows (`height: 42.5px`, `border-top: 1px solid #0f1729`, `display: flex`, `justify-content: space-between`, `align-items: center`, `font-size: 11.5px`, `color: #0f172a`), each with a right-aligned `12×12px` downward chevron SVG (`.faq-chevron`, `#64748b`) that rotates `180deg` on click.

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.4.3 Interactive FAQ Accordion List</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #ffffff;
      }
      .faq-list {
        width: 575px;
      }
      .faq-item {
        height: 42.5px;
        border-top: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11.5px;
        color: #0f172a;
        cursor: pointer;
      }
      .faq-chevron {
        color: #64748b;
        transition: transform 0.2s ease;
      }
    </style>
  </head>
  <body>
    <div class="faq-list">
      <div
        class="faq-item"
        onclick="const c=this.querySelector('svg'); c.style.transform=c.style.transform==='rotate(180deg)'?'':'rotate(180deg)'"
      >
        <span>What is identity and access management (IAM)?</span>
        <svg
          class="faq-chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div
        class="faq-item"
        onclick="const c=this.querySelector('svg'); c.style.transform=c.style.transform==='rotate(180deg)'?'':'rotate(180deg)'"
      >
        <span>What is the difference between IAM and CIAM?</span>
        <svg
          class="faq-chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div
        class="faq-item"
        onclick="const c=this.querySelector('svg'); c.style.transform=c.style.transform==='rotate(180deg)'?'':'rotate(180deg)'"
      >
        <span>What is the difference between IAM and SSO?</span>
        <svg
          class="faq-chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div
        class="faq-item"
        onclick="const c=this.querySelector('svg'); c.style.transform=c.style.transform==='rotate(180deg)'?'':'rotate(180deg)'"
      >
        <span>Can you self-host an IAM solution?</span>
        <svg
          class="faq-chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div
        class="faq-item"
        onclick="const c=this.querySelector('svg'); c.style.transform=c.style.transform==='rotate(180deg)'?'':'rotate(180deg)'"
      >
        <span
          >What's the difference between Ory Open Source, Ory Enterprise
          License, and Ory Network?</span
        >
        <svg
          class="faq-chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
      </div>
    </div>
  </body>
</html>
```

---

#### 2.4.4 Syntax-Highlighted Code Window (`.make-code-window`)

- **Compositional Recipe**:
  - Outer Shell `.make-code-window` (`613.5px × 451px`, `background: #111729`, `display: flex`, `flex-direction: column`).
  - Header Bar `.make-code-hdr` (`height: 41px`, `background: #020617`, `padding: 0 16px`, `font-size: 11px`, `color: #4fb3c4`) with `NodeJS` label on left and `14×14px` copy icon SVG on right.
  - Code Body `.make-code-body` (`flex: 1`, `padding: 18px 16px`, `font-family: 'JetBrains Mono', monospace`, `font-size: 11.2px`, `line-height: 1.56`, `white-space: pre`) using syntax token spans `.tok-comment` (`#6e7681`), `.tok-kw` (`#ff7b72`), `.tok-fn` (`#d2a8ff`), `.tok-str` (`#a5d6ff`), and `.tok-prop` (`#79c0ff`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.4.4 Syntax-Highlighted Code Window</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&family=JetBrains+Mono:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #f8fafc;
      }
      .make-code-window {
        width: 613.5px;
        height: 451px;
        background-color: #111729;
        display: flex;
        flex-direction: column;
      }
      .make-code-hdr {
        height: 41px;
        background-color: #020617;
        padding: 0 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        color: #4fb3c4;
      }
      .make-code-body {
        flex: 1;
        padding: 18px 16px;
        font-family: "JetBrains Mono", monospace;
        font-size: 11.2px;
        line-height: 1.56;
        color: #e6edf3;
        white-space: pre;
      }
      .tok-comment {
        color: #6e7681;
      }
      .tok-kw {
        color: #ff7b72;
      }
      .tok-fn {
        color: #d2a8ff;
      }
      .tok-str {
        color: #a5d6ff;
      }
      .tok-prop {
        color: #79c0ff;
      }
    </style>
  </head>
  <body>
    <div class="make-code-window">
      <div class="make-code-hdr">
        <span>NodeJS</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          style="cursor:pointer"
        >
          <rect
            x="4.5"
            y="4.5"
            width="7.5"
            height="7.5"
            rx="1"
            stroke="#94A3B8"
            stroke-width="1.1"
          />
          <path
            d="M2.5 9.5V3C2.5 2.45 2.95 2 3.5 2H10"
            stroke="#94A3B8"
            stroke-width="1.1"
          />
        </svg>
      </div>
      <div class="make-code-body">
        <span class="tok-comment">// 1. Import SDK</span>
        <span class="tok-kw">import</span> {
        <span class="tok-fn">FrontendApi</span>,
        <span class="tok-fn">Configuration</span> }
        <span class="tok-kw">from</span>
        <span class="tok-str">"@ory/client-fetch"</span>

        <span class="tok-comment">// 2. Configure Ory</span>
        <span class="tok-kw">const</span> basePath = process.env.ORY_URL;

        <span class="tok-kw">const</span> ory = <span class="tok-kw">new</span>
        <span class="tok-fn">FrontendApi</span>( <span class="tok-kw">new</span>
        <span class="tok-fn">Configuration</span>({ basePath,
        <span class="tok-prop">credentials:</span>
        <span class="tok-str">"include"</span>, }) );

        <span class="tok-comment">// 3. Sign in or grab session.</span>
        <span class="tok-kw">const</span> data =
        <span class="tok-kw">await</span> ory.<span class="tok-fn"
          >toSession</span
        >()
      </div>
    </div>
  </body>
</html>
```

---

#### 2.4.5 Footer Directory Column & Newsletter Subscription Composite (`.footer-col` & `.footer-newsletter-right`)

- **Compositional Recipe (Built from Layer 1)**:
  - **Footer Directory Column (`.footer-col`)**: Combines a `11.5px` semibold white category header (`.footer-col-title`, `margin-bottom: 15px`) with a vertical stack of `11.2px` muted slate links (`#8794aa`, `line-height: 2.02`, hover `#ffffff`).
  - **Newsletter Subscription Composite (`.footer-newsletter-right`)**: Horizontal flex cluster (`gap: 36px`) pairing `.footer-news-title` + `.footer-news-sub` on the left with `.footer-news-form` (`gap: 14px`) combining **Layer 1.6.1 `.footer-news-input`** (`224×38px`) and **Layer 1.1.5 `.footer-news-submit`** (`37×38px`).

##### Sandboxed Component Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>2.4.5 Footer Directory Column & Newsletter Form</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        padding: 40px;
        background: #020617;
        color: #ffffff;
        display: flex;
        gap: 80px;
        align-items: flex-start;
      }
      .footer-col {
        display: flex;
        flex-direction: column;
      }
      .footer-col-title {
        font-size: 11.5px;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 15px;
      }
      .footer-col a {
        font-size: 11.2px;
        line-height: 2.02;
        color: #8794aa;
        text-decoration: none;
        white-space: nowrap;
      }
      .footer-col a:hover {
        color: #ffffff;
      }
      .footer-newsletter-right {
        display: flex;
        align-items: center;
        gap: 36px;
        padding-top: 20px;
      }
      .footer-news-title {
        font-size: 11.5px;
        font-weight: 600;
        color: #ffffff;
      }
      .footer-news-sub {
        margin-top: 5px;
        font-size: 11.5px;
        color: #8794aa;
      }
      .footer-news-form {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .footer-news-input {
        width: 224px;
        height: 38px;
        background: #0f172a;
        border: 1px solid #334155;
        border-radius: 4px;
        padding: 0 12px;
        font-size: 12px;
        color: #fff;
        outline: none;
      }
      .footer-news-input::placeholder {
        color: #8794aa;
      }
      .footer-news-submit {
        width: 37px;
        height: 38px;
        background: #ffffff;
        border: none;
        border-radius: 4px;
        color: #020617;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="footer-col">
      <div class="footer-col-title">Product</div>
      <a href="#">Ory Network</a>
      <a href="#">Ory Enterprise License</a>
      <a href="#">Deployment options</a>
      <a href="#">Ory Agent Security</a>
      <a href="#">Ory Kratos: Identities</a>
      <a href="#">Pricing</a>
    </div>
    <div class="footer-newsletter-right">
      <div>
        <div class="footer-news-title">Subscribe to the Ory newsletter</div>
        <div class="footer-news-sub">
          Sent every month, unsubscribe anytime.
        </div>
      </div>
      <form class="footer-news-form" onsubmit="event.preventDefault()">
        <input
          type="email"
          class="footer-news-input"
          placeholder="Enter your email address"
        />
        <button type="submit" class="footer-news-submit">&rarr;</button>
      </form>
    </div>
  </body>
</html>
```

---

## 5. Layer 3: Full Page Sections (Macro-Organisms)

Each Layer 3 section is a full-width macro-organism spanning `100%` of the viewport width while constraining its structural grid to the centered `1229px` spine (`x = 305px` to `x = 1533px`). Below are the complete architectural specifications, compositional trees, and standalone browser-runnable sandboxes for all 17 page sections.

---

### 3.1 Top Announcement Bar (`y = 0..29px`, Height: `29px`)

- **Surface & Borders**: Full-width `#0f172a` background; `1229px` centered container with `1px solid #67e8f9` left and right borders.
- **Internal Layout**: Flexbox (`justify-content: space-between`, `align-items: center`, `padding: 0 26px`).
- **Assembled Components**:
  - **Layer 1.2.1 `.announcement-new`** (`New` in `#67e8f9`) + announcement link text (`11.5px`, `#ffffff`, `gap: 8px`).
  - Close button `.announcement-close` (`×`, `14px`, `#94a3b8`).

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.1 Top Announcement Bar</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
      }
      .announcement-bar {
        height: 29px;
        background-color: #0f172a;
        font-size: 11.5px;
        color: #ffffff;
        width: 100%;
      }
      .announcement-inner {
        width: 1229px;
        margin: 0 auto;
        height: 100%;
        border-left: 1px solid #67e8f9;
        border-right: 1px solid #67e8f9;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 26px;
      }
      .announcement-left {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .announcement-new {
        color: #67e8f9;
        font-weight: 500;
      }
      .announcement-left a {
        color: #ffffff;
        text-decoration: none;
      }
      .announcement-close {
        color: #94a3b8;
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
        background: none;
        border: none;
      }
    </style>
  </head>
  <body>
    <div class="announcement-bar">
      <div class="announcement-inner">
        <div class="announcement-left">
          <span class="announcement-new">New</span>
          <a href="#"
            >What are your agents doing? Ory Agent Security knows, see how now
            &rarr;</a
          >
        </div>
        <button class="announcement-close" aria-label="Close">&times;</button>
      </div>
    </div>
  </body>
</html>
```

---

### 3.2 Main Navigation Header (`y = 29..91px`, Height: `62px`)

- **Surface & Borders**: Full-width `#ffffff` background with `1px solid #0f1729` full-bleed bottom border; `1229px` container with `1px solid #0f1729` left and right borders.
- **Internal Layout**: Flexbox (`justify-content: space-between`, `align-items: center`, `padding: 0 26px`).
- **Assembled Components**:
  - Left Cluster (`.navbar-left`, `gap: 60px`): **Layer 1.5.1 `.ory-logo`** (`35×14px` SVG) + `.nav-links` (`gap: 17px`, `12.5px`, `Product`, `Solutions`, `Resources`, `Developers`, `Company`, `Pricing`).
  - Right Cluster (`.navbar-right`, `gap: 7px`): Three **Layer 1.1.4 `.nav-btn`** buttons (`Contact`, `Login`, `Get Started`).

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.2 Main Navigation Header</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
      }
      .navbar {
        height: 62px;
        background-color: #ffffff;
        border-bottom: 1px solid #0f1729;
        width: 100%;
      }
      .navbar-inner {
        width: 1229px;
        margin: 0 auto;
        height: 100%;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 26px;
      }
      .navbar-left {
        display: flex;
        align-items: center;
        gap: 60px;
      }
      .ory-logo {
        display: flex;
        align-items: center;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 17px;
        font-size: 12.5px;
        color: #0f172a;
      }
      .nav-links a {
        color: inherit;
        text-decoration: none;
      }
      .navbar-right {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .nav-btn {
        height: 32px;
        padding: 0 12px;
        border: 1px solid #e1e7ef;
        border-radius: 4px;
        background: #ffffff;
        color: #0f172a;
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <header class="navbar">
      <div class="navbar-inner">
        <div class="navbar-left">
          <a href="#" class="ory-logo" aria-label="Ory Home">
            <svg width="35" height="14" viewBox="0 0 35 14" fill="none">
              <path
                d="M5.8 1.2C2.9 1.2 0.8 3.5 0.8 7C0.8 10.5 2.9 12.8 5.8 12.8C8.7 12.8 10.8 10.5 10.8 7C10.8 3.5 8.7 1.2 5.8 1.2ZM5.8 10.7C4.1 10.7 3.1 9.2 3.1 7C3.1 4.8 4.1 3.3 5.8 3.3C7.5 3.3 8.5 4.8 8.5 7C8.5 9.2 7.5 10.7 5.8 10.7Z"
                fill="#0F172A"
              />
              <path
                d="M13.2 1.4H17.9C20.2 1.4 21.6 2.7 21.6 4.8C21.6 6.3 20.8 7.4 19.4 7.9L21.9 12.6H19.4L17.2 8.2H15.5V12.6H13.2V1.4ZM17.6 6.4C18.8 6.4 19.4 5.8 19.4 4.8C19.4 3.8 18.8 3.3 17.6 3.3H15.5V6.4H17.6Z"
                fill="#0F172A"
              />
              <path
                d="M27.3 8.2L23.5 1.4H26.1L28.5 6.1L30.9 1.4H33.5L29.6 8.2V12.6H27.3V8.2Z"
                fill="#0F172A"
              />
            </svg>
          </a>
          <nav class="nav-links">
            <a href="#">Product</a><a href="#">Solutions</a
            ><a href="#">Resources</a><a href="#">Developers</a
            ><a href="#">Company</a><a href="#">Pricing</a>
          </nav>
        </div>
        <div class="navbar-right">
          <a href="#" class="nav-btn">Contact</a
          ><a href="#" class="nav-btn">Login</a
          ><a href="#" class="nav-btn">Get Started</a>
        </div>
      </div>
    </header>
  </body>
</html>
```

---

### 3.3 Hero Section (`y = 91..756px`, Height: `665px`)

- **Surface & Borders**: Full-width `#ffffff` background with `1px solid #0f1729` full-bleed bottom border; `1229px` container split 50/50 (`613.5px + 613.5px`) by a `1px solid #0f1729` center vertical hairline at `x = 919px`.
- **Assembled Components**:
  - **Left Column (`.hero-left`, `padding: 162px 26px 0 26px`)**:
    - **Layer 1.3.1 `.hero-title`** (`51.5px`) + **Layer 1.3 `.hero-desc`** (`15.2px`, `margin-top: 23px`, `max-width: 535px`) + `.hero-actions` (`margin-top: 30px`, `gap: 8px`) containing **Layer 1.1.1 `.btn-pill-dark`** and **Layer 1.1.2 `.btn-pill-outline`**.
  - **Right Column (`.hero-right`, `613.5px × 664px`)**:
    - Top `612px`: **Layer 1.4.2 `.hero-dashboard-canvas`** containing **Layer 2.1.1 `.dash-card-left`** (`left: 25px, top: 83px`), **Layer 2.1.2 `.dash-card-top-right`** (`left: 380px, top: 83px`), and **Layer 2.1.2 `.dash-card-bot-right`** (`left: 380px, top: 335px`).
    - Bottom `52px`: **Layer 1.4.1 `.bg-dots`** with `border-top: 1px solid #0f1729`.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.3 Hero Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
      }
      .section-light {
        width: 100%;
        background: #ffffff;
        border-bottom: 1px solid #0f1729;
      }
      .hero-grid {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        display: grid;
        grid-template-columns: 613.5px 613.5px;
        height: 664px;
      }
      .hero-left {
        border-right: 1px solid #0f1729;
        padding: 162px 26px 0 26px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
      }
      .hero-title {
        font-size: 51.5px;
        line-height: 1.04;
        letter-spacing: -0.032em;
        font-weight: 400;
        color: #0f172a;
      }
      .hero-title .indigo {
        color: #5048e5;
      }
      .hero-desc {
        margin-top: 23px;
        font-size: 15.2px;
        line-height: 1.46;
        letter-spacing: -0.01em;
        color: #1e293b;
        max-width: 535px;
      }
      .hero-actions {
        margin-top: 30px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .btn-pill-dark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background: #1d283a;
        color: #fff;
        font-size: 12px;
        font-weight: 500;
        border: 1px solid #1d283a;
        text-decoration: none;
      }
      .btn-pill-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background: #fff;
        color: #0f172a;
        font-size: 12px;
        font-weight: 500;
        border: 1px solid #e2e8f0;
        text-decoration: none;
      }
      .hero-right {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .hero-dashboard-canvas {
        height: 612px;
        position: relative;
        background: linear-gradient(
          180deg,
          #11192c 0%,
          #162035 55%,
          #2b384e 85%,
          #48566b 100%
        );
        overflow: hidden;
      }
      .hero-dashboard-canvas::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(
            to right,
            rgba(255, 255, 255, 0.035) 1px,
            transparent 1px
          ),
          linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.035) 1px,
            transparent 1px
          );
        background-size: 122.7px 122.4px;
      }
      .hero-bottom-dots {
        height: 52px;
        border-top: 1px solid #0f1729;
        background-color: #f8fafc;
        background-image: radial-gradient(#64748b 1px, transparent 1px);
        background-size: 13px 13px;
        background-position: 6px 6px;
      }
      .dash-card {
        position: absolute;
        background: #1d293a;
        border: 1px solid #3c485e;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 16px 36px rgba(2, 6, 23, 0.35);
        color: #fff;
        display: flex;
        flex-direction: column;
      }
      .dash-card-left {
        left: 25px;
        top: 83px;
        width: 335px;
        height: 446px;
      }
      .dash-card-top-right {
        left: 380px;
        top: 83px;
        width: 208px;
        height: 240px;
      }
      .dash-card-bot-right {
        left: 380px;
        top: 335px;
        width: 208px;
        height: 194px;
      }
      .dash-hdr-dark {
        height: 31px;
        background: #0f1629;
        border-bottom: 1px solid #283447;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.05em;
        color: #94a3b8;
      }
      .dash-hdr-slate {
        height: 31px;
        border-bottom: 1px solid #2e3b4f;
        padding: 0 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.04em;
        color: #94a3b8;
      }
      .dash-observe-block {
        height: 97px;
        border-bottom: 1px solid #2e3b4f;
        padding: 15px 16px;
      }
      .dash-observe-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
      }
      .dash-observe-title-group {
        display: flex;
        align-items: flex-start;
        gap: 9px;
      }
      .dash-observe-title {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.2;
      }
      .dash-observe-sub {
        font-size: 10.5px;
        color: #94a3b8;
        margin-top: 2px;
      }
      .dash-toggle {
        width: 44px;
        height: 23px;
        border-radius: 999px;
        background: #111827;
        border: 1.5px solid #fff;
        position: relative;
      }
      .dash-toggle-knob {
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: #fff;
        position: absolute;
        right: 2px;
        top: 1.5px;
      }
      .dash-observe-desc {
        margin-top: 8px;
        padding-left: 25px;
        font-size: 10.5px;
        line-height: 1.38;
        color: #8b98ad;
      }
      .dash-metric-block {
        height: 91px;
        border-bottom: 1px solid #2e3b4f;
        padding: 16px 16px 14px 16px;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
      }
      .dash-metric-num {
        font-size: 31px;
        font-weight: 600;
        line-height: 1;
      }
      .dash-metric-label {
        font-size: 11px;
        color: #7c8b9f;
        margin-top: 7px;
      }
      .dash-delta-up {
        font-size: 11.5px;
        font-weight: 600;
        color: #22c55e;
        text-align: right;
      }
      .dash-delta-period {
        font-size: 10.5px;
        color: #7c8b9f;
        margin-top: 2px;
      }
      .dash-enforcement-block {
        flex: 1;
        padding: 13px 16px;
      }
      .dash-enforcement-hdr {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        letter-spacing: 0.04em;
        color: #8b98ad;
      }
      .dash-ftr-dark {
        height: 29px;
        background: #0f1629;
        border-top: 1px solid #283447;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-size: 10px;
        color: #8b98ad;
      }
      .tool-calls-list {
        flex: 1;
        padding: 11px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .tool-row {
        display: flex;
        align-items: center;
        font-size: 11px;
      }
      .tool-dot {
        width: 11px;
        height: 11px;
        border-radius: 2.5px;
        margin-right: 8px;
      }
      .tool-name {
        width: 68px;
        font-size: 10.5px;
        color: #f1f5f9;
      }
      .tool-bar-track {
        flex: 1;
        height: 3.5px;
        background: #283548;
        border-radius: 2px;
        margin: 0 8px;
        overflow: hidden;
      }
      .tool-bar-fill {
        height: 100%;
        border-radius: 2px;
      }
      .tool-val {
        width: 22px;
        text-align: right;
        font-size: 10px;
        color: #8b98ad;
      }
      .dash-ftr-slate {
        height: 30px;
        border-top: 1px solid #2e3b4f;
        padding: 0 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10px;
        color: #7c8b9f;
      }
      .owners-list {
        flex: 1;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .owner-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10.5px;
      }
      .owner-email {
        color: #f1f5f9;
      }
      .owner-count {
        color: #7c8b9f;
      }
    </style>
  </head>
  <body>
    <section class="section-light">
      <div class="hero-grid">
        <div class="hero-left">
          <h1 class="hero-title">
            Security at the<br />point of execution.<br /><span class="indigo"
              >Ory Agent Security</span
            >
          </h1>
          <p class="hero-desc">
            Ory is identity security for the Agentic Era. From building and
            deploying AI agents to observing and enforcing their actions, Ory
            delivers identity-powered security across the complete Agent
            Security Lifecycle so you can innovate with confidence and scale AI
            safely.
          </p>
          <div class="hero-actions">
            <a href="#" class="btn-pill-dark">Get started</a>
            <a href="#" class="btn-pill-outline">Talk to an expert</a>
          </div>
        </div>
        <div class="hero-right">
          <div class="hero-dashboard-canvas">
            <div class="dash-card dash-card-left">
              <div class="dash-hdr-dark"><span>AGENT CONTROL PLANE</span></div>
              <div class="dash-observe-block">
                <div class="dash-observe-top">
                  <div class="dash-observe-title-group">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      style="margin-top:2px;"
                    >
                      <path
                        d="M8 1.5L2.5 3.8V7.6C2.5 11.1 4.8 14.1 8 15C11.2 14.1 13.5 11.1 13.5 7.6V3.8L8 1.5Z"
                        stroke="#94A3B8"
                        stroke-width="1.2"
                      />
                      <circle cx="8" cy="8" r="1.3" fill="#94A3B8" />
                    </svg>
                    <div>
                      <div class="dash-observe-title">Observe mode</div>
                      <div class="dash-observe-sub">
                        Permissions aren't checked.
                      </div>
                    </div>
                  </div>
                  <div class="dash-toggle">
                    <div class="dash-toggle-knob"></div>
                  </div>
                </div>
                <div class="dash-observe-desc">
                  Every tool call is logged and allowed, whoever is enrolled.
                </div>
              </div>
              <div class="dash-metric-block">
                <div>
                  <div class="dash-metric-num">1,247</div>
                  <div class="dash-metric-label">AI agents tracked</div>
                </div>
                <div>
                  <div class="dash-delta-up">&#9650; 38</div>
                  <div class="dash-delta-period">this week</div>
                </div>
              </div>
              <div class="dash-enforcement-block">
                <div class="dash-enforcement-hdr">
                  <span>ENFORCEMENT</span><span>LAST 24h</span>
                </div>
              </div>
              <div class="dash-ftr-dark">
                1,247 tracked &nbsp;&bull;&nbsp; 100% audit coverage
              </div>
            </div>
            <div class="dash-card dash-card-top-right">
              <div class="dash-hdr-slate">
                <span>AI TOOL CALLS</span
                ><span style="color:#64748b">LAST 24h</span>
              </div>
              <div class="tool-calls-list">
                <div class="tool-row">
                  <span class="tool-dot" style="background:#e06c4f"></span
                  ><span class="tool-name">Claude Code</span>
                  <div class="tool-bar-track">
                    <div
                      class="tool-bar-fill"
                      style="width:100%; background:#e06c4f"
                    ></div>
                  </div>
                  <span class="tool-val">591</span>
                </div>
                <div class="tool-row">
                  <span class="tool-dot" style="background:#10b981"></span
                  ><span class="tool-name">Codex</span>
                  <div class="tool-bar-track">
                    <div
                      class="tool-bar-fill"
                      style="width:48%; background:#10b981"
                    ></div>
                  </div>
                  <span class="tool-val">283</span>
                </div>
                <div class="tool-row">
                  <span class="tool-dot" style="background:#6366f1"></span
                  ><span class="tool-name">Gemini CLI</span>
                  <div class="tool-bar-track">
                    <div
                      class="tool-bar-fill"
                      style="width:33%; background:#6366f1"
                    ></div>
                  </div>
                  <span class="tool-val">196</span>
                </div>
                <div class="tool-row">
                  <span class="tool-dot" style="background:#eab308"></span
                  ><span class="tool-name">OpenCode</span>
                  <div class="tool-bar-track">
                    <div
                      class="tool-bar-fill"
                      style="width:16%; background:#eab308"
                    ></div>
                  </div>
                  <span class="tool-val">94</span>
                </div>
                <div class="tool-row">
                  <span class="tool-dot" style="background:#22d3ee"></span
                  ><span class="tool-name">OpenClaw</span>
                  <div class="tool-bar-track">
                    <div
                      class="tool-bar-fill"
                      style="width:12%; background:#22d3ee"
                    ></div>
                  </div>
                  <span class="tool-val">72</span>
                </div>
                <div class="tool-row">
                  <span class="tool-dot" style="background:#64748b"></span
                  ><span class="tool-name">Cline</span>
                  <div class="tool-bar-track">
                    <div
                      class="tool-bar-fill"
                      style="width:11%; background:#64748b"
                    ></div>
                  </div>
                  <span class="tool-val">64</span>
                </div>
              </div>
              <div class="dash-ftr-slate">
                <span>across 1,247 active agents</span>
              </div>
            </div>
            <div class="dash-card dash-card-bot-right">
              <div class="dash-hdr-slate">
                <span>DELEGATED AGENTS BY OWNER</span>
              </div>
              <div class="owners-list">
                <div class="owner-row">
                  <span class="owner-email">s.rogers@email.net</span
                  ><span class="owner-count">16</span>
                </div>
                <div class="owner-row">
                  <span class="owner-email">c_barton@examp.com</span
                  ><span class="owner-count">9</span>
                </div>
                <div class="owner-row">
                  <span class="owner-email">odinson@ory.com</span
                  ><span class="owner-count">8</span>
                </div>
                <div class="owner-row">
                  <span class="owner-email">wanda_m@email.org</span
                  ><span class="owner-count">4</span>
                </div>
              </div>
              <div class="dash-ftr-slate">
                <span><strong style="color:#22c55e">1,201</strong> allowed</span
                ><span><strong style="color:#fff">0</strong> errors</span>
              </div>
            </div>
          </div>
          <div class="hero-bottom-dots"></div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.4 Brand Logo Marquee Strip (`y = 756..816px`, Height: `60px`)

- **Surface & Borders**: Full-viewport width (`100%`) `#ffffff` strip with `1px solid #0f1729` bottom border (`y = 815px`). Intentionally omits the `x = 305px` and `x = 1533px` container vertical borders so the 10 monochrome customer logos (`NT`, `Sencrop`, `Hemnet`, `commercetools`, `T.RowePrice`, `Fandom`, `maxroll`, `Zaptec`, `HONEYBOOK`, `SOCIETE GENERALE`) span edge-to-edge.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.4 Brand Logo Marquee Strip</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
      }
      .logo-strip {
        height: 60px;
        width: 100%;
        background: #ffffff;
        border-top: 1px solid #0f1729;
        border-bottom: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 2px;
        overflow: hidden;
      }
      .logo-item {
        display: flex;
        align-items: center;
        gap: 7px;
        color: #000000;
        font-weight: 700;
        font-size: 16px;
        white-space: nowrap;
        flex-shrink: 0;
      }
    </style>
  </head>
  <body>
    <div class="logo-strip">
      <div
        class="logo-item"
        style="font-size:21px; font-weight:800; margin-left:-4px;"
      >
        NT
      </div>
      <div class="logo-item" style="font-size:18px; font-weight:700;">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 15C8 15 13 11 15 4C11 6 6 10 4 15Z" fill="#000" />
          <path d="M8 17C12 17 16 14 18 8C14 10 10 13 8 17Z" fill="#000" /></svg
        >Sencrop
      </div>
      <div class="logo-item" style="font-size:17px; font-weight:600;">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9.5" stroke="#000" stroke-width="2.2" />
          <path
            d="M7 11.5L11 8L15 11.5V15.5H12.5V12.5H9.5V15.5H7V11.5Z"
            fill="#000"
          /></svg
        >Hemnet
      </div>
      <div class="logo-item" style="font-size:12px; font-weight:600;">
        <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
          <path d="M12 1L23 7.5V20.5L12 26L1 20.5V7.5L12 1Z" fill="#000" />
          <path d="M12 6L18 9.5L12 13L6 9.5L12 6Z" fill="#fff" /></svg
        >commercetools
      </div>
      <div
        class="logo-item"
        style="font-size:12px; font-family:Georgia, serif; font-weight:400;"
      >
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <rect width="26" height="26" fill="#000" />
          <path
            d="M6 19C7 14 10 11 13 11C16 11 19 14 20 19M9 11C7 9 5 10 5 12C5 14 7 14 8 13M17 11C19 9 21 10 21 12C21 14 19 14 18 13"
            stroke="#fff"
            stroke-width="1.8"
            stroke-linecap="round"
          /></svg
        >T.RowePrice
      </div>
      <div class="logo-item" style="font-size:21px; font-weight:800;">
        Fandom
      </div>
      <div class="logo-item" style="font-size:18px; font-weight:700;">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1.5L18 6V15L10 19.5L2 15V6L10 1.5Z"
            stroke="#000"
            stroke-width="2"
          />
          <path d="M6 9L10 12L14 9V15" stroke="#000" stroke-width="2" /></svg
        >maxroll
      </div>
      <div class="logo-item" style="font-size:15px; font-weight:500;">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9.5" stroke="#000" stroke-width="1.4" />
          <path
            d="M8.5 7.5H13.5L8.5 14.5H13.5"
            stroke="#000"
            stroke-width="1.4"
          /></svg
        >Zaptec
      </div>
      <div class="logo-item" style="font-size:18px; font-weight:800;">
        HONEYBOOK
      </div>
      <div
        class="logo-item"
        style="font-size:11px; font-weight:700; line-height:1.05; margin-right:16px;"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect width="20" height="20" fill="#000" />
          <rect x="4" y="9.2" width="12" height="1.6" fill="#fff" />
        </svg>
        <div>SOCIETE<br />GENERALE</div>
      </div>
    </div>
  </body>
</html>
```

---

### 3.5 Value Proposition Statement Section (`y = 816..1176px`, Height: `360px`)

- **Surface & Borders**: `#ffffff` background; `1229px` container with `1px solid #0f1729` left and right borders; `padding: 102px 26px 0 26px`.
- **Assembled Components**: Single **Layer 1.3.2 `.control-heading`** (`35.5px`, `max-width: 810px`) with `Control`, `API-first`, and `scale` highlighted in `#5048e5`.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.5 Value Proposition Statement Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
      }
      .control-section {
        width: 1229px;
        margin: 0 auto;
        height: 360px;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        padding: 102px 26px 0 26px;
      }
      .control-heading {
        font-size: 35.5px;
        line-height: 1.14;
        letter-spacing: -0.025em;
        font-weight: 400;
        color: #0f172a;
        max-width: 810px;
      }
      .control-heading .indigo {
        color: #5048e5;
      }
    </style>
  </head>
  <body>
    <section style="border-bottom: 1px solid #0f1729;">
      <div class="control-section">
        <h2 class="control-heading">
          <span class="indigo">Control</span>. Every agent, human, and
          partner<br />
          needs an identity and permissions. Ory's<br />
          modern <span class="indigo">API-first</span> approach handles web
          and<br />
          agent <span class="indigo">scale</span> and complexity with ease.
        </h2>
      </div>
    </section>
  </body>
</html>
```

---

### 3.6 IAM Solutions Section (`y = 1176..1680px`, Height: `504px`)

- **Surface & Borders**: Full-width `#0f172a` dark background with `1px solid #ffffff` full-bleed bottom border (`y = 1679px`); `1229px` container with `1px solid #ffffff` side rails.
- **Internal Structure (3 Horizontal Tiers)**:
  1. `.iam-header-row` (`height: 166px`, `border-bottom: 1px solid #ffffff`, `grid-template-columns: 627px 1fr`, `padding: 49px 26px 0 26px`): Left **Layer 1.3.2 `.iam-title`** (`35px`), Right **Layer 1.3 `.iam-lead`** (`15px`, `max-width: 540px`).
  2. `.iam-cards-grid` (`height: 299px`, `border-bottom: 1px solid #ffffff`, `grid-template-columns: 409px 409px 409px`): Three **Layer 2.2.1 `.iam-card`** cells separated by `1px solid #ffffff` vertical borders.
  3. `.iam-links-grid` (`height: 38px`, `grid-template-columns: 409px 409px 409px`): Three **Layer 1.6.1 `.iam-link-cell`** links (`Explore CIAM`, `Explore B2B IAM`, `Explore Agent IAM`).

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.6 IAM Solutions Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #0f172a;
        color: #ffffff;
      }
      .section-dark {
        width: 100%;
        background: #0f172a;
        border-bottom: 1px solid #ffffff;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #ffffff;
        border-right: 1px solid #ffffff;
      }
      .iam-header-row {
        height: 166px;
        border-bottom: 1px solid #ffffff;
        display: grid;
        grid-template-columns: 627px 1fr;
        padding: 49px 26px 0 26px;
      }
      .iam-title {
        font-size: 35px;
        line-height: 1.12;
        letter-spacing: -0.022em;
        font-weight: 400;
      }
      .iam-lead {
        font-size: 15px;
        line-height: 1.46;
        max-width: 540px;
        padding-top: 2px;
      }
      .iam-cards-grid {
        display: grid;
        grid-template-columns: 409px 409px 409px;
        height: 299px;
        border-bottom: 1px solid #ffffff;
      }
      .iam-card {
        padding: 58px 26px 0 26px;
      }
      .iam-card:not(:last-child) {
        border-right: 1px solid #ffffff;
      }
      .iam-card-icon {
        width: 18px;
        height: 18px;
        margin-bottom: 18px;
      }
      .iam-card-title {
        font-size: 15.5px;
        font-weight: 500;
        letter-spacing: -0.01em;
      }
      .iam-card-desc {
        margin-top: 11px;
        font-size: 11.5px;
        line-height: 1.62;
        color: #cbd5e1;
        max-width: 290px;
      }
      .iam-links-grid {
        display: grid;
        grid-template-columns: 409px 409px 409px;
        height: 38px;
      }
      .iam-link-cell {
        padding: 0 13px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11.5px;
        color: #f1f5f9;
        text-decoration: none;
      }
      .iam-link-cell:not(:last-child) {
        border-right: 1px solid #ffffff;
      }
    </style>
  </head>
  <body>
    <section class="section-dark">
      <div class="container">
        <div class="iam-header-row">
          <h2 class="iam-title">
            IAM solutions for applications,<br />enterprises, and AI agents
          </h2>
          <p class="iam-lead">
            Ory provides secure, friction-free identity and access management
            for customers, partners, machines, and agents - with seamless
            access, granular permissions, and real-time protection.
          </p>
        </div>
        <div class="iam-cards-grid">
          <div class="iam-card">
            <div class="iam-card-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="6"
                  cy="5"
                  r="2.2"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                />
                <path
                  d="M2 13C2 10.8 3.8 9.2 6 9.2C8.2 9.2 10 10.8 10 13"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                />
                <circle
                  cx="12"
                  cy="6"
                  r="1.5"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                />
                <path d="M10.5 11.5H14" stroke="#38BDF8" stroke-width="1.2" />
              </svg>
            </div>
            <h3 class="iam-card-title">Customer Identity (CIAM)</h3>
            <p class="iam-card-desc">
              Secure, friction-free login, and signup for the people who use
              your customer-facing apps. Built for scale, privacy, and seamless
              customer experience.
            </p>
          </div>
          <div class="iam-card">
            <div class="iam-card-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M5.5 10.5L3.5 8.5L5.5 6.5M10.5 6.5L12.5 8.5L10.5 10.5"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                  stroke-linecap="round"
                />
                <circle
                  cx="8"
                  cy="8.5"
                  r="2.5"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                />
              </svg>
            </div>
            <h3 class="iam-card-title">B2B Identity (B2B IAM)</h3>
            <p class="iam-card-desc">
              Enterprise-grade single sign-on, SAML, SCIM, and granular
              permissions for B2B &mdash; so your business customers can onboard
              their teams in minutes, not weeks.
            </p>
          </div>
          <div class="iam-card">
            <div class="iam-card-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect
                  x="3.5"
                  y="5"
                  width="9"
                  height="7.5"
                  rx="1.5"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                />
                <path
                  d="M8 2.5V5M6 8.5H6.01M10 8.5H10.01M6 10.5H10"
                  stroke="#38BDF8"
                  stroke-width="1.2"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <h3 class="iam-card-title">AI Agent Identity (Agent IAM)</h3>
            <p class="iam-card-desc">
              Machine-scale identity and access management for AI agents,
              autonomous workflows, and machine-to-machine systems &mdash; with
              the auth, audit, and authorization controls every agentic system
              needs.
            </p>
          </div>
        </div>
        <div class="iam-links-grid">
          <a href="#" class="iam-link-cell"
            ><span>Explore CIAM</span><span>&rarr;</span></a
          >
          <a href="#" class="iam-link-cell"
            ><span>Explore B2B IAM</span><span>&rarr;</span></a
          >
          <a href="#" class="iam-link-cell"
            ><span>Explore Agent IAM</span><span>&rarr;</span></a
          >
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.7 Flexible IAM Deployment Section (`y = 1680..2557px`, Height: `877px`)

- **Surface & Borders**: Full-width `#0f172a` dark background; `1229px` container with `1px solid #ffffff` side rails.
- **Internal Structure**:
  1. `.deploy-header` (`height: 255px`, `padding: 98px 26px 0 26px`): **Layer 1.3.2 `.deploy-title`** (`35px`) + `.deploy-sub` (`15px`, `margin-top: 22px`, `max-width: 605px`).
  2. `.deploy-cards-grid` (`height: 622px`, `grid-template-columns: 409px 409px 409px`): Three **Layer 2.2.2 `.deploy-card`** composites (`Open Source IAM`, `Self-Hosted IAM (Ory Enterprise License)`, and `Fully-Managed Cloud IAM (Ory Network)`), with a `1px solid #ffffff` divider at `x = 714px` and a `1px solid #020617` divider at `x = 1124px`.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.7 Flexible IAM Deployment Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #0f172a;
        color: #ffffff;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #ffffff;
        border-right: 1px solid #ffffff;
      }
      .deploy-header {
        height: 255px;
        padding: 98px 26px 0 26px;
      }
      .deploy-title {
        font-size: 35px;
        line-height: 1.12;
        letter-spacing: -0.022em;
        font-weight: 400;
      }
      .deploy-sub {
        margin-top: 22px;
        font-size: 15px;
        line-height: 1.46;
        max-width: 605px;
      }
      .deploy-cards-grid {
        display: grid;
        grid-template-columns: 409px 409px 409px;
        height: 622px;
      }
      .deploy-card {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .deploy-card:nth-child(1) {
        border-right: 1px solid #ffffff;
      }
      .deploy-card:nth-child(2) {
        border-right: 1px solid #020617;
      }
      .deploy-illustration {
        height: 400px;
        background: linear-gradient(
          180deg,
          #d4d7dc 0%,
          #e0e3e7 55%,
          #eaeaec 100%
        );
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .deploy-body {
        flex: 1;
        background: #0f172a;
        padding: 25px 26px 24px 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .deploy-card-hdr {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 15px;
        font-weight: 500;
        letter-spacing: -0.01em;
      }
      .deploy-card-text {
        font-size: 11.5px;
        line-height: 1.56;
        color: #94a3b8;
        max-width: 345px;
      }
      .deploy-card-text strong {
        color: #ffffff;
        font-weight: 500;
      }
    </style>
  </head>
  <body>
    <section>
      <div class="container">
        <div class="deploy-header">
          <h2 class="deploy-title">Flexible IAM Deployment</h2>
          <p class="deploy-sub">
            Full control over your infrastructure, data, and compliance. From
            self-hosted to SaaS &mdash; from bolt-on components to a fully
            managed cloud-based IAM service.
          </p>
        </div>
        <div class="deploy-cards-grid">
          <div class="deploy-card">
            <div class="deploy-illustration">
              <svg width="409" height="400" viewBox="0 0 409 400" fill="none">
                <polygon
                  points="205,228 334,303 205,378 76,303"
                  fill="#C4CAD4"
                  opacity="0.65"
                />
                <g transform="translate(0, 125)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#3B82F6"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#38BDF8"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#1D4ED8"
                  />
                </g>
                <g transform="translate(0, 101)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#EC4899"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#F472B6"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#9D174D"
                  />
                </g>
                <g transform="translate(0, 77)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#DC2626"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#F87171"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#7F1D1D"
                  />
                </g>
                <g transform="translate(0, 53)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#EA580C"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#FB923C"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#9A3412"
                  />
                </g>
                <g transform="translate(0, 29)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#D97706"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#FACC15"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#A16207"
                  />
                </g>
                <g transform="translate(0, 5)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#00B84C"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#22E568"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#008A37"
                  />
                </g>
              </svg>
            </div>
            <div class="deploy-body">
              <div class="deploy-card-hdr">
                <span>Open Source IAM</span><span>&rarr;</span>
              </div>
              <p class="deploy-card-text">
                <strong>Open Source Deployment</strong> &mdash; Run and try
                Ory&rsquo;s open-source identity and access management
                components on your own infrastructure. Full transparency, no
                vendor lock-in &mdash; ideal to test your specific use-cases or
                proof-of-concept your next big idea.
              </p>
            </div>
          </div>
          <div class="deploy-card">
            <div class="deploy-illustration">
              <svg width="409" height="400" viewBox="0 0 409 400" fill="none">
                <polygon
                  points="205,228 334,303 205,378 76,303"
                  fill="#C4CAD4"
                  opacity="0.65"
                />
                <g transform="translate(0, 125)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#3B82F6"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#38BDF8"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#1D4ED8"
                  />
                </g>
                <g transform="translate(0, 101)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#EC4899"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#F472B6"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#9D174D"
                  />
                </g>
                <g transform="translate(0, 77)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#DC2626"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#F87171"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#7F1D1D"
                  />
                </g>
                <g transform="translate(0, 53)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#EA580C"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#FB923C"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#9A3412"
                  />
                </g>
                <g transform="translate(0, 29)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#D97706"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#FACC15"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#A16207"
                  />
                </g>
                <g transform="translate(0, 5)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#00B84C"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#22E568"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#008A37"
                  />
                </g>
                <g transform="translate(0, -20)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#8CCDCB"
                    fill-opacity="0.78"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#B2EBF2"
                    fill-opacity="0.82"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#4DD0E1"
                    fill-opacity="0.75"
                  />
                </g>
              </svg>
            </div>
            <div class="deploy-body">
              <div class="deploy-card-hdr">
                <span>Self-Hosted IAM (Ory Enterprise License)</span
                ><span>&rarr;</span>
              </div>
              <p class="deploy-card-text">
                <strong>OEL Deployment</strong> &mdash; Leverage Ory&rsquo;s
                optimized codebase with premium support for mission-critical
                environments. Run on-prem, in your private cloud, or in
                air-gapped infrastructure &mdash; with the assurance of
                enterprise SLAs, security patches, and direct engineering
                support.
              </p>
            </div>
          </div>
          <div class="deploy-card">
            <div class="deploy-illustration">
              <svg width="409" height="400" viewBox="0 0 409 400" fill="none">
                <polygon
                  points="205,228 334,303 205,378 76,303"
                  fill="#C4CAD4"
                  opacity="0.65"
                />
                <g transform="translate(0, 125)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#3B82F6"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#38BDF8"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#1D4ED8"
                  />
                </g>
                <g transform="translate(0, 101)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#EC4899"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#F472B6"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#9D174D"
                  />
                </g>
                <g transform="translate(0, 77)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#DC2626"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#F87171"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#7F1D1D"
                  />
                </g>
                <g transform="translate(0, 53)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#EA580C"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#FB923C"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#9A3412"
                  />
                </g>
                <g transform="translate(0, 29)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#D97706"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#FACC15"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#A16207"
                  />
                </g>
                <g transform="translate(0, 5)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#00B84C"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#22E568"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#008A37"
                  />
                </g>
                <polygon
                  points="97,125 205,187 205,314 97,252"
                  fill="#C7D2FE"
                  fill-opacity="0.46"
                />
                <polygon
                  points="313,125 205,187 205,314 313,252"
                  fill="#818CF8"
                  fill-opacity="0.38"
                />
                <g transform="translate(0, -20)">
                  <polygon
                    points="205,74 301,129 205,184 109,129"
                    fill="#8CCDCB"
                    fill-opacity="0.82"
                  />
                  <polygon
                    points="109,129 205,184 205,198 109,143"
                    fill="#B2EBF2"
                    fill-opacity="0.85"
                  />
                  <polygon
                    points="301,129 205,184 205,198 301,143"
                    fill="#4DD0E1"
                    fill-opacity="0.78"
                  />
                </g>
              </svg>
            </div>
            <div class="deploy-body">
              <div class="deploy-card-hdr">
                <span>Fully-Managed Cloud IAM (Ory Network)</span
                ><span>&rarr;</span>
              </div>
              <p class="deploy-card-text">
                <strong>Ory Network Deployment</strong> &mdash; Fully-managed
                cloud IAM solution. Global identity infrastructure delivered as
                SaaS, with built-in compliance, automatic scaling, and zero
                operational overhead. The fastest path to production without
                managing infrastructure yourself.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.8 Client Case Studies Section (`y = 2557..3021px`, Height: `464px`)

- **Surface & Borders**: Full-width `#ffffff` background with `1px solid #0f1729` full-bleed bottom border (`y = 3020px`); `1229px` container with `1px solid #0f1729` side rails.
- **Internal Structure**:
  1. `.cases-header-row` (`height: 155px`, `border-bottom: 1px solid #0f1729`, `padding: 32px 26px 0 26px`): Left **Layer 1.3.2 `.cases-title`** (`35px`) + Right **Layer 1.1.1 `.btn-pill-dark`** (`Case Studies` at `left: 870px, top: 48px`).
  2. `.cases-grid` (`height: 259px`, `grid-template-columns: 613.5px 613.5px`, `border-bottom: 1px solid #0f1729`): Two **Layer 2.3.1 `.case-col`** cards (`deriv` and `RetailMeNot`) separated by `1px solid #0f1729` at `x = 919px`.
  3. `.cases-links-grid` (`height: 49px`, `grid-template-columns: 613.5px 613.5px`): Two **Layer 1.6.1 `.case-link-cell`** links (`Deriv case study` and `RetailMeNot case study`).

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.8 Client Case Studies Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;800&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .section-light {
        width: 100%;
        border-bottom: 1px solid #0f1729;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
      }
      .cases-header-row {
        height: 155px;
        border-bottom: 1px solid #0f1729;
        padding: 32px 26px 0 26px;
        position: relative;
      }
      .cases-title {
        font-size: 35px;
        line-height: 1.13;
        letter-spacing: -0.022em;
        font-weight: 400;
        max-width: 700px;
      }
      .cases-btn-pos {
        position: absolute;
        left: 870px;
        top: 48px;
      }
      .btn-pill-dark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background: #1d283a;
        color: #fff;
        font-size: 12px;
        font-weight: 500;
        text-decoration: none;
      }
      .cases-grid {
        display: grid;
        grid-template-columns: 613.5px 613.5px;
        height: 259px;
        border-bottom: 1px solid #0f1729;
      }
      .case-col {
        padding: 27px 26px 0 26px;
      }
      .case-col:first-child {
        border-right: 1px solid #0f1729;
      }
      .case-logo-deriv {
        font-size: 29px;
        font-weight: 800;
        font-style: italic;
        letter-spacing: -0.04em;
        color: #000;
        line-height: 1;
      }
      .case-logo-rmn {
        font-size: 26px;
        font-weight: 800;
        font-style: italic;
        letter-spacing: -0.03em;
        color: #000;
        line-height: 1.1;
        font-family: Georgia, serif;
      }
      .case-subtitle {
        margin-top: 6px;
        font-size: 15px;
      }
      .case-stats-row {
        margin-top: 30px;
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 20px;
      }
      .case-stat-num {
        font-size: 47px;
        line-height: 1;
        letter-spacing: -0.03em;
        color: #5048e5;
      }
      .case-stat-desc {
        margin-top: 14px;
        font-size: 13px;
        line-height: 1.45;
      }
      .cases-links-grid {
        display: grid;
        grid-template-columns: 613.5px 613.5px;
        height: 49px;
      }
      .case-link-cell {
        padding: 0 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
      .case-link-cell:first-child {
        border-right: 1px solid #0f1729;
      }
    </style>
  </head>
  <body>
    <section class="section-light">
      <div class="container">
        <div class="cases-header-row">
          <h2 class="cases-title">
            Learn how our trusted clients and partners<br />are using Ory.
          </h2>
          <div class="cases-btn-pos">
            <a href="#" class="btn-pill-dark">Case Studies</a>
          </div>
        </div>
        <div class="cases-grid">
          <div class="case-col">
            <div class="case-logo-deriv">deriv</div>
            <div class="case-subtitle">Migrated 3M users to Ory</div>
            <div class="case-stats-row">
              <div>
                <div class="case-stat-num">80%</div>
                <div class="case-stat-desc">
                  Cut engineering overhead by<br />deploying Ory
                </div>
              </div>
              <div>
                <div class="case-stat-num">8-10%</div>
                <div class="case-stat-desc">
                  Increase in visitor sign-ups after<br />deploying Ory
                </div>
              </div>
            </div>
          </div>
          <div class="case-col">
            <div class="case-logo-rmn">RetailMeNot</div>
            <div class="case-subtitle">Modernizing CIAM with Ory</div>
            <div class="case-stats-row">
              <div>
                <div class="case-stat-num">$200,000</div>
                <div class="case-stat-desc">
                  Annual savings from modernizing<br />CIAM with Ory
                </div>
              </div>
              <div>
                <div class="case-stat-num">20%</div>
                <div class="case-stat-desc">
                  Increase in registrations from<br />deploying Ory
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="cases-links-grid">
          <a href="#" class="case-link-cell"
            ><span>Deriv case study</span><span>&rarr;</span></a
          >
          <a href="#" class="case-link-cell"
            ><span>RetailMeNot case study</span><span>&rarr;</span></a
          >
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.9 OpenAI Executive Quote Section (`y = 3021..3534px`, Height: `513px`)

- **Surface & Borders**: Full-width `#ffffff` background; `1229px` container with `1px solid #0f1729` side rails.
- **Internal Structure**:
  1. `.quote-grid` (`height: 462px`, `grid-template-columns: 768px 459px`, `border-bottom: 1px solid #0f1729`, vertical divider at `x = 1073px`):
     - Left (`.quote-left`, `padding: 86px 40px 0 26px`): **Layer 1.3.3 `.quote-mark` + `.quote-text`**.
     - Right (`.quote-right`): **Layer 2.3.2 Concentric Arc Author Attribution Panel** (`Benjamin Billings`, `Engineering Manager, Identity Platforms` at `left: 93px, top: 228px`).
  2. `.quote-footer-row` (**Layer 1.6.1**, `height: 50px`, `padding: 0 26px`): `Read the OpenAI case study` + `→`.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.9 OpenAI Executive Quote Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        border-bottom: 1px solid #0f1729;
      }
      .quote-grid {
        display: grid;
        grid-template-columns: 768px 459px;
        height: 462px;
        border-bottom: 1px solid #0f1729;
      }
      .quote-left {
        border-right: 1px solid #0f1729;
        padding: 86px 40px 0 26px;
      }
      .quote-mark {
        margin-bottom: 24px;
      }
      .quote-text {
        font-size: 35px;
        line-height: 1.13;
        letter-spacing: -0.024em;
        font-weight: 400;
        max-width: 560px;
      }
      .quote-right {
        position: relative;
        overflow: hidden;
        background: #ffffff;
      }
      .quote-arcs-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .quote-author-badge {
        position: absolute;
        left: 93px;
        top: 228px;
        display: flex;
        align-items: center;
        gap: 14px;
        background: #ffffff;
        padding: 6px 10px;
        z-index: 2;
      }
      .quote-avatar {
        width: 38px;
        height: 38px;
        border: 1px solid #0f1729;
        border-radius: 3px;
        background: radial-gradient(
          circle at 50% 40%,
          #9ca3af 0%,
          #4b5563 70%,
          #374151 100%
        );
        flex-shrink: 0;
      }
      .quote-author-name {
        font-size: 11px;
        font-weight: 600;
        line-height: 1.35;
      }
      .quote-author-role {
        font-size: 11px;
        color: #475569;
        line-height: 1.35;
      }
      .quote-footer-row {
        height: 50px;
        padding: 0 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <section>
      <div class="container">
        <div class="quote-grid">
          <div class="quote-left">
            <div class="quote-mark">
              <svg width="37" height="30" viewBox="0 0 37 30" fill="none">
                <path
                  d="M0 16.5C0 8.5 3.8 2.8 11.2 0L14.5 5.2C9.8 7.4 7.6 10.8 7.4 15.2H14.2V30H0V16.5ZM22.2 16.5C22.2 8.5 26 2.8 33.4 0L36.7 5.2C32 7.4 29.8 10.8 29.6 15.2H36.4V30H22.2V16.5Z"
                  fill="#5048E5"
                />
              </svg>
            </div>
            <blockquote class="quote-text">
              OpenAI wanted a partner that could help enable our vision for
              owning our identity processes, data, and success. We have a lot of
              partners, and Ory is one of our best.
            </blockquote>
          </div>
          <div class="quote-right">
            <svg class="quote-arcs-svg" viewBox="0 0 459 462" fill="none">
              <circle
                cx="485"
                cy="300"
                r="85"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="125"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="165"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="205"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="245"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="285"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="325"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="365"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="405"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="445"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="485"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="525"
                stroke="#635BFF"
                stroke-width="0.9"
              />
            </svg>
            <div class="quote-author-badge">
              <div class="quote-avatar"></div>
              <div>
                <div class="quote-author-name">Benjamin Billings</div>
                <div class="quote-author-role">
                  Engineering Manager, Identity Platforms
                </div>
              </div>
            </div>
          </div>
        </div>
        <a href="#" class="quote-footer-row"
          ><span>Read the OpenAI case study</span><span>&rarr;</span></a
        >
      </div>
    </section>
  </body>
</html>
```

---

### 3.10 Ory in Numbers Section (`y = 3534..4147px`, Height: `613px`)

- **Surface & Borders**: Full-width `#0f172a` dark background; `1229px` container with `1px solid #ffffff` side rails.
- **Internal Structure**:
  1. `.numbers-upper` (`height: 460px`, `padding: 51px 26px 0 26px`, radial navy glow `radial-gradient(ellipse 650px 380px at 62% 48%, #131e3d 0%, #0f172a 75%)`):
     - **Layer 1.2.1 `.numbers-badge`** (`Ory in numbers`) + **Layer 1.3.2 `.numbers-title`** (`35px`, `margin-top: 26px`, `our stats speak for themselves` in `#59c8da`).
  2. `.numbers-stats-grid` (`height: 153px`, `grid-template-columns: repeat(4, 306.75px)`): Four `.numbers-stat-cell` columns separated by `1px solid #ffffff` vertical borders at `x = 612px, 919px, 1226px`, each containing **Layer 1.3.3 `.numbers-stat-val` + `.numbers-stat-lbl`**.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.10 Ory in Numbers Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #0f172a;
        color: #ffffff;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #ffffff;
        border-right: 1px solid #ffffff;
      }
      .numbers-upper {
        height: 460px;
        padding: 51px 26px 0 26px;
        background: radial-gradient(
          ellipse 650px 380px at 62% 48%,
          #131e3d 0%,
          #0f172a 75%
        );
      }
      .numbers-badge {
        display: inline-block;
        background: #020617;
        color: #fff;
        font-size: 10px;
        font-weight: 500;
        padding: 3px 7px;
        border-radius: 2px;
      }
      .numbers-title {
        margin-top: 26px;
        font-size: 35px;
        line-height: 1.13;
        letter-spacing: -0.022em;
        font-weight: 400;
        max-width: 650px;
      }
      .numbers-title .cyan {
        color: #59c8da;
      }
      .numbers-stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 306.75px);
        height: 153px;
      }
      .numbers-stat-cell {
        padding: 45px 26px 0 26px;
      }
      .numbers-stat-cell:not(:last-child) {
        border-right: 1px solid #ffffff;
      }
      .numbers-stat-val {
        font-size: 46px;
        line-height: 1;
        letter-spacing: -0.025em;
        font-weight: 400;
      }
      .numbers-stat-lbl {
        margin-top: 11px;
        font-size: 13.5px;
      }
    </style>
  </head>
  <body>
    <section>
      <div class="container">
        <div class="numbers-upper">
          <span class="numbers-badge">Ory in numbers</span>
          <h2 class="numbers-title">
            We operate around the clock to make<br />sure your IAM runs the way
            you need<br />it to&mdash;<span class="cyan"
              >our stats speak for themselves</span
            >
          </h2>
        </div>
        <div class="numbers-stats-grid">
          <div class="numbers-stat-cell">
            <div class="numbers-stat-val">0.0</div>
            <div class="numbers-stat-lbl">Identities managed</div>
          </div>
          <div class="numbers-stat-cell">
            <div class="numbers-stat-val">0.0</div>
            <div class="numbers-stat-lbl">Total Docker image pulls</div>
          </div>
          <div class="numbers-stat-cell">
            <div class="numbers-stat-val">0.0</div>
            <div class="numbers-stat-lbl">GitHub stars overall</div>
          </div>
          <div class="numbers-stat-cell">
            <div class="numbers-stat-val">Global</div>
            <div class="numbers-stat-lbl">Operating in 3 continents</div>
          </div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.11 Why Customers Choose Ory Section (`y = 4147..5971px`, Height: `1824px`)

- **Surface & Borders**: Full-width `#ffffff` background with `1px solid #0f1729` full-bleed bottom border (`y = 5970px`); `1229px` container split 50/50 (`613.5px + 613.5px`) by a `1px solid #0f1729` vertical hairline at `x = 919px`.
- **Internal Structure**:
  - **Left Column (`.why-left`, `padding: 103px 26px 0 26px`)**:
    - **Layer 1.3.2 `.why-title`** (`35px`) + `.why-lead` (`15px`, `margin-top: 18px`, `max-width: 445px`).
    - Three vertically spaced `.why-feature` blocks (`margin-top: 324px`, `310px`, `312px`), each combining a **Layer 1.5.1 `16×16px` indigo icon** + `.why-feature-title` (`15.5px`, `font-weight: 500`) + `.why-feature-desc` (`11.5px`, `line-height: 1.62`, `#334155`, `max-width: 365px`).
  - **Right Column (`.why-right`, `613.5px × 1823px`)**:
    - Top `103px` **Layer 1.4.1 `.bg-dots`** + Middle `384px` **Layer 1.4.4 `.why-blurred-box`** (`border-top/bottom: 1px solid #0f1729`) + Bottom `1336px` **Layer 1.4.1 `.bg-dots`**.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.11 Why Customers Choose Ory Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .section-light {
        width: 100%;
        border-bottom: 1px solid #0f1729;
      }
      .why-grid {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        display: grid;
        grid-template-columns: 613.5px 613.5px;
        height: 1823px;
      }
      .why-left {
        border-right: 1px solid #0f1729;
        padding: 103px 26px 0 26px;
      }
      .why-title {
        font-size: 35px;
        line-height: 1.12;
        letter-spacing: -0.022em;
        font-weight: 400;
      }
      .why-lead {
        margin-top: 18px;
        font-size: 15px;
        line-height: 1.46;
        max-width: 445px;
      }
      .why-feature {
        max-width: 365px;
      }
      .why-feature-1 {
        margin-top: 324px;
      }
      .why-feature-2 {
        margin-top: 310px;
      }
      .why-feature-3 {
        margin-top: 312px;
      }
      .why-feature-icon {
        width: 18px;
        height: 18px;
        margin-bottom: 18px;
      }
      .why-feature-title {
        font-size: 15.5px;
        font-weight: 500;
        letter-spacing: -0.01em;
      }
      .why-feature-desc {
        margin-top: 12px;
        font-size: 11.5px;
        line-height: 1.62;
        color: #334155;
      }
      .why-right {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .bg-dots {
        background-color: #f8fafc;
        background-image: radial-gradient(#64748b 1px, transparent 1px);
        background-size: 13px 13px;
        background-position: 6px 6px;
      }
      .why-dots-top {
        height: 103px;
      }
      .why-blurred-box {
        height: 384px;
        border-top: 1px solid #0f1729;
        border-bottom: 1px solid #0f1729;
        position: relative;
        overflow: hidden;
        background: #cbd5e1;
      }
      .why-blurred-inner {
        position: absolute;
        inset: -25px;
        background: linear-gradient(
          90deg,
          #d8d9dc 0%,
          #464c5c 18%,
          #464c5c 42%,
          #d8d9dc 55%,
          #d8d9dc 100%
        );
        filter: blur(22px);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 75px;
      }
      .why-blurred-glow {
        position: absolute;
        left: 10px;
        bottom: -10px;
        width: 140px;
        height: 90px;
        border-radius: 50%;
        background: #c2f0f7;
      }
      .why-blurred-card {
        width: 310px;
        height: 315px;
        background: #fff;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 28px;
      }
      .why-blurred-logo {
        width: 90px;
        height: 75px;
        border-radius: 50%;
        background: linear-gradient(
          135deg,
          #d9cbb8 0%,
          #b59e84 60%,
          #7d8c75 100%
        );
      }
      .why-blurred-btn {
        width: 255px;
        height: 44px;
        background: #2f374c;
        border-radius: 8px;
      }
      .why-dots-bottom {
        flex: 1;
      }
    </style>
  </head>
  <body>
    <section class="section-light">
      <div class="why-grid">
        <div class="why-left">
          <h2 class="why-title">
            Why customers choose<br />Ory for identity and<br />access
            management
          </h2>
          <p class="why-lead">
            From self-hosted control to fully-managed cloud &mdash; the IAM
            platform for teams who need flexibility, scale, and architectural
            ownership without vendor lock-in.
          </p>
          <div class="why-feature why-feature-1">
            <div class="why-feature-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect
                  x="2"
                  y="2"
                  width="8.5"
                  height="8.5"
                  rx="1.5"
                  stroke="#5048E5"
                  stroke-width="1.2"
                />
                <rect
                  x="5.5"
                  y="5.5"
                  width="8.5"
                  height="8.5"
                  rx="1.5"
                  stroke="#5048E5"
                  stroke-width="1.2"
                />
              </svg>
            </div>
            <h3 class="why-feature-title">Flexible IAM</h3>
            <p class="why-feature-desc">
              Built cloud native for any cloud, Ory features a true modular "mix
              &amp; match" architecture and a headless design that grants you
              unlimited UI/UX ownership.
            </p>
          </div>
          <div class="why-feature why-feature-2">
            <div class="why-feature-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="7.5"
                  cy="7.5"
                  r="5.5"
                  stroke="#5048E5"
                  stroke-width="1.2"
                />
                <ellipse
                  cx="7.5"
                  cy="7.5"
                  rx="2.5"
                  ry="5.5"
                  stroke="#5048E5"
                  stroke-width="1.2"
                />
                <path d="M2.2 7.5H12.8" stroke="#5048E5" stroke-width="1.2" />
              </svg>
            </div>
            <h3 class="why-feature-title">Built for trillion-scale</h3>
            <p class="why-feature-desc">
              Achieve proven trillion-scale performance through stateless
              horizontal scaling with zero dependencies and global edge
              performance with smart caching.
            </p>
          </div>
          <div class="why-feature why-feature-3">
            <div class="why-feature-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M1.5 8C2.8 5 5.2 3.5 8 3.5C10.8 3.5 13.2 5 14.5 8C13.2 11 10.8 12.5 8 12.5C5.2 12.5 2.8 11 1.5 8Z"
                  stroke="#5048E5"
                  stroke-width="1.2"
                />
                <circle
                  cx="8"
                  cy="8"
                  r="2"
                  stroke="#5048E5"
                  stroke-width="1.2"
                />
              </svg>
            </div>
            <h3 class="why-feature-title">Production-ready observability</h3>
            <p class="why-feature-desc">
              The transparent architecture provides ground-up observability,
              enhanced by comprehensive metrics, trace-level log correlation,
              and built-in performance intelligence.
            </p>
          </div>
        </div>
        <div class="why-right">
          <div class="why-dots-top bg-dots"></div>
          <div class="why-blurred-box">
            <div class="why-blurred-inner">
              <div class="why-blurred-glow"></div>
              <div class="why-blurred-card">
                <div class="why-blurred-logo"></div>
                <div class="why-blurred-btn"></div>
              </div>
            </div>
          </div>
          <div class="why-dots-bottom bg-dots"></div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.12 Make Identity Your Own Section (`y = 5971..6811px`, Height: `840px`)

- **Surface & Borders**: Full-width `#ffffff` background with `1px solid #0f1729` full-bleed bottom border (`y = 6810px`); `1229px` container split 50/50 (`613.5px + 613.5px`) at `x = 919px`.
- **Internal Structure**:
  - **Left Column (`.make-left`, `padding: 102px 26px 0 26px`)**: **Layer 1.3.2 `.make-title`** (`35px`) + `.make-lead` (`15px`, `margin-top: 22px`, `max-width: 550px`) + **Layer 2.4.1 `.make-links-list`** (`margin-top: 334px`, 4 link rows).
  - **Right Column (`.make-right`, `613.5px × 839px`)**: Top `102px` **Layer 1.4.1 `.bg-dots`** + Middle `451px` **Layer 2.4.4 `.make-code-window`** + Bottom `286px` **Layer 1.4.1 `.bg-dots`**.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.12 Make Identity Your Own Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .section-light {
        width: 100%;
        border-bottom: 1px solid #0f1729;
      }
      .make-grid {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        display: grid;
        grid-template-columns: 613.5px 613.5px;
        height: 839px;
      }
      .make-left {
        border-right: 1px solid #0f1729;
        padding: 102px 26px 0 26px;
        display: flex;
        flex-direction: column;
      }
      .make-title {
        font-size: 35px;
        line-height: 1.12;
        letter-spacing: -0.022em;
        font-weight: 400;
      }
      .make-lead {
        margin-top: 22px;
        font-size: 15px;
        line-height: 1.46;
        max-width: 550px;
      }
      .make-links-list {
        margin-top: 334px;
        width: 562px;
      }
      .make-link-row {
        height: 48.75px;
        border-top: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
      .make-right {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .bg-dots {
        background-color: #f8fafc;
        background-image: radial-gradient(#64748b 1px, transparent 1px);
        background-size: 13px 13px;
        background-position: 6px 6px;
      }
      .make-dots-top {
        height: 102px;
      }
      .make-code-window {
        height: 451px;
        background: #111729;
        display: flex;
        flex-direction: column;
      }
      .make-code-hdr {
        height: 41px;
        background: #020617;
        padding: 0 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        color: #4fb3c4;
      }
      .make-code-body {
        flex: 1;
        padding: 18px 16px;
        font-family: "JetBrains Mono", monospace;
        font-size: 11.2px;
        line-height: 1.56;
        color: #e6edf3;
        white-space: pre;
      }
      .tok-comment {
        color: #6e7681;
      }
      .tok-kw {
        color: #ff7b72;
      }
      .tok-fn {
        color: #d2a8ff;
      }
      .tok-str {
        color: #a5d6ff;
      }
      .tok-prop {
        color: #79c0ff;
      }
      .make-dots-bottom {
        flex: 1;
      }
    </style>
  </head>
  <body>
    <section class="section-light">
      <div class="make-grid">
        <div class="make-left">
          <h2 class="make-title">Make identity your own</h2>
          <p class="make-lead">
            Ory is the most flexible IAM solution on the planet. Follow our
            tutorials and migration guides, ask our community or talk to an Ory
            expert.
          </p>
          <div class="make-links-list">
            <a href="#" class="make-link-row"
              ><span>Documentation</span><span>&#8599;</span></a
            >
            <a href="#" class="make-link-row"
              ><span>Integrations</span><span>&#8599;</span></a
            >
            <a href="#" class="make-link-row"
              ><span>Community</span><span>&#8599;</span></a
            >
            <a href="#" class="make-link-row"
              ><span>Ory Agent Plugins</span><span>&#8599;</span></a
            >
          </div>
        </div>
        <div class="make-right">
          <div class="make-dots-top bg-dots"></div>
          <div class="make-code-window">
            <div class="make-code-hdr">
              <span>NodeJS</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect
                  x="4.5"
                  y="4.5"
                  width="7.5"
                  height="7.5"
                  rx="1"
                  stroke="#94A3B8"
                  stroke-width="1.1"
                />
                <path
                  d="M2.5 9.5V3C2.5 2.45 2.95 2 3.5 2H10"
                  stroke="#94A3B8"
                  stroke-width="1.1"
                />
              </svg>
            </div>
            <div class="make-code-body">
              <span class="tok-comment">// 1. Import SDK</span>
              <span class="tok-kw">import</span> {
              <span class="tok-fn">FrontendApi</span>,
              <span class="tok-fn">Configuration</span> }
              <span class="tok-kw">from</span>
              <span class="tok-str">"@ory/client-fetch"</span>

              <span class="tok-comment">// 2. Configure Ory</span>
              <span class="tok-kw">const</span> basePath = process.env.ORY_URL;

              <span class="tok-kw">const</span> ory =
              <span class="tok-kw">new</span>
              <span class="tok-fn">FrontendApi</span>(
              <span class="tok-kw">new</span>
              <span class="tok-fn">Configuration</span>({ basePath,
              <span class="tok-prop">credentials:</span>
              <span class="tok-str">"include"</span>, }) );

              <span class="tok-comment">// 3. Sign in or grab session.</span>
              <span class="tok-kw">const</span> data =
              <span class="tok-kw">await</span> ory.<span class="tok-fn"
                >toSession</span
              >()
            </div>
          </div>
          <div class="make-dots-bottom bg-dots"></div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.13 Forbes CEO Quote Section (`y = 6811..7323px`, Height: `512px`)

- **Surface & Borders**: Identical `768px / 459px` asymmetric template to Section 3.9, with `.quote-left-forbes` (`padding: 66px 40px 0 26px`), author badge positioned at `left: 158px, top: 224px` (`Jeff Kukowski`, `Ory CEO`), and a full-bleed `1px solid #0f1729` bottom border (`y = 7322px`) below `Read the Forbes article`.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.13 Forbes CEO Quote Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .section-light {
        width: 100%;
        border-bottom: 1px solid #0f1729;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
      }
      .quote-grid {
        display: grid;
        grid-template-columns: 768px 459px;
        height: 462px;
        border-bottom: 1px solid #0f1729;
      }
      .quote-left-forbes {
        border-right: 1px solid #0f1729;
        padding: 66px 40px 0 26px;
      }
      .quote-mark {
        margin-bottom: 24px;
      }
      .quote-text {
        font-size: 35px;
        line-height: 1.13;
        letter-spacing: -0.024em;
        font-weight: 400;
        max-width: 560px;
      }
      .quote-right {
        position: relative;
        overflow: hidden;
        background: #ffffff;
      }
      .quote-arcs-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .quote-author-badge {
        position: absolute;
        left: 158px;
        top: 224px;
        display: flex;
        align-items: center;
        gap: 14px;
        background: #ffffff;
        padding: 6px 10px;
        z-index: 2;
      }
      .quote-avatar {
        width: 38px;
        height: 38px;
        border: 1px solid #0f1729;
        border-radius: 3px;
        background: radial-gradient(
          circle at 50% 40%,
          #9ca3af 0%,
          #4b5563 70%,
          #374151 100%
        );
        flex-shrink: 0;
      }
      .quote-author-name {
        font-size: 11px;
        font-weight: 600;
        line-height: 1.35;
      }
      .quote-author-role {
        font-size: 11px;
        color: #475569;
        line-height: 1.35;
      }
      .quote-footer-row {
        height: 50px;
        padding: 0 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        color: #0f172a;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <section class="section-light">
      <div class="container">
        <div class="quote-grid">
          <div class="quote-left-forbes">
            <div class="quote-mark">
              <svg width="37" height="30" viewBox="0 0 37 30" fill="none">
                <path
                  d="M0 16.5C0 8.5 3.8 2.8 11.2 0L14.5 5.2C9.8 7.4 7.6 10.8 7.4 15.2H14.2V30H0V16.5ZM22.2 16.5C22.2 8.5 26 2.8 33.4 0L36.7 5.2C32 7.4 29.8 10.8 29.6 15.2H36.4V30H22.2V16.5Z"
                  fill="#5048E5"
                />
              </svg>
            </div>
            <blockquote class="quote-text">
              AI workflows rely on authenticated access at every stage... Each
              request, regardless if it&rsquo;s from a human, app, or AI agent,
              must be verified and authorized with the right permissions.
            </blockquote>
          </div>
          <div class="quote-right">
            <svg class="quote-arcs-svg" viewBox="0 0 459 462" fill="none">
              <circle
                cx="485"
                cy="300"
                r="85"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="125"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="165"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="205"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="245"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="285"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="325"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="365"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="405"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="445"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="485"
                stroke="#635BFF"
                stroke-width="0.9"
              />
              <circle
                cx="485"
                cy="300"
                r="525"
                stroke="#635BFF"
                stroke-width="0.9"
              />
            </svg>
            <div class="quote-author-badge">
              <div class="quote-avatar"></div>
              <div>
                <div class="quote-author-name">Jeff Kukowski</div>
                <div class="quote-author-role">Ory CEO</div>
              </div>
            </div>
          </div>
        </div>
        <a href="#" class="quote-footer-row"
          ><span>Read the Forbes article</span><span>&rarr;</span></a
        >
      </div>
    </section>
  </body>
</html>
```

---

### 3.14 Recent Articles & Updates Section (`y = 7323..8051px`, Height: `728px`)

- **Surface & Borders**: `#ffffff` background; `1229px` container with `1px solid #0f1729` side rails; `padding: 102px 26px 0 26px`.
- **Internal Structure**:
  - **Layer 1.3.2 `.articles-heading`** (`35px`, `Recent articles & updates`).
  - `.articles-grid` (`margin-top: 40px`, `grid-template-columns: 768px 384px`, `gap: 25px`): Combines **Layer 2.4.2 `.article-featured`** (`768px` left column) and **Layer 2.4.2 `.articles-list`** (`384px` right column of 4 stacked items).

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.14 Recent Articles & Updates Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .articles-section {
        width: 1229px;
        margin: 0 auto;
        height: 728px;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        padding: 102px 26px 0 26px;
      }
      .articles-heading {
        font-size: 35px;
        line-height: 1.12;
        letter-spacing: -0.022em;
        font-weight: 400;
      }
      .articles-grid {
        margin-top: 40px;
        display: grid;
        grid-template-columns: 768px 384px;
        gap: 25px;
      }
      .article-featured {
        border-top: 1px solid #0f1729;
        padding-top: 22px;
        display: flex;
        align-items: flex-start;
        gap: 26px;
      }
      .article-thumb {
        width: 348px;
        height: 182px;
        border: 1px solid #0f1729;
        border-radius: 4px;
        overflow: hidden;
        position: relative;
        background: #eef2f6;
        flex-shrink: 0;
      }
      .article-thumb-blur {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: blur(16px);
      }
      .article-thumb-bar {
        width: 310px;
        height: 44px;
        background: linear-gradient(
          90deg,
          #6366f1 0%,
          #1e293b 30%,
          #0f172a 100%
        );
        border-radius: 8px;
      }
      .article-featured-content {
        flex: 1;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
      }
      .article-meta {
        font-size: 9px;
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .article-meta-tag {
        font-weight: 600;
      }
      .article-meta-date {
        color: #64748b;
      }
      .article-featured-title {
        margin-top: 14px;
        font-size: 15.5px;
        line-height: 1.32;
        font-weight: 400;
      }
      .article-featured-desc {
        margin-top: 10px;
        font-size: 11.5px;
        line-height: 1.56;
        color: #334155;
        max-width: 335px;
      }
      .article-arrow-btn {
        width: 38px;
        height: 38px;
        background: #0f172a;
        color: #fff;
        border-radius: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 31px;
        text-decoration: none;
        flex-shrink: 0;
      }
      .articles-list {
        display: flex;
        flex-direction: column;
      }
      .article-list-item {
        border-top: 1px solid #0f1729;
        padding: 21px 0 22px 0;
        text-decoration: none;
        color: inherit;
      }
      .article-list-item:first-child {
        padding-bottom: 20px;
      }
      .article-list-title {
        margin-top: 13px;
        font-size: 15.5px;
        line-height: 1.34;
        font-weight: 400;
        max-width: 350px;
      }
    </style>
  </head>
  <body>
    <section style="border-bottom: 1px solid #0f1729;">
      <div class="articles-section">
        <h2 class="articles-heading">Recent articles &amp; updates</h2>
        <div class="articles-grid">
          <div class="article-featured">
            <div class="article-thumb">
              <div class="article-thumb-blur">
                <div class="article-thumb-bar"></div>
              </div>
            </div>
            <div class="article-featured-content">
              <div>
                <div class="article-meta">
                  <span class="article-meta-tag">Blog</span
                  ><span class="article-meta-date">October 22, 2026</span>
                </div>
                <h3 class="article-featured-title">
                  Ory Powers The New<br />Agent Security Lifecycle
                </h3>
                <p class="article-featured-desc">
                  Ory's new Build and Deploy capabilities complete the AI agent
                  security lifecycle, bringing visibility, identity, and control
                  together in one platform.
                </p>
              </div>
              <a href="#" class="article-arrow-btn">&rarr;</a>
            </div>
          </div>
          <div class="articles-list">
            <a href="#" class="article-list-item"
              ><div class="article-meta">
                <span class="article-meta-tag">Blog</span
                ><span class="article-meta-date">October 22, 2026</span>
              </div>
              <h4 class="article-list-title">
                Ory Powers The New Agent Security Lifecycle
              </h4></a
            >
            <a href="#" class="article-list-item"
              ><div class="article-meta">
                <span class="article-meta-tag">Blog</span
                ><span class="article-meta-date">October 22, 2026</span>
              </div>
              <h4 class="article-list-title">
                The Agent Security Solution Guide: Observe, Enforce, Build, and
                Deploy
              </h4></a
            >
            <a href="#" class="article-list-item"
              ><div class="article-meta">
                <span class="article-meta-tag">Blog</span
                ><span class="article-meta-date">October 22, 2026</span>
              </div>
              <h4 class="article-list-title">
                Technical Deep Dive: Building and Deploying Secure AI Agents
              </h4></a
            >
            <a href="#" class="article-list-item"
              ><div class="article-meta">
                <span class="article-meta-tag">Blog</span
                ><span class="article-meta-date">October 22, 2026</span>
              </div>
              <h4 class="article-list-title">
                Ory&rsquo;s Response to the eMudhra and PHP Vulnerabilities
              </h4></a
            >
          </div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.15 Try Ory Today CTA Section (`y = 8051..8513px`, Height: `462px`)

- **Surface & Borders**:
  - Left `x = 0..1226px` (`calc(50% + 307px)`): Solid `#0f172a` dark background.
  - Right `x = 1226..1839px`: Pastel atmospheric mesh gradient (`.cta-right-gradient`).
  - Vertical `1px solid #ffffff` borders at `x = 305px`, `x = 919px`, and `x = 1533px`.
- **Internal Structure (`grid-template-columns: 613.5px 307px 306.5px`)**:
  - Column 1 (`613.5px`, `padding: 153px 26px 0 26px`): **Layer 1.3.1 `.cta-heading`** (`51px`, `Try Ory today` / `Start for free`) + **Layer 1.1.3 `.btn-pill-white` & `.btn-pill-dark-outline`** (`margin-top: 31px`).
  - Column 2 (`307px`): **Layer 1.4.3 `.cta-middle-arcs`** (11 cyan `#4ba7b8` concentric circles).
  - Column 3 (`306.5px`): Transparent window over `.cta-right-gradient` bounded by the right `1px solid #ffffff` container rail at `x = 1533px`.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.15 Try Ory Today CTA Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
      }
      .cta-outer {
        width: 100%;
        height: 462px;
        position: relative;
        background: #0f172a;
        border-top: 1px solid #0f1729;
        border-bottom: 1px solid #0f1729;
        overflow: hidden;
      }
      .cta-right-gradient {
        position: absolute;
        top: 0;
        bottom: 0;
        left: calc(50% + 307px);
        right: 0;
        background:
          radial-gradient(circle at 65% 20%, #cbd5f7 0%, transparent 55%),
          radial-gradient(circle at 80% 75%, #c8dce8 0%, transparent 60%),
          linear-gradient(135deg, #d9dde5 0%, #e8ecf2 55%, #d5dfec 100%);
        z-index: 1;
      }
      .cta-container {
        width: 1229px;
        margin: 0 auto;
        height: 100%;
        position: relative;
        z-index: 2;
        border-left: 1px solid #ffffff;
        border-right: 1px solid #ffffff;
        display: grid;
        grid-template-columns: 613.5px 307px 306.5px;
      }
      .cta-left {
        border-right: 1px solid #ffffff;
        padding: 153px 26px 0 26px;
      }
      .cta-heading {
        font-size: 51px;
        line-height: 1.06;
        letter-spacing: -0.028em;
        font-weight: 400;
        color: #ffffff;
      }
      .cta-heading .cyan {
        color: #59c8da;
      }
      .cta-actions {
        margin-top: 31px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .btn-pill-white {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background: #fff;
        color: #0f172a;
        font-size: 12px;
        font-weight: 500;
        text-decoration: none;
      }
      .btn-pill-dark-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 18px;
        border-radius: 9999px;
        background: transparent;
        color: #fff;
        font-size: 12px;
        font-weight: 500;
        border: 1px solid #334155;
        text-decoration: none;
      }
      .cta-middle-arcs {
        position: relative;
        overflow: hidden;
        background: #0f172a;
      }
    </style>
  </head>
  <body>
    <section class="cta-outer">
      <div class="cta-right-gradient"></div>
      <div class="cta-container">
        <div class="cta-left">
          <h2 class="cta-heading">
            Try Ory today<br /><span class="cyan">Start for free</span>
          </h2>
          <div class="cta-actions">
            <a href="#" class="btn-pill-white">Get Started</a>
            <a href="#" class="btn-pill-dark-outline">Talk to an expert</a>
          </div>
        </div>
        <div class="cta-middle-arcs">
          <svg width="307" height="462" viewBox="0 0 307 462" fill="none">
            <circle
              cx="460"
              cy="440"
              r="180"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="220"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="260"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="300"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="340"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="380"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="420"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="460"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="500"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="540"
              stroke="#4BA7B8"
              stroke-width="1"
            />
            <circle
              cx="460"
              cy="440"
              r="580"
              stroke="#4BA7B8"
              stroke-width="1"
            />
          </svg>
        </div>
        <div></div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.16 Ory FAQ Section (`y = 8513..8932px`, Height: `419px`)

- **Surface & Borders**: `#ffffff` background; `1229px` container with `1px solid #0f1729` side rails.
- **Internal Structure (`grid-template-columns: 627px 575px`, `padding-top: 102px`)**:
  - Left Column (`.faq-left`, `padding-left: 26px`): `.faq-heading` (`24px`, `Ory FAQ`).
  - Right Column: **Layer 2.4.3 `.faq-list`** (`width: 575px`, 5 interactive accordion rows).

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.16 Ory FAQ Section</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #ffffff;
        color: #0f172a;
      }
      .faq-section {
        width: 1229px;
        margin: 0 auto;
        height: 419px;
        border-left: 1px solid #0f1729;
        border-right: 1px solid #0f1729;
        display: grid;
        grid-template-columns: 627px 575px;
        padding-top: 102px;
      }
      .faq-left {
        padding-left: 26px;
      }
      .faq-heading {
        font-size: 24px;
        font-weight: 400;
        letter-spacing: -0.02em;
      }
      .faq-list {
        width: 575px;
      }
      .faq-item {
        height: 42.5px;
        border-top: 1px solid #0f1729;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11.5px;
        cursor: pointer;
      }
      .faq-chevron {
        color: #64748b;
        transition: transform 0.2s ease;
      }
    </style>
  </head>
  <body>
    <section style="border-bottom: 1px solid #0f1729;">
      <div class="faq-section">
        <div class="faq-left"><h2 class="faq-heading">Ory FAQ</h2></div>
        <div class="faq-list">
          <div class="faq-item">
            <span>What is identity and access management (IAM)?</span
            ><svg
              class="faq-chevron"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="faq-item">
            <span>What is the difference between IAM and CIAM?</span
            ><svg
              class="faq-chevron"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="faq-item">
            <span>What is the difference between IAM and SSO?</span
            ><svg
              class="faq-chevron"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="faq-item">
            <span>Can you self-host an IAM solution?</span
            ><svg
              class="faq-chevron"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="faq-item">
            <span
              >What's the difference between Ory Open Source, Ory Enterprise
              License, and Ory Network?</span
            ><svg
              class="faq-chevron"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  </body>
</html>
```

---

### 3.17 Three-Tier Global Footer (`y = 8932..9624px`, Height: `692px`)

- **Surface & Borders**: Full-width `#020617` obsidian background; `1229px` container with `1px solid #ffffff` side rails; full-bleed `1px solid #ffffff` horizontal dividers at `y = 9415px` and `y = 9576px`.
- **Internal Structure (3 Tiers)**:
  1. **Tier 1 — 5-Column Directory (`.footer-links-area`, `height: 483px`)**: 5 `.footer-col` link lists positioned at `left: 137px, 345px, 568px, 864px, 1047px` (`top: 52px`), each with a `11.5px` white heading (`.footer-col-title`, `margin-bottom: 15px`) and `11.2px` `#8794aa` links (`line-height: 2.02`).
  2. **Tier 2 — Review Quote & Newsletter Bar (`.footer-newsletter-row`, `height: 160px`, `padding: 0 26px 0 125px`)**:
     - Left: Review quote (`"Outstanding Identity and Access solution - Self hosted or Cloud"`) + `Leave us a review ↗`.
     - Right (`.footer-newsletter-right`, `gap: 36px`): Newsletter heading/subtext + form combining **Layer 1.6.1 `.footer-news-input`** (`224×38px`) and **Layer 1.1.5 `.footer-news-submit`** (`37×38px`).
  3. **Tier 3 — Copyright, System Status & Socials Bar (`.footer-bottom-row`, `height: 44px`, `padding: 0 26px`)**:
     - Left: `© 2026 Ory Corp. All rights reserved.` + **Layer 1.2.1 `.system-status-pill`**.
     - Right (`.footer-socials`, `gap: 11px`): 5 `16×16px` monochrome stroke icons (`#8794aa`) for GitHub, YouTube, X, Slack, and LinkedIn.

##### Sandboxed Section Snippet

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>3.17 Three-Tier Global Footer</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Inter", sans-serif;
        min-width: 1280px;
        background: #020617;
        color: #ffffff;
      }
      .bb-light {
        border-bottom: 1px solid #ffffff;
      }
      .container {
        width: 1229px;
        margin: 0 auto;
        border-left: 1px solid #ffffff;
        border-right: 1px solid #ffffff;
        position: relative;
      }
      .footer-links-area {
        height: 483px;
      }
      .footer-col {
        position: absolute;
        top: 52px;
        display: flex;
        flex-direction: column;
      }
      .footer-col-1 {
        left: 137px;
      }
      .footer-col-2 {
        left: 345px;
      }
      .footer-col-3 {
        left: 568px;
      }
      .footer-col-4 {
        left: 864px;
      }
      .footer-col-5 {
        left: 1047px;
      }
      .footer-col-title {
        font-size: 11.5px;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 15px;
      }
      .footer-col a {
        font-size: 11.2px;
        line-height: 2.02;
        color: #8794aa;
        text-decoration: none;
        white-space: nowrap;
      }
      .footer-newsletter-row {
        height: 160px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 26px 0 125px;
      }
      .footer-quote-text {
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.48;
      }
      .footer-review-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-top: 6px;
        font-size: 11.5px;
        color: #8794aa;
        text-decoration: none;
      }
      .footer-newsletter-right {
        display: flex;
        align-items: center;
        gap: 36px;
      }
      .footer-news-title {
        font-size: 11.5px;
        font-weight: 600;
      }
      .footer-news-sub {
        margin-top: 5px;
        font-size: 11.5px;
        color: #8794aa;
      }
      .footer-news-form {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .footer-news-input {
        width: 224px;
        height: 38px;
        background: #0f172a;
        border: 1px solid #334155;
        border-radius: 4px;
        padding: 0 12px;
        font-size: 12px;
        color: #fff;
        outline: none;
      }
      .footer-news-input::placeholder {
        color: #8794aa;
      }
      .footer-news-submit {
        width: 37px;
        height: 38px;
        background: #ffffff;
        border: none;
        border-radius: 4px;
        color: #020617;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .footer-bottom-row {
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 26px;
        font-size: 10.5px;
        color: #8794aa;
      }
      .footer-bottom-left {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .system-status-pill {
        background: #0f172a;
        color: #8794aa;
        padding: 3px 8px;
        border-radius: 4px;
        font-size: 10px;
        text-decoration: none;
      }
      .footer-socials {
        display: flex;
        align-items: center;
        gap: 11px;
      }
    </style>
  </head>
  <body>
    <footer>
      <div class="bb-light">
        <div class="container footer-links-area">
          <div class="footer-col footer-col-1">
            <div class="footer-col-title">Product</div>
            <a href="#">Ory Network</a><a href="#">Ory Enterprise License</a
            ><a href="#">Deployment options</a><a href="#">Ory Agent Security</a
            ><a href="#">Ory Kratos: Identities</a
            ><a href="#">Ory Hydra: Authorization</a
            ><a href="#">Ory Keto: Permissions</a
            ><a href="#">Ory Polis: B2B Federation</a
            ><a href="#">Ory Oathkeeper: IAM Proxy</a
            ><a href="#">Ory Talos: Secure API Keys</a><a href="#">Pricing</a>
          </div>
          <div class="footer-col footer-col-2">
            <div class="footer-col-title">Solutions</div>
            <a href="#">Customer IAM</a><a href="#">B2B IAM</a
            ><a href="#">Agent IAM</a><a href="#">Enterprise SSO</a
            ><a href="#">Fine-grained permissions</a
            ><a href="#">Machine-to-machine</a><a href="#">Enable Zero Trust</a
            ><a href="#">Passwordless authentication</a
            ><a href="#">Multi-Factor Authentication</a
            ><a href="#">Social sign-in</a><a href="#">Third party API access</a
            ><a href="#">Profile &amp; identity management</a
            ><a href="#">Directory Sync</a><a href="#">Access control</a>
          </div>
          <div class="footer-col footer-col-3">
            <div class="footer-col-title">Developer Resources</div>
            <a href="#">Ory Open Source</a><a href="#">Ory community</a
            ><a href="#">GitHub</a><a href="#">Documentation</a
            ><a href="#">Changelog</a><a href="#">Integrations</a
            ><a href="#">Ory Agent Plugins</a><a href="#">Ory MCP Server</a
            ><a href="#">Ory CLI</a><a href="#">Ory Elements (UI/UX)</a
            ><a href="#">Ory Console-lite</a><a href="#">B2B Admin Portal</a
            ><a href="#">OAuth2 &amp; OIDC</a><a href="#">Next.js</a
            ><a href="#">Federated Credential Management (FedCM)</a
            ><a href="#">MockSAML</a>
          </div>
          <div class="footer-col footer-col-4">
            <div class="footer-col-title">Company &amp; resources</div>
            <a href="#">About us</a><a href="#">Jobs</a><a href="#">Blog</a
            ><a href="#">Case studies</a><a href="#">Customers &amp; adopters</a
            ><a href="#">Resource Center</a><a href="#">Partners</a
            ><a href="#">Security &amp; compliance</a><a href="#">Compare Ory</a
            ><a href="#">Brand</a><a href="#">Press</a>
          </div>
          <div class="footer-col footer-col-5">
            <div class="footer-col-title">Legal</div>
            <a href="#">Privacy Policy</a><a href="#">Terms of Use</a
            ><a href="#">Terms of Service</a
            ><a href="#">Service Level Agreement</a><a href="#">Company</a
            ><a href="#">Data Processing Agreement</a
            ><a href="#">security.txt</a><a href="#">Consent preferences</a>
          </div>
        </div>
      </div>
      <div class="bb-light">
        <div class="container footer-newsletter-row">
          <div>
            <div class="footer-quote-text">
              "Outstanding Identity and Access<br />solution - Self hosted or
              Cloud"
            </div>
            <a href="#" class="footer-review-link"
              ><span>Leave us a review</span><span>&#8599;</span></a
            >
          </div>
          <div class="footer-newsletter-right">
            <div>
              <div class="footer-news-title">
                Subscribe to the Ory newsletter
              </div>
              <div class="footer-news-sub">
                Sent every month, unsubscribe anytime.
              </div>
            </div>
            <form class="footer-news-form" onsubmit="event.preventDefault()">
              <input
                type="email"
                class="footer-news-input"
                placeholder="Enter your email address"
              />
              <button type="submit" class="footer-news-submit">&rarr;</button>
            </form>
          </div>
        </div>
      </div>
      <div>
        <div class="container footer-bottom-row">
          <div class="footer-bottom-left">
            <span>&copy; 2026 Ory Corp. All rights reserved.</span
            ><a href="#" class="system-status-pill">System Status</a>
          </div>
          <div class="footer-socials">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle
                cx="8"
                cy="8"
                r="6.5"
                stroke="#8794AA"
                stroke-width="1.1"
              />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect
                x="1.5"
                y="3"
                width="13"
                height="10"
                rx="2.5"
                stroke="#8794AA"
                stroke-width="1.1"
              />
              <polygon points="6.8,6 10.2,8 6.8,10" fill="#8794AA" />
            </svg>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path
                d="M2.5 2.5L12.5 12.5M12.5 2.5L2.5 12.5"
                stroke="#8794AA"
                stroke-width="1.2"
              />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 2.5V13.5M10 2.5V13.5M2.5 6H13.5M2.5 10H13.5"
                stroke="#8794AA"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect
                x="2"
                y="2"
                width="12"
                height="12"
                rx="2"
                stroke="#8794AA"
                stroke-width="1.1"
              />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  </body>
</html>
```

---

## 6. Layer 4: Master Pageflow Assembly & Compositional Rules

When assembling all 17 sections (`3.1` through `3.17`) into the complete document ([ory/home/src/index.html](file:///home/jeremiah/code/jeremiah/sandbox/design-replication/ory/home/src/index.html)), adhere strictly to these five master composition rules:

1. **Single Shared Spine Width (`--container-width: 1229px`)**:
   - Every `.container` element uses `width: 1229px; margin: 0 auto;` with `box-sizing: border-box`.
   - With `1px` left and right borders applied via `.container-bordered-dark`, `.container-bordered-light`, or `.container-bordered-cyan`, the interior content width is `1227px`.
2. **No Double Horizontal Borders**:
   - Adjacent sections must **never** stack a `border-bottom` directly against the next section's `border-top`.
   - Use `.bb-dark` (`border-bottom: 1px solid #0f1729`) or `.bb-light` (`border-bottom: 1px solid #ffffff`) on the upper section only, or rely on high-contrast background polarity transitions (`#ffffff` ↔ `#0f172a` ↔ `#020617`) where the reference has no explicit full-bleed line.
3. **Exact Sub-Column Mathematical Partitioning**:
   - **2-Column Split**: `613.5px` + `613.5px` (`border-right: 1px` on column 1 aligns the divider at `x = 919px`).
   - **3-Column Split**: `409px` + `409px` + `409px` (`409 × 3 = 1227px` interior width).
   - **4-Column Split**: `306.75px` × 4 (`306.75 × 4 = 1227px` interior width).
   - **5/8 + 3/8 Quote Split**: `768px` + `459px` (`768 + 459 = 1227px` interior width).
4. **Consistent `26px` Left Editorial Axis**:
   - All primary left-aligned typography blocks, section headers, card bodies, and action links begin `26px` inside their parent column border.
5. **Progressive Component Reuse**:
   - Never style ad-hoc buttons, badges, or link rows inside a section; always compose using the Layer 1 primitives (`.btn-pill-*`, `.article-meta`, `.make-link-row`, `.bg-dots`) and Layer 2 composites (`.dash-card`, `.iam-card`, `.deploy-card`, `.case-col`, `.quote-right`, `.faq-list`).
