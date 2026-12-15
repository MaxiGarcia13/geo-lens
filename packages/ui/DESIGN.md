---
name: "Geo Lens Editorial"
description: "Crisp editorial teal and warm alabaster design system for Geo Lens, a local-first desktop GEO/AEO and AI visibility auditor built for marketing and SEO leads."
---

## Overview

Geo Lens is an installable desktop application that translates how AI engines read, cite, and mention a brand into clear, plain-English scores and action plans—without technical crawl dumps. Designed for marketing and SEO leads rather than developers, the interface pairs calm editorial authority with tactile desktop precision.

The aesthetic blends **Minimalism** and **Corporate / Modern** craft: generous warm-cool alabaster surfaces, crisp hairline borders, subtle diffused elevation on primary focus cards, and a deep editorial teal primary accented by warm terracotta-coral for high-priority highlights. Every screen prioritizes scannability, calm whitespace, and bilingual clarity (English and Spanish).

## Colors

The palette anchors on a deep editorial teal (`#005454` / `#0B6E6E`) that signals analytical trust and clarity, paired with a warm terracotta-coral (`#A73918` / `#FE7952`) secondary accent for urgent visibility gaps and highlights. Surfaces step cleanly from pure white elevated cards (`#FFFFFF`) over a calm alabaster canvas (`#F7FAF9`).

- **Primary:** Deep editorial teal for primary audit actions, active navigation states, and brand emphasis.
- **Secondary:** Warm terracotta-coral for priority attention badges and key highlights.
- **Status Colors:** Semantic green (`success`), amber (`warning`), and crimson (`error`) communicate audit readiness states and must always be paired with text labels or icons.

```yaml
colors:
  success: '#1B7A4A'
  on-success: '#FFFFFF'
  success-container: '#D9F2E4'
  on-success-container: '#0C4528'
  warning: '#A15206'
  on-warning: '#FFFFFF'
  warning-container: '#FDEBD0'
  on-warning-container: '#5C2D02'
  light:
    primary: '#005454'
    on-primary: '#FFFFFF'
    primary-container: '#0B6E6E'
    on-primary-container: '#9DEDEC'
    secondary: '#A73918'
    on-secondary: '#FFFFFF'
    secondary-container: '#FE7952'
    on-secondary-container: '#6C1900'
    tertiary: '#733C1A'
    on-tertiary: '#FFFFFF'
    tertiary-container: '#90532F'
    on-tertiary-container: '#FFD7C3'
    error: '#BA1A1A'
    on-error: '#FFFFFF'
    error-container: '#FFDAD6'
    on-error-container: '#93000A'
    background: '#F7FAF9'
    on-background: '#181C1C'
    surface: '#F7FAF9'
    surface-dim: '#D7DBDA'
    surface-bright: '#F7FAF9'
    surface-container-lowest: '#FFFFFF'
    surface-container-low: '#F1F4F3'
    surface-container: '#EBEEEE'
    surface-container-high: '#E6E9E8'
    surface-container-highest: '#E0E3E2'
    on-surface: '#181C1C'
    surface-variant: '#DAE5E4'
    on-surface-variant: '#3E4948'
    outline: '#6E7979'
    outline-variant: '#BEC9C8'
    inverse-surface: '#2D3131'
    inverse-on-surface: '#EEF1F0'
    inverse-primary: '#84D4D3'
  dark:
    primary: '#84D4D3'
    on-primary: '#003737'
    primary-container: '#0B6E6E'
    on-primary-container: '#9DEDEC'
    secondary: '#FFB5A0'
    on-secondary: '#601500'
    secondary-container: '#8A2403'
    on-secondary-container: '#FFA085'
    tertiary: '#FFB68E'
    on-tertiary: '#522303'
    tertiary-container: '#90532F'
    on-tertiary-container: '#FFD7C3'
    error: '#FFB4AB'
    on-error: '#690005'
    error-container: '#93000A'
    on-error-container: '#FFDAD6'
    background: '#101414'
    on-background: '#E0E3E2'
    surface: '#101414'
    surface-dim: '#101414'
    surface-bright: '#363A3A'
    surface-container-lowest: '#0B0F0F'
    surface-container-low: '#181C1C'
    surface-container: '#1C2020'
    surface-container-high: '#272B2B'
    surface-container-highest: '#313635'
    on-surface: '#E0E3E2'
    surface-variant: '#3E4948'
    on-surface-variant: '#BEC9C8'
    outline: '#889392'
    outline-variant: '#3E4948'
    inverse-surface: '#E0E3E2'
    inverse-on-surface: '#2D3131'
    inverse-primary: '#006A6A'
```

## Typography

Geo Lens uses a three-role Sharp Modernist pairing designed for high legibility across English and Spanish copy: **Manrope** for confident, geometric headlines and big audit scores; **Work Sans** for calm, readable plain-English explanations; and **Roboto Mono** for URLs, numeric scores, timestamps, and local MCP/SQLite indicators. All numeric metrics use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: 800
    lineHeight: 54px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: Roboto Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: Roboto Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop application uses a persistent **64px compact icon rail** on the left paired with a **minimal 56px top bar** housing the active workspace title, local SQLite/MCP status indicator, and the **EN / ES** language switcher. The main canvas is a centered, balanced-editorial workspace (max-width `880px` for focused audit entry, expanding up to `1120px` for multi-column audit results and history) built on an 8px spacing rhythm with `24px` card padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface` `#F7FAF9` to `surface-container-low` `#F1F4F3` to pure white `surface-container-lowest` `#FFFFFF`) paired with **1px soft low-contrast borders** (`outline-variant` `#BEC9C8` at subtle opacity). The primary focus card (such as the New Audit card) uses a gentle diffused shadow (`0 12px 32px -8px rgba(0, 54, 54, 0.08)`) to anchor attention without heavy drop-shadow clutter.

## Shapes

Rounded Friendly geometry balances desktop precision with approachable warmth: inputs, buttons, and small pills use `10px` (`md`) corners, while primary cards and drawers use `16px` (`lg`) corners. Nested elements inside padded cards step down their corner radius cleanly.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 10px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and never decorative. Button hovers and toggle switches respond within `120ms`, while expandable drawers (such as the AI Models to Check drawer) and view transitions settle in `220ms` with smooth deceleration. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, encouraging, and practical—written for marketing and SEO leads, never for systems engineers. Avoid jargon like "HTTP 200", "DOM hydration", or "JSON-LD syntax tree"; instead say "AI bots can read your main pages" or "Missing clear brand summary for AI answers".
- **Bilingual parity (English + Spanish):** Every UI label, helper line, and status badge is written concisely so it fits cleanly in both English and Spanish without truncation.
- **Capitalisation:** Sentence case for headings, form labels, and table headers (`New audit`, `Brand name`, `Last checked`).
- **Action labels:** Verb-first, outcome-clear labels (`Run GEO & AEO Audit`, `Re-run audit`, `Configure API keys`).
- **Numbers & timestamps:** Use `tabular-nums` for all scores (`84 / 100`) and concise relative or local timestamps (`2h ago`, `Yesterday`).

## Components

Build UI with themed shadcn primitives and Lucide icons mapped to these Editorial tokens—not stock default chrome.

- **Button** — primary audit actions, icon buttons, buttons with leading icons
- **Card** — elevated focus surfaces (e.g. New audit), interactive gap items
- **Chip** — status, locale, and filter chips (never color alone)
- **Input** — brand, URL, and settings fields with clear labels and helpers
- **Table** — recent and saved audits with scannable mono scores/timestamps
