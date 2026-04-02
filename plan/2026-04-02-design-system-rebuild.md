# 大学ファクトブック Design System Rebuild Plan
**Date:** 2026-04-02
**Architect:** Claude Design System
**Status:** Comprehensive, Opinionated, Implementation-Ready

---

## Executive Summary

The current design system has **strong OKLch color foundation** but **fails in execution**: hardcoded colors bypass the system, typography lacks hierarchy, spacing is arbitrary, and dark mode is broken. This plan consolidates findings from three audits and prescribes exact, measurable changes to transform this from a "functionally correct but visually generic" dashboard into a **professional, cohesive, distinctly Japanese government-grade data interface**.

**Key Changes:**
- Redesign color palette (higher chroma, stronger contrast, semantic saturation)
- Establish complete typography hierarchy (8-level scale with strict rules)
- Define spacing system (8px base) with semantic tokens
- Rebuild dark mode (colored, not grayscale)
- Eliminate all hardcoded colors
- Fix sidebar color differentiation
- Harmonize chart colors to avoid "AI-generated" look

**Estimated Effort:** 4-5 days (Phase 1-2: 2-3 days; Phase 3-4: 2 days)

---

## 1. Design Philosophy

### Vision
**Japanese university data dashboard for administrators—professional, trustworthy, clear.**

Not Linear/Vercel-minimal (too stark for government use). Not Material Design-heavy (too complex). Instead: a **Japanese government-grade dashboard** (similar to Digital Agency standards) that:

- Prioritizes **clarity and function over decoration**
- Uses **restrained, intentional color** with semantic meaning
- Maintains **generous whitespace** without looking sparse
- Establishes **visual hierarchy through typography and spatial relationships**, not excessive icons/decorations
- Supports **both light and dark modes** with proper color treatment
- Feels **deliberately designed** (not template-like or AI-generated)

### Core Principles

1. **Constraint builds clarity** — fewer colors, fewer font sizes, consistent spacing
2. **Hierarchy guides understanding** — size, weight, color, position form clear primary/secondary/tertiary structure
3. **Whitespace is active** — spacing creates rhythm and relationships, not just filler
4. **Color has meaning** — each color communicates semantic value (success, warning, danger, info)
5. **Japanese-first typography** — Noto Sans JP optimized, not an afterthought
6. **Accessibility is non-negotiable** — 4.5:1 contrast minimum, colorblind-safe patterns, readable at all scales
7. **Dark mode equals, not secondary** — colored in dark mode (not grayscale), properly tested

---

## 2. Color Palette Redesign

### Current State Problems
- **Primary blue** (L50, C18) too dark and desaturated → buttons don't look clickable
- **Background hierarchy** barely distinguishable (L98.5 → L100 → L92 = invisible contrast)
- **Chart colors** all in dark range (L50–70) → look monochrome/printed
- **Dark mode completely grayscale** → loses all semantic color meaning
- **Badge colors hardcoded** in three different ways across pages
- **Status colors** missing systematic definition

### 2.1 Light Mode Color Palette

#### Background Hierarchy
```css
/* Page background - lightest, maximum lightness */
--background: oklch(0.98 0.001 260);           /* L98 - slight warmth only */

/* Card background - pure white, clear contrast from page */
--card: oklch(1 0 0);                          /* L100 - pure white */

/* Subtle overlay (for groups, sections) */
--elevated: oklch(0.96 0.003 260);             /* L96 - very light, barely visible */

/* Border - strong enough to define edges */
--border: oklch(0.90 0.006 260);               /* L90 - perceptible but subtle */

/* Input background - matches card for cohesion */
--input: oklch(1 0 0);                         /* L100 - same as card */

/* Muted backgrounds (inactive tabs, disabled states) */
--muted: oklch(0.94 0.005 260);                /* L94 - light but distinct from card */
```

**Rationale:**
- Increase contrast between background → card (0.98 → 1.0) makes cards visually "float"
- Border at L90 creates clear definition without being harsh (6-point difference is perceptible)
- Remove Secondary/Accent redundancy; use single accent color system

#### Primary Color System
```css
/* Primary - trust color for buttons, links, primary actions */
--primary: oklch(0.55 0.20 264);               /* L55, C20, H264 (deep blue) */
--primary-light: oklch(0.70 0.14 264);         /* L70 - lighter variant for hover/focus */
--primary-dark: oklch(0.42 0.22 264);          /* L42 - darker for pressed state */
--primary-foreground: oklch(1 0 0);            /* White text on primary */

/* Accent - secondary highlight, callouts */
--accent: oklch(0.52 0.18 240);                /* L52, C18, H240 (slightly warmer blue) */
--accent-light: oklch(0.72 0.12 240);          /* L72 - lighter for backgrounds */
--accent-foreground: oklch(0.25 0.10 264);     /* Dark blue text on light accents */
```

**Rationale:**
- Primary L55, C20 is deeper and more saturated than current (L50, C18) → buttons look clickable
- Accent at H240 (warmer blue) provides subtle variation without introducing new hue
- Light variants (L70+) for backgrounds ensure readability

#### Status Colors (Semantic)
```css
/* Success - growth, positive, completed */
--success: oklch(0.65 0.18 150);               /* L65, C18, H150 (green) */
--success-light: oklch(0.80 0.10 150);         /* L80 - for backgrounds */
--success-foreground: oklch(0.30 0.14 150);    /* Dark green for text */

/* Warning - caution, attention needed */
--warning: oklch(0.72 0.18 70);                /* L72, C18, H70 (amber/yellow) */
--warning-light: oklch(0.90 0.10 70);          /* L90 - for backgrounds */
--warning-foreground: oklch(0.35 0.16 70);     /* Dark amber text */

/* Destructive/Error - decline, failure, delete */
--destructive: oklch(0.58 0.24 30);            /* L58, C24, H30 (red) */
--destructive-light: oklch(0.82 0.12 30);      /* L82 - for backgrounds */
--destructive-foreground: oklch(0.25 0.18 30); /* Dark red text */

/* Info - informational, neutral emphasis */
--info: oklch(0.60 0.16 200);                  /* L60, C16, H200 (cyan-blue) */
--info-light: oklch(0.85 0.08 200);            /* L85 - for backgrounds */
--info-foreground: oklch(0.28 0.12 200);       /* Dark cyan text */
```

**Rationale:**
- All status colors have Lightness ≥60 (visible, not muddy)
- Chroma 16–24 (significant but not oversaturated)
- **Light variants at L80+ for backgrounds** (critical: no more near-invisible 3% transparency)
- Hues separated by 40–70° on color wheel (minimal clash, maximum distinction)

#### Text Colors
```css
/* Foreground text hierarchy */
--foreground: oklch(0.12 0.02 260);            /* L12 - primary text, near-black */
--foreground-muted: oklch(0.45 0.02 260);      /* L45 - secondary text, readable but recessed */
--foreground-subtle: oklch(0.65 0.02 260);     /* L65 - tertiary, labels, captions */
```

**Rationale:**
- Remove single "muted-foreground"; replace with hierarchy
- L12 provides 8:1 contrast on white (AAA large text)
- L45 still maintains 4.5:1 minimum contrast (WCAG AA)
- L65 for labels/captions, never for body text

#### University Type Badge Colors
```css
/* 国立 (National) - Blue family */
--badge-kokuritsu-bg: oklch(0.92 0.08 264);    /* L92, light blue background */
--badge-kokuritsu-text: oklch(0.35 0.14 264);  /* L35, dark blue text */
--badge-kokuritsu-border: oklch(0.70 0.12 264);/* L70, medium blue border */

/* 公立 (Public) - Green family */
--badge-kouritsu-bg: oklch(0.93 0.08 160);     /* L93, light green background */
--badge-kouritsu-text: oklch(0.32 0.14 160);   /* L32, dark green text */
--badge-kouritsu-border: oklch(0.68 0.12 160); /* L68, medium green border */

/* 私立 (Private) - Purple family */
--badge-shiritsu-bg: oklch(0.94 0.06 290);     /* L94, light purple background */
--badge-shiritsu-text: oklch(0.38 0.12 290);   /* L38, dark purple text */
--badge-shiritsu-border: oklch(0.72 0.10 290); /* L72, medium purple border */
```

**Rationale:**
- **Single source of truth** — no more three different implementations
- Light backgrounds (L92–94) ensure text readability
- Text colors (L32–38) maintain 5:1+ contrast
- Borders at L68–72 add visual definition without being harsh

### 2.2 Dark Mode Color Palette

**CRITICAL:** Dark mode is currently grayscale (C=0). This completely removes semantic color meaning. Rebuild with **color preserved but adjusted for dark contexts.**

```css
.dark {
  /* Background hierarchy */
  --background: oklch(0.15 0 0);               /* L15 - dark gray background */
  --card: oklch(0.22 0 0);                     /* L22 - card slightly lighter than bg */
  --elevated: oklch(0.28 0 0);                 /* L28 - elevated surfaces */
  --border: oklch(0.35 0 0 / 50%);             /* L35, semi-transparent for subtle divides */
  --input: oklch(0.20 0 0);                    /* L20 - input fields */
  --muted: oklch(0.25 0 0);                    /* L25 - muted backgrounds */

  /* Primary color - COLORED (not grayscale) */
  --primary: oklch(0.72 0.18 264);             /* L72, C18, H264 - lighter blue for visibility */
  --primary-light: oklch(0.82 0.12 264);       /* L82 - lighter for hover */
  --primary-dark: oklch(0.58 0.20 264);        /* L58 - darker for pressed */
  --primary-foreground: oklch(0.15 0 0);       /* Dark text on light primary */

  /* Accent - colored */
  --accent: oklch(0.70 0.16 240);              /* L70, C16, H240 - lighter blue */
  --accent-light: oklch(0.78 0.10 240);        /* L78 */
  --accent-foreground: oklch(0.12 0 0);        /* Dark text */

  /* Status colors - COLORED (not grayscale) */
  --success: oklch(0.68 0.16 150);             /* L68, C16, H150 - green, lighter than light mode */
  --success-light: oklch(0.45 0.12 150);       /* L45 - darker for dark mode backgrounds */
  --success-foreground: oklch(0.88 0.08 150);  /* L88 - light green text */

  --warning: oklch(0.75 0.16 70);              /* L75, C16, H70 - amber, lighter */
  --warning-light: oklch(0.48 0.14 70);        /* L48 - darker for backgrounds */
  --warning-foreground: oklch(0.90 0.10 70);   /* L90 - light amber text */

  --destructive: oklch(0.70 0.22 30);          /* L70, C22, H30 - red, lighter */
  --destructive-light: oklch(0.45 0.18 30);    /* L45 - darker for backgrounds */
  --destructive-foreground: oklch(0.92 0.14 30); /* L92 - light red text */

  --info: oklch(0.75 0.14 200);                /* L75, C14, H200 - cyan, lighter */
  --info-light: oklch(0.48 0.10 200);          /* L48 - darker for backgrounds */
  --info-foreground: oklch(0.90 0.08 200);     /* L90 - light cyan text */

  /* Text hierarchy */
  --foreground: oklch(0.96 0.01 260);          /* L96 - near-white primary text */
  --foreground-muted: oklch(0.70 0.01 260);    /* L70 - secondary text */
  --foreground-subtle: oklch(0.55 0.01 260);   /* L55 - tertiary/captions */

  /* Badge colors - colored in dark mode */
  --badge-kokuritsu-bg: oklch(0.32 0.08 264);  /* Dark blue bg */
  --badge-kokuritsu-text: oklch(0.85 0.10 264);/* Light blue text */

  --badge-kouritsu-bg: oklch(0.30 0.08 160);   /* Dark green bg */
  --badge-kouritsu-text: oklch(0.80 0.10 160); /* Light green text */

  --badge-shiritsu-bg: oklch(0.34 0.06 290);   /* Dark purple bg */
  --badge-shiritsu-text: oklch(0.88 0.08 290); /* Light purple text */
}
```

**Rationale:**
- **Color preserved** — green is still green, red is still red, blue is still blue
- **Lightness adjusted** — primary colors lighter (L70+) to be visible on dark backgrounds
- **Contrast maintained** — text on color backgrounds maintains 4.5:1 minimum
- **Semantic meaning preserved** — users instantly recognize status by color, not hue shift

### 2.3 Chart Color System

**Current Problem:** Chart colors are all in L50–70 range, look monochrome, and hues aren't harmonious.

**New Approach:** Use a **triadic harmony** (120° apart) with varying lightness to create visual interest while maintaining coherence.

```css
/* Chart palette - 6 colors for data visualization */
--chart-1: oklch(0.60 0.20 264);               /* Primary blue - main metrics */
--chart-2: oklch(0.65 0.18 150);               /* Green - success/growth */
--chart-3: oklch(0.70 0.18 30);                /* Red - decline/loss */
--chart-4: oklch(0.72 0.16 70);                /* Amber - warning/caution */
--chart-5: oklch(0.62 0.16 200);               /* Cyan - information */
--chart-6: oklch(0.58 0.16 300);               /* Purple - comparison/tertiary */

/* Chart grid and axis styling */
--chart-grid: oklch(0.90 0.006 260);           /* Light gray grid lines */
--chart-grid-dark: oklch(0.85 0.006 260);      /* Stronger for emphasis */
--chart-axis-text: oklch(0.45 0.02 260);       /* Gray text for axes */
--chart-axis-line: oklch(0.88 0.005 260);      /* Gray lines for axes */
```

**Dark Mode Chart Colors:**
```css
.dark {
  --chart-1: oklch(0.70 0.18 264);             /* Lighter blue */
  --chart-2: oklch(0.72 0.16 150);             /* Lighter green */
  --chart-3: oklch(0.75 0.16 30);              /* Lighter red */
  --chart-4: oklch(0.78 0.14 70);              /* Lighter amber */
  --chart-5: oklch(0.73 0.14 200);             /* Lighter cyan */
  --chart-6: oklch(0.68 0.14 300);             /* Lighter purple */

  --chart-grid: oklch(0.30 0.005 260);         /* Dark gray grid */
  --chart-grid-dark: oklch(0.40 0.005 260);    /* Slightly lighter */
  --chart-axis-text: oklch(0.65 0.01 260);     /* Light gray text */
  --chart-axis-line: oklch(0.25 0.005 260);    /* Dark gray lines */
}
```

**Rationale:**
- All chart colors in L60+ range (not muddy/dark)
- Triadic hues (264°, 150°, 30° core; then 70°, 200°, 300° secondary) create harmony
- Each color distinguishable even in colorblind simulation
- Grid lines at 90% (light) and 85% (slightly darker) for hierarchy

### 2.4 Updates to globals.css

Remove variables:
- `--secondary`, `--secondary-foreground` (redundant)
- `--muted-foreground` (replace with hierarchy)
- Old `--chart-*` definitions
- `--sidebar-*` (restructure)

Add new variables:
- All color variants listed above
- `--chart-grid`, `--chart-grid-dark`, `--chart-axis-*`
- Status color `-light` and `-foreground` variants
- Badge color variables for each university type

---

## 3. Typography Scale and Hierarchy

### Current Problem
- **Single jump:** text-2xl (24px) → text-sm (14px) — no middle ground
- **No line-height definition** — Tailwind defaults make multi-line text cramped
- **No letter-spacing rules** — tracking-tight/tracking-wide used inconsistently
- **Font weights inconsistent** — bold, medium, semibold mixed without pattern

### 3.1 Complete Typography Scale

**Define 8 typographic levels:**

| Level | Component | Size | Weight | Line-Height | Letter-Spacing | Use Case |
|-------|-----------|------|--------|-------------|----------------|----------|
| **Display** | Hero/Page Title | 32px | 700 | 1.2 | -0.02em | Main dashboard title, rarely used |
| **H1** | Primary Section | 28px | 700 | 1.3 | -0.01em | Major section headings |
| **H2** | Secondary Section | 22px | 600 | 1.4 | 0 | Secondary section titles |
| **H3** | Card Title | 16px | 600 | 1.4 | 0 | Card headers, component titles |
| **H4** | Label/Emphasis | 14px | 600 | 1.5 | 0 | Metric labels, data point headers |
| **Body** | Default Text | 14px | 400 | 1.6 | 0 | Paragraph text, descriptions |
| **Small** | Secondary Text | 13px | 400 | 1.5 | 0 | Helper text, secondary info |
| **Xs** | Captions/Footnotes | 12px | 400 | 1.4 | 0.02em | Footnotes, very small labels |

**Never use:**
- Text below 12px (except in exceptional edge cases like copyright)
- Line-height below 1.4 (causes crowding)
- Letter-spacing below -0.02em (reduces readability)

### 3.2 Tailwind Configuration and CSS Variables

**In globals.css, add typography tokens:**

```css
:root {
  /* Font families */
  --font-noto-sans-jp: 'Noto Sans JP', 'Noto Sans', sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;

  /* Typography scale - sizes */
  --text-display: 2rem;       /* 32px */
  --text-h1: 1.75rem;         /* 28px */
  --text-h2: 1.375rem;        /* 22px */
  --text-h3: 1rem;            /* 16px */
  --text-h4: 0.875rem;        /* 14px */
  --text-body: 0.875rem;      /* 14px */
  --text-small: 0.8125rem;    /* 13px */
  --text-xs: 0.75rem;         /* 12px */

  /* Line heights */
  --leading-display: 1.2;
  --leading-h1: 1.3;
  --leading-h2: 1.4;
  --leading-h3: 1.4;
  --leading-h4: 1.5;
  --leading-body: 1.6;
  --leading-small: 1.5;
  --leading-xs: 1.4;

  /* Letter spacing */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.02em;
}
```

**Create Tailwind extend configuration (add to tailwind.config.ts or via PostCSS):**

```javascript
// In CSS @layer or Tailwind config
fontSize: {
  'display': 'var(--text-display)',
  'h1': 'var(--text-h1)',
  'h2': 'var(--text-h2)',
  'h3': 'var(--text-h3)',
  'h4': 'var(--text-h4)',
  'body': 'var(--text-body)',
  'small': 'var(--text-small)',
  'xs': 'var(--text-xs)',
},
lineHeight: {
  'display': 'var(--leading-display)',
  'h1': 'var(--leading-h1)',
  'h2': 'var(--leading-h2)',
  'h3': 'var(--leading-h3)',
  'h4': 'var(--leading-h4)',
  'body': 'var(--leading-body)',
  'small': 'var(--leading-small)',
  'xs': 'var(--leading-xs)',
}
```

### 3.3 Component-Level Typography Rules

**Page Title:**
```tsx
<h1 className="text-display font-bold leading-display tracking-tight">
  Dashboard Title
</h1>
```

**Section Heading (e.g., "Key Metrics"):**
```tsx
<h2 className="text-h2 font-semibold leading-h2 text-foreground">
  Key Metrics
</h2>
```

**Card Title:**
```tsx
<h3 className="text-h3 font-semibold leading-h3 text-foreground">
  Card Title
</h3>
```

**Metric Label (e.g., "Revenue"):**
```tsx
<p className="text-h4 font-semibold leading-h4 text-foreground-muted">
  Revenue
</p>
```

**KPI Number:**
```tsx
<p className="text-h1 font-bold leading-h1 text-foreground tabular-nums">
  $45,230
</p>
```

**Body Text:**
```tsx
<p className="text-body font-normal leading-body text-foreground">
  Supporting description or explanation.
</p>
```

**Caption/Helper Text:**
```tsx
<span className="text-xs font-normal leading-xs text-foreground-subtle">
  Optional helper text
</span>
```

---

## 4. Spacing System

### Current Problem
- No spacing scale defined
- Arbitrary values: `mt-1`, `mt-1.5`, `mt-5`, `gap-3`, `gap-4`, `gap-5`, `gap-6`
- Padding varies wildly between cards

### 4.1 8px Base Spacing System

Define as CSS variables and Tailwind scale:

```css
:root {
  /* Spacing scale - base unit 8px */
  --space-0: 0;
  --space-px: 1px;
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-7: 1.75rem;  /* 28px */
  --space-8: 2rem;     /* 32px */
  --space-9: 2.25rem;  /* 36px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */

  /* Semantic spacing (for common use cases) */
  --spacing-card-padding: 1rem;           /* 16px - standard card padding */
  --spacing-card-padding-lg: 1.5rem;      /* 24px - spacious card padding */
  --spacing-section-gap: 1.5rem;          /* 24px - gap between cards/sections */
  --spacing-macro: 2rem;                  /* 32px - large section separation */
  --spacing-page-margin: 1.5rem;          /* 24px - page margins (responsive) */
}
```

**Tailwind extend:**
```javascript
spacing: {
  'card': 'var(--spacing-card-padding)',      /* 16px */
  'card-lg': 'var(--spacing-card-padding-lg)',/* 24px */
  'section': 'var(--spacing-section-gap)',    /* 24px */
  'macro': 'var(--spacing-macro)',             /* 32px */
  'page': 'var(--spacing-page-margin)',        /* 24px */
}
```

### 4.2 Spacing Rules by Context

**Page Layout:**
- Page padding: `px-4 md:px-6 lg:px-8` (16px → 24px → 32px)
- Section margins: `mt-macro mb-macro` (32px)
- Between major sections: `space-y-macro` (32px)

**Card Layouts:**
- Card padding: `p-card` (16px) for compact, `p-card-lg` (24px) for spacious
- CardHeader padding: `px-card py-3` (16px × 12px)
- CardContent padding: `px-card py-card` (16px × 16px)
- Between card rows: `gap-section` (24px)

**Grid Systems:**
- Column gap: `gap-section` (24px)
- Row gap: `gap-section` (24px)
- Tight grids (e.g., KPI cards): `gap-4` (16px)

**Internal Element Spacing:**
- Title to body: `mb-3` (12px)
- List items: `space-y-2` (8px)
- Form label to input: `mb-2` (8px)
- Between form elements: `space-y-4` (16px)

---

## 5. Component Pattern Specifications

### 5.1 KPI Card

**Current Problem:** No background, insufficient padding, left-border-only design feels incomplete.

**New Specification:**

```tsx
<div className="rounded-lg bg-card border border-border p-card">
  {/* Header Section */}
  <div className="mb-3">
    <p className="text-h4 font-semibold leading-h4 text-foreground-muted">
      {label}
    </p>
  </div>

  {/* Value Section */}
  <div className="mb-4">
    <p className="text-h1 font-bold leading-h1 text-foreground tabular-nums">
      {value}
      <span className="text-h4 font-normal text-foreground-muted ml-2">
        {unit}
      </span>
    </p>
  </div>

  {/* Change & Rank Indicators */}
  <div className="flex items-center gap-3">
    {change && (
      <span className={`inline-flex items-center gap-1 text-xs font-semibold leading-xs ${
        change >= 0 ? 'text-success' : 'text-destructive'
      }`}>
        {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
      </span>
    )}
    {rank && (
      <span className="text-xs font-normal leading-xs text-foreground-subtle">
        Rank: {rank}
      </span>
    )}
  </div>

  {/* Optional subtext */}
  {subtext && (
    <p className="text-xs font-normal leading-xs text-foreground-subtle mt-2">
      {subtext}
    </p>
  )}
</div>
```

**CSS Specifications:**
- Background: `bg-card` (white/light gray)
- Border: `1px solid var(--border)` (subtle gray, not -border/60)
- Border-radius: `0.5rem` (8px)
- Padding: `1rem` (16px) all sides
- Box-shadow: `0 1px 2px rgba(0, 0, 0, 0.05)` (minimal)

**Color Overrides (by accent level):**
- No accent: Standard border
- Accent level 1: `border-l-4 border-l-primary` (replace left border)
- Accent level 2: `bg-primary/3 border-primary/20` (background tint)

### 5.2 Card Component (General)

**Pattern:**
```tsx
<Card className="p-card">
  <CardHeader className="pb-3 px-0">
    <CardTitle className="text-h3 font-semibold leading-h3">
      Title
    </CardTitle>
  </CardHeader>
  <CardContent className="px-0">
    {content}
  </CardContent>
</Card>
```

**Specifications:**
- Padding: `p-4` (16px) standard; `p-6` (24px) for spacious
- Border: Always `border border-border` (1px)
- Border-radius: Always `rounded-lg` (8px)
- Shadow: `shadow-sm` (0 1px 2px rgba(0,0,0,0.05))

### 5.3 Chart Containers

**Pattern:**
```tsx
<Card className="p-card">
  <CardHeader className="pb-3 px-0">
    <CardTitle className="text-h3 font-semibold leading-h3">
      Chart Title
    </CardTitle>
  </CardHeader>
  <CardContent className="px-0 h-[300px]">
    <ResponsiveContainer width="100%" height="100%">
      <Chart>
        {/* chart content */}
      </Chart>
    </ResponsiveContainer>
  </CardContent>
</Card>
```

**Specifications:**
- Chart height: `h-[300px]` (300px) standard; `h-[400px]` (400px) for emphasis
- Margin inside container: 0 (let Recharts margin prop handle)
- Legend position: Right side, never overlaid
- Grid lines: Use `--chart-grid` color
- Axis text: Use `--chart-axis-text` color

### 5.4 Tables

**Header Row:**
```tsx
<thead className="bg-muted border-b border-border">
  <tr>
    <th className="px-4 py-3 text-h4 font-semibold leading-h4 text-foreground-muted text-left">
      Header
    </th>
  </tr>
</thead>
```

**Body Rows:**
```tsx
<tbody className="divide-y divide-border">
  <tr className="hover:bg-elevated/50 transition-colors">
    <td className="px-4 py-3 text-body font-normal leading-body text-foreground">
      Data
    </td>
  </tr>
</tbody>
```

**Specifications:**
- Header background: `bg-muted` (L94 gray, not transparent)
- Row hover: `hover:bg-elevated/50` (subtle, not stark)
- Row divider: `divide-y divide-border`
- Cell padding: `px-4 py-3` (16px × 12px)

### 5.5 Badge (University Type)

**Replace all hardcoded badge colors with semantic system:**

```tsx
<div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium leading-xs ${
  type === '国立'
    ? 'bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border'
    : type === '公立'
    ? 'bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border'
    : 'bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border'
}`}>
  {type}
</div>
```

**Specifications:**
- Padding: `px-3 py-1.5` (12px × 6px)
- Border-radius: `rounded-md` (6px)
- Font: `text-xs font-medium` (12px, 600 weight)
- Always include border (not just background)

### 5.6 Buttons

**Primary Button:**
```tsx
<button className="px-4 py-2.5 rounded-md bg-primary text-primary-foreground font-medium text-sm leading-h4 hover:bg-primary-light transition-colors">
  Action
</button>
```

**Secondary Button:**
```tsx
<button className="px-4 py-2.5 rounded-md border border-border bg-card text-foreground font-medium text-sm hover:bg-elevated transition-colors">
  Action
</button>
```

**Specifications:**
- Padding: `px-4 py-2.5` (16px × 10px)
- Border-radius: `rounded-md` (6px)
- Font: `font-medium` (600 weight), `text-sm` (14px)
- States:
  - Hover: Use `-light` variant or `bg-*/90`
  - Focus: Ring via `ring-2 ring-ring`
  - Disabled: `opacity-50 cursor-not-allowed`

---

## 6. Sidebar and Navigation

### Current Problem
- Sidebar background (L98) indistinguishable from page background (L98.5)
- Hardcoded `bg-slate-100` for nav active state
- No clear visual separation

### 6.1 Sidebar Redesign

**New Colors:**
```css
--sidebar: oklch(0.93 0.008 260);           /* L93 - clearly distinct from page (L98) */
--sidebar-border: oklch(0.88 0.008 260);    /* L88 - darker border for definition */
--sidebar-active-bg: oklch(0.88 0.012 264); /* L88, slightly blue-tinted */
--sidebar-hover-bg: oklch(0.96 0.006 260);  /* L96, near-white for hover */
```

**Specifications:**
- Width: Keep `w-64` (256px) on desktop
- Padding: `px-4 py-4` (16px) consistent
- Border-right: `border-r border-sidebar-border`
- Background: `bg-sidebar`

**Navigation Item:**
```tsx
<button className={`w-full px-3 py-2.5 rounded-md text-left text-h4 font-medium leading-h4 transition-colors ${
  isActive
    ? 'bg-sidebar-active-bg text-foreground'
    : 'text-foreground-muted hover:bg-sidebar-hover-bg hover:text-foreground'
}`}>
  {label}
</button>
```

**Specifications:**
- Active state: `bg-sidebar-active-bg` (L88, visibly darker)
- Hover state: `bg-sidebar-hover-bg` (L96, subtle)
- Font: `text-h4 font-medium` (14px, 600 weight)
- Padding: `px-3 py-2.5` (12px × 10px)
- Border-radius: `rounded-md` (6px)

---

## 7. Anti-AI-Feel Rules (Enforcement)

### 7.1 When NOT to Use a Card Wrapper

**Use cards for:**
- Data containers with distinct information
- Modular, reusable sections
- Content that might be moved/reordered

**Do NOT wrap in cards:**
- Page titles or intro text
- Form labels and inline inputs
- Table entire container (card the table, not inside)
- Decorative sections with only icons
- Navigation elements

**Example (Wrong):**
```tsx
<Card><CardContent><h1>Dashboard</h1></CardContent></Card>
```

**Example (Right):**
```tsx
<h1 className="text-display font-bold">Dashboard</h1>
```

### 7.2 When to Use Borders vs. Shadows vs. Neither

**Use Borders:**
- Containers that need subtle definition
- Form inputs and fields
- Navigation separators
- Card edges (always)

**Use Shadows:**
- Floating elements (modals, dropdowns)
- Elevated surfaces (z-index > 0)
- Rare usage (max 2–3 elevated states)

**Use Neither:**
- Backgrounds with clear color contrast
- Whitespace-separated sections
- Typography-only regions

### 7.3 Maximum Visual Density

**Good dashboard density:**
- 60–70% content, 30–40% whitespace
- Section gaps: Minimum 24px
- Card gaps: Minimum 16px
- No text below 12px

**Red flags:**
- 8+ cards crammed into viewport (too dense)
- Whitespace <20% of viewport (claustrophobic)
- Cards with <8px internal spacing (cramped)
- Multiple colors on every element (chaotic)

### 7.4 Whitespace Rules

**Macro whitespace (between sections):**
- Page margin: 24px–32px
- Section spacing: 32px minimum
- Header to content: 24px minimum

**Micro whitespace (within components):**
- Card padding: 16px minimum
- Between related elements: 8px–12px
- Between labels and values: 4px–8px

**Vertical rhythm:**
- Maintain multiples of 4px or 8px
- Never random values like 13px, 19px, 27px
- Use defined variables, not hardcoded

---

## 8. Chart Color System Details

### 8.1 Bar Charts (Horizontal/Vertical)

**Single Series (e.g., enrollment by region):**
- Use single color: `--primary` or `--chart-1`
- Vary saturation/lightness only if showing positive/negative
- Label clearly

**Multiple Series (e.g., comparing universities):**
- Use 2–3 colors maximum for comparison
- If >3 series, use segmentation instead of color
- Never cycle through full 6-color palette on one chart

### 8.2 Line Charts

**Single Line:** Use `--primary` (L60, C20)
**Multiple Lines:** Use up to 3 distinct colors (chart-1, chart-2, chart-5)
**Do NOT use:** All 6 chart colors at once (overstimulating)

**Grid lines:** `--chart-grid` (L90)
**Axis labels:** `--chart-axis-text` (L45)

### 8.3 Area Charts

**Single series:** Fill with `--chart-1` at 30% opacity, stroke at full color
**Multiple series:** Stack with 2 colors max, semi-transparent fills
**Never:** Use gradients (manual or auto-generated)

### 8.4 Pie/Donut Charts

**Avoid in government dashboards** — use bar/line instead
**If required:** Use 3–4 colors max, always include legend and data labels

### 8.5 Radar/Benchmark Charts

**Use `--chart-grid` for grid lines**
**Use 2 colors for comparison** (e.g., this university vs. benchmark)
**Font size:** 11px minimum for axis labels

---

## 9. Implementation Phases

### Phase 1: Foundation (globals.css + Chart Tokens) — 1–1.5 days

**Files to modify:**
- `/src/app/globals.css` — Replace entire color system, add typography tokens
- `/src/lib/chart-tokens.ts` — Update chart colors, add grid/axis tokens
- `/src/lib/universities.ts` — Update CHART_COLORS array if used

**Deliverable:**
- All color variables updated in light and dark modes
- Typography scale defined
- Chart colors harmonious and correct
- No visual changes yet (internal only)

**Checklist:**
- [ ] Replace all background colors (contrast increased)
- [ ] Add status color variants (-light, -foreground)
- [ ] Add badge color variables for all 3 types
- [ ] Add typography tokens (size, weight, line-height)
- [ ] Add spacing system tokens
- [ ] Update chart colors (all L60+, harmonious hues)
- [ ] Fix dark mode (colored, not grayscale)
- [ ] Update chart-tokens.ts to reference CSS vars

### Phase 2: KPI Cards & Dashboard Layout — 1 day

**Files to modify:**
- `/src/components/dashboard/kpi-card.tsx` — New structure with bg, padding, border
- `/src/app/(dashboard)/page.tsx` — Fix grid gaps, section spacing
- `/src/components/dashboard/university-selector.tsx` — Update badge colors

**Changes:**
- KPI card gets background, proper padding, border
- Grid gaps increased to 24px
- Section spacing standardized to 32px
- All hardcoded colors replaced with CSS variables
- Badge colors unified from single source

**Checklist:**
- [ ] KPI card has `bg-card border border-border p-card` (16px padding)
- [ ] KPI card border-radius `rounded-lg` (8px)
- [ ] Grid gaps: `gap-section` (24px)
- [ ] Section spacing: `space-y-macro` (32px)
- [ ] Typography updated to new scale
- [ ] All color hardcodes replaced: `text-blue-600` → `text-success`
- [ ] Badge colors from CSS variables
- [ ] Change indicators: `text-success` / `text-destructive`

### Phase 3: Other Pages (Ranking, Compare, Guide, University) — 1 day

**Files to modify:**
- `/src/app/(dashboard)/ranking/page.tsx` — Badge colors, table styling
- `/src/app/(dashboard)/compare/page.tsx` — Chart container spacing, table headers
- `/src/app/(dashboard)/guide/page.tsx` — Spacing standardization
- `/src/components/university/profile-view.tsx` — Badge colors

**Changes:**
- Consolidate badge colors everywhere
- Table headers: `bg-muted` not `bg-card/90`
- Chart spacing: Consistent padding
- Remove all hardcoded Tailwind colors (slate, blue, green, etc.)
- Update all text sizes to typography scale

**Checklist:**
- [ ] Ranking page badges use CSS variables
- [ ] Compare page table headers standardized
- [ ] Guide page padding regularized
- [ ] University profile uses badge CSS variables
- [ ] No hardcoded Tailwind colors remain
- [ ] All tables use new header/body styling

### Phase 4: Navigation, Charts, Dark Mode Testing — 1 day

**Files to modify:**
- `/src/components/layout/sidebar.tsx` — New sidebar colors, active state
- `/src/components/layout/header.tsx` — Remove hardcoded slate colors
- `/src/components/layout/mobile-nav.tsx` — Remove hardcoded black, use CSS var
- `/src/components/charts/*.tsx` — All hardcoded oklch() → CSS variables
- Test in dark mode

**Changes:**
- Sidebar background now distinct (L93 vs. L98)
- Active nav item: `bg-sidebar-active-bg`
- All chart hardcodes removed
- Dark mode fully functional with colored charts
- Comprehensive testing across all pages

**Checklist:**
- [ ] Sidebar clearly separated from page background
- [ ] Nav active state visually distinct
- [ ] No hardcoded colors in chart components
- [ ] Charts use `--chart-*` variables
- [ ] Dark mode: colored, not grayscale
- [ ] Dark mode: proper contrast on all elements
- [ ] Test on mobile/tablet views
- [ ] Accessibility: Run contrast checker

---

## 10. Detailed Task Checklist

### globals.css Updates

**Colors:**
- [ ] Replace `--background` from `0.985` to `0.98`
- [ ] Replace `--card` — keep `oklch(1 0 0)`
- [ ] Replace `--border` from `0.92` to `0.90`
- [ ] Replace `--primary` from `0.50 0.18` to `0.55 0.20`
- [ ] Add `--primary-light: oklch(0.70 0.14 264)`
- [ ] Add `--primary-dark: oklch(0.42 0.22 264)`
- [ ] Replace `--accent` from `0.94 0.03` to `0.52 0.18 240`
- [ ] Add `--accent-light: oklch(0.72 0.12 240)`
- [ ] Remove `--secondary`, `--secondary-foreground`
- [ ] Add `--elevated: oklch(0.96 0.003 260)`
- [ ] Replace `--muted` to `0.94 0.005 260`
- [ ] Add `--foreground-muted: oklch(0.45 0.02 260)`
- [ ] Add `--foreground-subtle: oklch(0.65 0.02 260)`
- [ ] Update `--success` to `oklch(0.65 0.18 150)`
- [ ] Add `--success-light`, `--success-foreground`
- [ ] Update `--warning` to `oklch(0.72 0.18 70)`
- [ ] Add `--warning-light`, `--warning-foreground`
- [ ] Update `--destructive` to `oklch(0.58 0.24 30)`
- [ ] Add `--destructive-light`, `--destructive-foreground`
- [ ] Add `--info: oklch(0.60 0.16 200)`
- [ ] Add `--info-light`, `--info-foreground`
- [ ] Add badge color variables (3 types × 3 properties)
- [ ] Replace all `--chart-*` colors
- [ ] Add `--chart-grid`, `--chart-grid-dark`, `--chart-axis-*`
- [ ] Restructure `--sidebar-*` with new L93 base

**Typography:**
- [ ] Add `--text-display` through `--text-xs` (8 levels)
- [ ] Add `--leading-*` for all levels
- [ ] Add `--tracking-*` values

**Spacing:**
- [ ] Add `--space-*` tokens (0 through 16)
- [ ] Add semantic tokens: `--spacing-card-padding`, etc.

**Dark Mode:**
- [ ] Update `.dark` colors for all variables
- [ ] Ensure chart colors colored (not grayscale)
- [ ] Update badge colors for dark mode

### Component Updates

**kpi-card.tsx:**
- [ ] Add `bg-card` background
- [ ] Add `border border-border` border
- [ ] Add `rounded-lg` border-radius
- [ ] Add `p-card` padding (16px)
- [ ] Replace `text-blue-600` with `text-success`
- [ ] Replace `text-red-500` with `text-destructive`
- [ ] Update label sizing to `text-h4`
- [ ] Update value sizing to `text-h1`

**page.tsx (Dashboard):**
- [ ] Update page title to `text-display`
- [ ] Update section headings to `text-h2`
- [ ] Update card titles to `text-h3`
- [ ] Change KPI grid `gap-4` to `gap-section` (24px)
- [ ] Change section `space-y-5` to `space-y-macro` (32px)
- [ ] Replace all hardcoded colors with CSS variables
- [ ] Update hero gradient to use `from-primary/10` (visible)
- [ ] Remove all `bg-blue-50`, `bg-emerald-50`, `bg-violet-50`
- [ ] Use badge CSS variables instead

**university-selector.tsx:**
- [ ] Use badge CSS variables
- [ ] Update button padding to `px-4 py-2.5`
- [ ] Update hover states to new colors

**ranking/page.tsx:**
- [ ] Update badge colors to CSS variables
- [ ] Update table styling (header `bg-muted`, rows with `divide-y`)
- [ ] Remove hardcoded `max-h-[calc(100vh-280px)]` — use responsive class

**compare/page.tsx:**
- [ ] Update chart container spacing
- [ ] Fix table headers
- [ ] Update typography scale
- [ ] Remove inline style color assignments

**guide/page.tsx:**
- [ ] Standardize padding: Use `p-card` or `p-card-lg` everywhere
- [ ] Update typography to new scale
- [ ] Ensure spacing multiples of 8px

**university/profile-view.tsx:**
- [ ] Use badge CSS variables (single source)
- [ ] Update all hardcoded colors

**Sidebar & Navigation:**
- [ ] sidebar.tsx: Remove `bg-slate-100`, `bg-slate-50`
- [ ] sidebar.tsx: Add `--sidebar` (L93) background
- [ ] sidebar.tsx: Active state uses `bg-sidebar-active-bg`
- [ ] header.tsx: Remove hardcoded `hover:bg-slate-50`
- [ ] mobile-nav.tsx: Replace `bg-black/20` with `bg-foreground/20`
- [ ] mobile-nav.tsx: Update nav hover states

**Chart Components:**
- [ ] trend-line.tsx: Replace hardcoded axis colors with CSS variables
- [ ] deviation-bar.tsx: Fix `PRIMARY = "primary"` bug → use actual oklch value
- [ ] area-trend.tsx: Ensure using `hsl(var(--chart-1))`
- [ ] All charts: Use `--chart-grid` for grid lines
- [ ] All charts: Update palette to new 6-color system

**chart-tokens.ts:**
- [ ] Fix `PRIMARY = "primary"` to actual oklch value
- [ ] Update all hardcoded oklch values to reference CSS variables where possible
- [ ] Add grid/axis color definitions

### Testing & Validation

**Visual Testing:**
- [ ] Light mode: All colors visually distinct
- [ ] Dark mode: Colored (not grayscale)
- [ ] KPI cards have visible background/border
- [ ] Spacing consistent across all pages
- [ ] Typography hierarchy clear (sizes jump intentionally)
- [ ] No text below 12px

**Accessibility Testing:**
- [ ] Contrast checker: All text 4.5:1 minimum
- [ ] Colorblind simulation (Coblis): Can distinguish all semantic colors
- [ ] Keyboard navigation: All interactive elements reachable
- [ ] Screen reader: Page structure semantic

**Cross-Browser Testing:**
- [ ] Chrome/Edge (latest)
- [ ] Safari (latest)
- [ ] Firefox (latest)
- [ ] Mobile Safari / Chrome Mobile

**Responsive Testing:**
- [ ] Mobile (320px): Text readable, no horizontal scroll
- [ ] Tablet (768px): Cards stack appropriately
- [ ] Desktop (1440px): Full layout visible

**Dark Mode Testing:**
- [ ] Toggle works correctly
- [ ] Colors persist on refresh
- [ ] Charts readable in dark mode
- [ ] No contrast issues in dark mode

---

## 11. Color Reference Table (Quick Lookup)

| Token | Light | Dark | Use Case |
|-------|-------|------|----------|
| `--primary` | oklch(0.55 0.20 264) | oklch(0.72 0.18 264) | Buttons, primary actions, brand |
| `--primary-light` | oklch(0.70 0.14 264) | oklch(0.82 0.12 264) | Button hover, focus states |
| `--success` | oklch(0.65 0.18 150) | oklch(0.68 0.16 150) | Growth, positive, green badge |
| `--warning` | oklch(0.72 0.18 70) | oklch(0.75 0.16 70) | Caution, attention, amber |
| `--destructive` | oklch(0.58 0.24 30) | oklch(0.70 0.22 30) | Error, decline, red |
| `--info` | oklch(0.60 0.16 200) | oklch(0.75 0.14 200) | Information, cyan |
| `--chart-1` | oklch(0.60 0.20 264) | oklch(0.70 0.18 264) | Primary data series |
| `--chart-2` | oklch(0.65 0.18 150) | oklch(0.72 0.16 150) | Secondary (green) |
| `--chart-3` | oklch(0.70 0.18 30) | oklch(0.75 0.16 30) | Tertiary (red) |
| `--chart-grid` | oklch(0.90 0.006 260) | oklch(0.30 0.005 260) | Grid lines |
| `--border` | oklch(0.90 0.006 260) | oklch(0.35 0 0) | Edges, dividers |
| `--sidebar` | oklch(0.93 0.008 260) | oklch(0.22 0 0) | Navigation background |

---

## 12. Success Criteria

### Visual (Immediate)
- [ ] KPI cards have visible background and depth
- [ ] Cards float off background (contrast visible)
- [ ] Navigation sidebar clearly separated
- [ ] Chart colors look professional, not monochrome
- [ ] Spacing consistent and intentional
- [ ] Typography hierarchy obvious at a glance
- [ ] No text below 12px
- [ ] Dark mode colored, not grayscale
- [ ] No hardcoded Tailwind colors anywhere

### Functional
- [ ] All pages render without errors
- [ ] No color regressions from current state
- [ ] Charts display correctly with new colors
- [ ] Badge colors consistent everywhere
- [ ] Responsive design maintained
- [ ] Sidebar/nav states work properly

### Accessibility
- [ ] All text 4.5:1 contrast minimum
- [ ] Colorblind-safe (pass Coblis simulation)
- [ ] Keyboard navigation full coverage
- [ ] Screen reader compatible

### Brand/Perception
- [ ] Looks "deliberately designed, not AI-generated"
- [ ] Feels professional and trustworthy
- [ ] Appropriate for government/university use
- [ ] Japanese typography optimized
- [ ] Consistent across entire app

---

## 13. Post-Implementation: Ongoing Maintenance

### Documentation
- [ ] Create `DESIGN_TOKENS.md` listing all color, typography, spacing tokens
- [ ] Create component specs for KPI card, badge, table, etc.
- [ ] Add Storybook stories for visual regression testing
- [ ] Document dark mode color transformations

### Code Quality
- [ ] Remove all `globals.css` color variable definitions from individual component files
- [ ] Ensure all new components use semantic tokens
- [ ] Add pre-commit hook to flag hardcoded colors (e.g., `text-blue-600`)
- [ ] Monthly audit: Search codebase for hardcoded oklch values

### Testing & Evolution
- [ ] Quarterly accessibility audit
- [ ] User feedback loop: Does it feel professional? Trustworthy?
- [ ] Visual regression tests on each page
- [ ] Style drift monitoring: Are new components consistent?

---

## Conclusion

This plan transforms **大学ファクトブック** from a functional but visually generic dashboard into a **professionally designed, cohesive data interface**. By adhering to strict color, typography, and spacing systems—and eliminating all hardcoded values—the system becomes:

1. **Maintainable**: Changes propagate globally via CSS variables
2. **Consistent**: Every component follows the same rules
3. **Accessible**: High contrast, colorblind-safe, semantic meaning
4. **Professional**: Deliberately designed, not template-like
5. **Japanese-optimized**: Typography and color system suited to government/academic use

The 4–5 day implementation is achievable, with highest visual impact in **Phase 1 (colors/typography)** and Phase 2 (KPI cards). Phases 3–4 extend coverage and finalize dark mode.

**Start with Phase 1 (globals.css)** — once color and typography tokens are right, component updates are straightforward.

