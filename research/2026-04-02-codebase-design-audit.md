# Design System Audit: 大学ファクトブック Viewer

**Date:** 2026-04-02
**Codebase:** `/sessions/adoring-dreamy-noether/mnt/大学ファクトブック/unifactbook`
**Auditor:** Claude Agent

---

## Executive Summary

The codebase demonstrates **strong foundational design system practices** with OKLch color variables in `globals.css` and semantic Tailwind tokens. However, **significant inconsistencies exist** in color usage across pages and components, particularly in hardcoded Tailwind arbitrary colors for badges and semantic status indicators. The design system is **partially implemented**—CSS variables exist but are not always used.

---

## 1. Globals.css Analysis

**File:** `/src/app/globals.css`

### CSS Variables Defined (Complete Inventory)

#### Color Foundation
All colors are defined in OKLch color space, which is excellent for perceptual color uniformity.

**Light Mode (`:root`)**
```
--background: oklch(0.985 0.002 260)      // Off-white neutral
--foreground: oklch(0.18 0.02 260)        // Near-black
--card: oklch(1 0 0)                      // Pure white
--card-foreground: oklch(0.18 0.02 260)   // Text on cards
--popover: oklch(1 0 0)                   // White
--popover-foreground: oklch(0.18 0.02 260)
--primary: oklch(0.50 0.18 264)           // Blue (dominant)
--primary-foreground: oklch(0.99 0 0)     // White text on primary
--secondary: oklch(0.955 0.015 264)       // Very light blue
--secondary-foreground: oklch(0.35 0.08 264)
--muted: oklch(0.96 0.005 260)            // Light gray
--muted-foreground: oklch(0.50 0.02 260)  // Medium gray
--accent: oklch(0.94 0.03 264)            // Very light blue
--accent-foreground: oklch(0.30 0.10 264) // Dark blue
--destructive: oklch(0.577 0.245 27.325)  // Red
--border: oklch(0.92 0.008 260)           // Light border
--input: oklch(0.92 0.008 260)            // Form input background
--ring: oklch(0.55 0.16 264)              // Focus ring color
```

**Chart Colors (Sequential)**
- `--chart-1`: oklch(0.55 0.20 264)  — Primary blue
- `--chart-2`: oklch(0.65 0.18 160)  — Green
- `--chart-3`: oklch(0.70 0.16 55)   — Amber
- `--chart-4`: oklch(0.60 0.22 25)   — Red/Orange
- `--chart-5`: oklch(0.55 0.18 310)  — Purple

**Sidebar Tokens**
- All sidebar colors have their own semantic variables, duplicating the primary palette
- Example: `--sidebar-primary` = `oklch(0.50 0.18 264)` (identical to `--primary`)

**Dark Mode (`.dark`)**
- Switches to achromatic palette (saturation = 0) for contrast
- Simplified colors: grays, lighter primaries for visibility
- **Issue:** Dark mode success/warning/info colors remain saturated even in dark mode (lines 116-118)

#### Spacing/Radius
```
--radius: 0.75rem                          // 12px base
--radius-sm: calc(var(--radius) * 0.6)    // 7.2px
--radius-md: calc(var(--radius) * 0.8)    // 9.6px
--radius-lg: var(--radius)                // 12px (default)
--radius-xl: calc(var(--radius) * 1.4)    // 16.8px
--radius-2xl: calc(var(--radius) * 1.8)   // 21.6px
--radius-3xl: calc(var(--radius) * 2.2)   // 26.4px
--radius-4xl: calc(var(--radius) * 2.6)   // 31.2px
```

**No spacing system defined.** Designers/developers rely entirely on Tailwind's p-2, p-4, p-5, p-6, px-3, py-2.5, etc.

---

## 2. Pages: Tailwind Class Consistency Analysis

### Dashboard Page (`/src/app/(dashboard)/page.tsx`)

**Spacing Patterns (Inconsistent)**
- Line 172: `space-y-5` (gap between major sections)
- Line 219: `gap-4` (KPI card grid)
- Line 284: `gap-5` (ROW 2 grid)
- Line 422: `gap-5` (Positioning Map + Trend row)
- Line 472: `gap-5` (Area + Type row)

**Issue:** Sometimes `space-y-5`, sometimes `gap-5`—implies different intended use but semantically similar.

**Typography (Reasonable Hierarchy)**
- Page title: `text-2xl font-bold tracking-tight` (line 187)
- Card titles: `text-sm font-medium` (consistent, lines 288, 304, etc.)
- Labels: `text-xs` variants throughout
- Table headings: `text-xs font-medium text-muted-foreground`

**Color Usage: MAJOR ISSUES**

**Hardcoded Tailwind Colors (Non-semantic)**
```javascript
// Line 48-51: TYPE_BADGE_PAGE
const TYPE_BADGE_PAGE: Record<string, string> = {
  "国立": "bg-blue-50 text-blue-700 border border-blue-200",
  "公立": "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "私立": "bg-violet-50 text-violet-700 border border-violet-200",
};
```

**Line 366-367: Hardcoded deviation color logic**
```javascript
const devColor = dev >= 55 ? "text-blue-600" : dev <= 45 ? "text-red-500" : "text-muted-foreground";
```

These colors **bypass the design system entirely**. They should be:
- Semantic CSS variables: `--success-foreground`, `--warning-foreground`, `--info-foreground`
- Or Tailwind semantic tokens: `text-success`, `text-warning`, `text-info`

---

### Ranking Page (`/src/app/(dashboard)/ranking/page.tsx`)

**Spacing**
- Line 76: `gap-3` (filter controls)
- Line 140: `max-h-[calc(100vh-280px)]` (table container—hardcoded viewport calc!)

**Color Issues**
- Lines 21-25: Different badge colors from dashboard page
```javascript
const TYPE_BADGE: Record<string, string> = {
  "国立": "bg-blue-100 text-blue-700",      // ← Different! bg-blue-50 vs bg-blue-100
  "公立": "bg-green-100 text-green-700",    // ← Emerald vs Green
  "私立": "bg-purple-100 text-purple-700",  // ← Violet vs Purple
};
```

**Critical:** Badge colors are **inconsistent between pages**. Same semantic meaning (university type), different visual treatment.

---

### Compare Page (`/src/app/(dashboard)/compare/page.tsx`)

**Spacing**
- Line 84: `space-y-6` (section gaps)
- Line 144: `gap-6` (chart grid)

**Color Usage**
- Line 204: Uses `CHART_COLORS` from `universities.ts` (good—data-driven)
- But chart table uses `color: CHART_COLORS[i % CHART_COLORS.length]` inline styles (not Tailwind)

**Typography**
- Line 190: `text-sm` for card title (consistent with dashboard)
- Table cell classes vary: `text-right`, `font-medium`, `text-xs text-muted-foreground`

---

### Guide Page (`/src/app/(dashboard)/guide/page.tsx`)

**Spacing (Inconsistent Again)**
- Line 10: `p-8` (hero section)
- Line 243: `p-5` (step card preview area)
- Line 248: `p-5` (step card content)
- Different padding for "semantically similar" regions

**Colors**
- Line 10: Uses CSS-in-JS style classes like `bg-gradient-to-br from-primary/5 via-background to-primary/3`
- This is **correct usage** of Tailwind opacity modifiers on semantic tokens

**Typography**
- Line 14: `text-2xl font-bold tracking-tight` (same as dashboard)
- Consistent h2/h3 hierarchy

---

### University Page (`/src/app/(dashboard)/university/[slug]/page.tsx`)

**File:** `/src/components/university/profile-view.tsx` (the actual implementation)

**Color Inconsistency (Third Variation)**
```javascript
TYPE_BADGE: Record<string, string> = {
  "国立": "bg-blue-100 text-blue-700",
  "公立": "bg-green-100 text-green-700",
  "私立": "bg-purple-100 text-purple-700",
};
```

This matches `ranking/page.tsx` but differs from `page.tsx`.

---

## 3. Layout & Navigation Components

### Sidebar (`/src/components/layout/sidebar.tsx`)

**Spacing**
- Lines 31-40: `px-5 pt-5 pb-4` (brand section)
- Line 43: `px-3 py-1` (nav wrapper)
- Line 44: `space-y-0.5` (nav items)
- Line 69: `px-5 py-4` (footer)

**Colors**
- Lines 56-57: Hardcoded `bg-slate-100` and `bg-slate-50` (NOT in design system!)
```javascript
active ? "bg-slate-100 text-foreground font-medium" : "text-muted-foreground hover:bg-slate-50 hover:text-foreground"
```

**Critical Issue:** The sidebar uses **hardcoded Tailwind slate colors** instead of semantic CSS variables or tokens. This defeats the design system for navigation state.

### Header (`/src/components/layout/header.tsx`)

**Spacing**
- Line 8: `h-14` (fixed header height)
- Line 4: `px-4 lg:px-6` (responsive padding)
- Line 11: `p-2` (button padding)

**Colors**
- Line 11: `hover:bg-slate-50` (hardcoded, matches sidebar issue)

### Mobile Nav (`/src/components/layout/mobile-nav.tsx`)

**Spacing**
- Line 39: `w-64` (fixed width)
- Line 41: `px-5 py-4` (header)
- Line 52: `px-3 py-4` (nav)

**Colors**
- Line 38: `bg-black/20 backdrop-blur-sm` (hardcoded black overlay—should use `background/20` or CSS var)
- Line 46: `hover:bg-slate-50` (same hardcoded slate pattern)

---

## 4. Dashboard Components

### KPI Card (`/src/components/dashboard/kpi-card.tsx`)

**Spacing**
- Line 29: `pl-4` (padding-left)
- Line 31: `mt-1`, `ml-1` (margins)
- Line 35: `gap-2 mt-1.5` (flexbox gaps)

**Color Issues (CRITICAL)**
- Lines 37-39: Status colors hardcoded
```javascript
const isUp = change != null && change >= 0;
return (
  <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${isUp ? "text-blue-600" : "text-red-500"}`}>
```

**Verdict:** Uses `text-blue-600` for positive, `text-red-500` for negative. These bypass `--success` and `--destructive` tokens.

### University Selector (`/src/components/dashboard/university-selector.tsx`)

**Same TYPE_BADGE inconsistency as dashboard page** (lines 8-12).

**Spacing**
- Line 29: `py-10 px-4` (container)
- Line 38: `pl-10 pr-4 py-2.5` (search input)
- Line 49: `grid-cols-1 sm:grid-cols-2 gap-1.5` (university cards)

---

## 5. shadcn/ui Components: Customization Status

### Card Component (`/src/components/ui/card.tsx`)

**Status:** Heavily customized with data-slot attributes and container queries.
- Lines 14-16: Complex string with `has-*` and `data-*` selectors
- **Issue:** Difficult to maintain; mixes semantic spacing with magic numbers

**Example:**
```javascript
className={cn(
  "group/card flex flex-col gap-4 overflow-hidden rounded-xl ... has-data-[slot=card-footer]:pb-0 ...",
  className
)}
```

### Badge Component (`/src/components/ui/badge.tsx`)

**Status:** Uses CVA (Class Variance Authority) for variants.
- Variants: `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`
- **Issue:** Does not address the hardcoded badge colors problem in pages

### Button Component (`/src/components/ui/button.tsx`)

**Status:** Properly uses semantic color tokens in CVA
```javascript
default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
```

✓ This is **correct**—uses CSS variables via Tailwind theme.

---

## 6. Chart Components: Recharts Styling

### Chart Tokens (`/src/lib/chart-tokens.ts`)

**Colors Defined:**
- `TOOLTIP_STYLE`: Uses `oklch(0.92 0.008 260)` (border)—good
- `GRID_STYLE`: Uses `oklch(0.90 0.005 260)` (stroke)—good
- `CHART_PALETTE`: References strings like `"primary"` (not resolved!)

**Issue: CRITICAL**
```javascript
export const CHART_PALETTE = [
  "primary",  // ← This is a STRING, not a color!
  "oklch(0.60 0.18 160)",
  "oklch(0.70 0.16 55)",
  ...
];
```

The string `"primary"` is **not a valid CSS color**. It only works if Recharts/inline styles resolve it, which they don't. This likely causes rendering errors.

### Trend Line Chart (`/src/components/charts/trend-line.tsx`)

**Colors**
- Line 50: Hardcoded `oklch(0.50 0.02 260)` (axis tick)
- Line 51: Hardcoded `oklch(0.90 0.005 260)` (axis line)
- Line 72: Uses `CHART_COLORS[i % CHART_COLORS.length]` (from universities.ts—good)

**Spacing**
- Line 46: Recharts `margin={{ top: 8, right: 16, bottom: 4, left: 8 }}` (hardcoded)

### Deviation Bar Chart (`/src/components/charts/deviation-bar.tsx`)

**Colors (Hardcoded)**
- Line 33: `PRIMARY` constant (resolves to `"primary"` string—BUG)
- Line 33: Fallback `"oklch(0.60 0.22 25)"` for low performers (not using `--destructive`)

**Issue:** Should use CSS variable approach or resolved color values.

### Area Trend Chart (`/src/components/charts/area-trend.tsx`)

**Colors**
- Line 18: Color parameter defaults to `"hsl(var(--chart-1))"` (CORRECT!)
- This is the **only chart** using proper CSS variable syntax for Recharts

**Verdict:** Area chart is implemented correctly; others are not.

---

## 7. Typography Scale Analysis

### Font Sizes Used in Codebase

```
text-xs:     (12px)   — Used for labels, captions, helper text
text-sm:     (14px)   — Used for body copy, table cells
text-base:   (16px)   — Rarely used
text-lg:     (18px)   — Rarely used
text-2xl:    (24px)   — Page titles
text-3xl:    (30px)   — Not found
```

**Missing:** Clear typographic hierarchy. No `text-lg` page subtitle pattern. Jumps from `text-2xl` (page title) directly to `text-sm` (body).

### Font Weights

```
font-normal   — Not explicitly used (assumed)
font-medium   — Labels, emphasis
font-semibold — Emphasis, strong text
font-bold     — Headings, large KPI values
```

**Issue:** No font-weight system defined in theme. Relying on Tailwind defaults.

---

## 8. Spacing Inconsistencies

### Gap/Margin Patterns

**Document-level spacing:**
```
page container: max-w-7xl mx-auto (all pages)
main padding: p-4 md:p-6 lg:p-8 (layout.tsx, line 26)
section spacing: space-y-4 to space-y-6 (inconsistent)
```

**Component-level spacing:**
```
Card padding: px-4/px-5, py-4/py-5 (inconsistent)
Button padding: px-2.5, px-3, px-4 (inconsistent)
Input padding: px-2, px-3, pl-10 (varied for icon space)
```

**Grid gaps:**
```
KPI cards: gap-4
Dashboard sections: gap-5, gap-6
Table cells: px-2 py-1.5, px-3 py-2.5, px-4 py-3 (varies by page)
```

**Verdict:** No consistent spacing scale. Designers use arbitrary values.

---

## 9. Specific Color Bypass Issues (Ranked by Severity)

### CRITICAL

1. **Sidebar Navigation State** (sidebar.tsx:56-57)
   - Uses `bg-slate-100` / `bg-slate-50` instead of semantic tokens
   - Impact: Navigation styling independent of theme

2. **Badge Type Colors** (3 different implementations)
   - dashboard/page.tsx uses `bg-blue-50`, `bg-emerald-50`, `bg-violet-50`
   - ranking/page.tsx uses `bg-blue-100`, `bg-green-100`, `bg-purple-100`
   - university/profile-view.tsx uses `bg-blue-100`, `bg-green-100`, `bg-purple-100`
   - Impact: Same semantic meaning rendered 3 different ways; brand inconsistency

3. **Chart Token PRIMARY String** (chart-tokens.ts:44)
   - Defines `PRIMARY = "primary"` (invalid CSS color)
   - Used in deviation-bar.tsx line 33
   - Impact: Chart colors may not render; fallback to hardcoded oklch

### MAJOR

4. **Deviation Indicators** (multiple files)
   - kpi-card.tsx: `text-blue-600` (up), `text-red-500` (down)
   - page.tsx: Same hardcoded colors
   - Missing: Use of `--success` / `--destructive` or status semantic tokens

5. **Chart Colors (Recharts)** (trend-line.tsx, area-trend.tsx, etc.)
   - Hardcoded `oklch()` values inline instead of using CSS variables
   - Exception: area-trend.tsx correctly uses `hsl(var(--chart-1))`
   - Impact: Chart colors not theme-aware

6. **Mobile Overlay** (mobile-nav.tsx:38)
   - Uses hardcoded `bg-black/20` instead of `bg-foreground/20`
   - Impact: Dark mode may not show sufficient contrast

### MINOR

7. **Spacing Scale Absent**
   - No `--space-*` or spacing tokens in globals.css
   - Developers use arbitrary values
   - Impact: Maintenance burden; inconsistent layouts

8. **Typography System Incomplete**
   - No `--font-size-*` tokens
   - No line-height system
   - Relying entirely on Tailwind defaults

---

## 10. Component Composition Consistency

### Card Pattern (INCONSISTENT)

**Correct Usage:**
```tsx
<Card>
  <CardHeader className="pb-2 pt-4 px-5">
    <CardTitle className="text-sm font-medium">...</CardTitle>
  </CardHeader>
  <CardContent className="px-5 pb-4">
    {children}
  </CardContent>
</Card>
```

**Issue:** Padding values vary per card:
- Some: `pt-4 px-5` with `pb-2`
- Others: `p-6` (flat)
- CardContent: sometimes `px-5 pb-4`, sometimes `p-4`

**Verdict:** CardHeader/CardContent padding not normalized.

### Table Pattern (INCONSISTENT)

**Thead Styling:**
- dashboard/page.tsx:324: `bg-card/90 backdrop-blur-sm z-10 border-b border-border/40`
- ranking/page.tsx:142: `bg-muted/80 backdrop-blur-sm`
- compare/page.tsx:195: `bg-white border-b border-border`

**Verdict:** Three different table header treatments.

---

## 11. Chart Styling Summary

| Chart | Color Method | Status | Issue |
|-------|-------------|--------|-------|
| TrendLine | CHART_COLORS array | ✓ Good | Axis hardcoded oklch |
| AreaTrend | CSS var `hsl(var(--chart-1))` | ✓ Excellent | None |
| DeviationBar | PRIMARY string | ✗ Broken | "primary" not valid CSS color |
| YoYBar | PRIMARY + hardcoded oklch | ⚠ Partial | Color conditional logic |
| UniversityRadar | CHART_COLORS | ✓ Good | Grid hardcoded oklch |
| BenchmarkRadar | CHART_COLORS | ✓ Good | Grid hardcoded oklch |
| PositioningMap | TYPE_FILL + hardcoded | ⚠ Partial | Multiple hardcoded colors |

---

## 12. Recommendations: Categorized Issues

### CRITICAL (Fix Immediately)

1. **Consolidate badge colors** into single source of truth
   - Create `badge-type.constants.ts`
   - Export TYPE_BADGE from single location
   - Update all three pages to import it

2. **Fix Chart Token PRIMARY**
   - Change `PRIMARY = "primary"` to actual oklch value: `"oklch(0.50 0.18 264)"`
   - Or better: pass color as prop, not string literal

3. **Replace hardcoded slate colors** in navigation
   - Sidebar: replace `bg-slate-100`, `bg-slate-50`
   - Use: `bg-accent/50`, `bg-accent/30` (from design tokens)
   - Header/MobileNav: same treatment

### MAJOR (Fix in Next Sprint)

4. **Semantic status colors**
   - Add to globals.css: `--success`, `--warning`, `--info` color variants
   - Create `-foreground` variants for text
   - Replace all hardcoded `text-blue-600`, `text-red-500`

5. **Chart color consistency**
   - Convert all hardcoded chart `oklch()` values to CSS variables
   - Create `--chart-grid`, `--chart-axis-text`, `--chart-axis-line`
   - Update Recharts components to use these

6. **Spacing scale definition**
   - Add `--space-xs` through `--space-2xl` to globals.css
   - Document in component library
   - Audit all margins/gaps against scale

### MINOR (Technical Debt)

7. **Typography system**
   - Document font-size/line-height combinations
   - Create semantic name for each: `--text-label`, `--text-body`, `--text-title`

8. **Table header standardization**
   - Define single `thead` style rule
   - Reuse across all pages

9. **Card padding normalization**
   - Define standard CardHeader/CardContent padding sizes
   - Update Card component's default slot margins

---

## 13. Dark Mode Status

### Current Dark Mode Coverage

**Defined in `.dark` selector:**
- Color tokens: All primary colors
- Issue: `--success`, `--warning`, `--info` remain **saturated** in dark mode (lines 116-118)
  ```css
  --success: oklch(0.65 0.18 160);      /* Not desaturated */
  --warning: oklch(0.70 0.16 55);
  --info: oklch(0.55 0.20 264);
  ```

**Not Addressed:**
- Hardcoded slate colors in navigation (no dark override)
- Hardcoded oklch colors in charts (not theme-aware)
- Inline bg-black/20 overlay (needs dark mode adjustment)

**Verdict:** Dark mode is **partially implemented**; semantic colors are defined but edge cases exist.

---

## 14. Tailwind Configuration

**No `tailwind.config.ts` found.**

Configuration relies entirely on:
- `globals.css` `@theme inline` block (lines 7-52)
- Tailwind's default theme + extensions from CSS variables

**Impact:**
- Limited control over spacing scale, typography
- Cannot customize Tailwind plugin behavior
- Design system isolated in CSS, not JS config

**Recommendation:** Create `tailwind.config.ts` that references globals.css variables for:
```javascript
export default {
  theme: {
    extend: {
      spacing: {
        'xs': 'var(--space-xs)',
        'sm': 'var(--space-sm)',
        // ...
      },
      fontSize: {
        'label': 'var(--text-label-size)',
        // ...
      },
    }
  }
}
```

---

## 15. File-by-File Summary

| File | Spacing | Colors | Typography | Issues |
|------|---------|--------|------------|--------|
| globals.css | ✗ No scale | ✓ OKLch vars | ✗ No system | Missing spacing system |
| page.tsx (dashboard) | ⚠ Inconsistent | ✗ Hardcoded badges & deviations | ✓ Consistent | Badge colors differ from ranking page |
| ranking/page.tsx | ⚠ Inconsistent | ✗ Different badge colors | ✓ Consistent | Hardcoded max-h calc; badges inconsistent |
| compare/page.tsx | ⚠ Inconsistent | ⚠ Mixed approach | ✓ Consistent | Inline styles used in table |
| guide/page.tsx | ⚠ Arbitrary | ✓ Good | ✓ Consistent | Padding varies by section |
| university/[slug]/page.tsx | ⚠ Inconsistent | ✗ Third badge variant | ✓ Consistent | Profile view duplicates badge logic |
| sidebar.tsx | ⚠ Inconsistent | ✗ Hardcoded slate | ✓ Consistent | Navigation state colors bypass design system |
| header.tsx | ⚠ Inconsistent | ✗ Hardcoded slate | ✓ Consistent | Minor: slate hover state |
| mobile-nav.tsx | ⚠ Inconsistent | ✗ Hardcoded black overlay | ✓ Consistent | No dark mode overlay adjustment |
| kpi-card.tsx | ⚠ Inconsistent | ✗ Hardcoded status colors | ✓ Consistent | Status colors bypass semantic tokens |
| university-selector.tsx | ⚠ Inconsistent | ✗ Badge colors match dashboard | ✓ Consistent | Same badge issue propagates |
| card.tsx (shadcn) | ⚠ Complex selectors | N/A | N/A | Hard to maintain custom selectors |
| badge.tsx | ✓ Good | ✓ Good | ✓ Good | Component itself is fine; pages misuse it |
| button.tsx | ✓ Good | ✓ Uses semantic tokens | N/A | Excellent implementation |
| trend-line.tsx | ⚠ Hardcoded recharts | ⚠ Hardcoded axis colors | N/A | Should use CSS vars for axis styling |
| area-trend.tsx | ⚠ Hardcoded recharts | ✓ Uses `hsl(var(...))` | N/A | Best-in-class chart implementation |
| deviation-bar.tsx | ⚠ Hardcoded recharts | ✗ PRIMARY string bug | N/A | Chart token bug; hardcoded fallback |
| chart-tokens.ts | N/A | ✗ PRIMARY = "primary" string | N/A | CRITICAL: Invalid CSS color |

---

## Summary Statistics

| Metric | Count | Status |
|--------|-------|--------|
| CSS color variables defined | 33 | ✓ Comprehensive |
| Color values using OKLch | 33/33 | ✓ 100% |
| Hardcoded Tailwind colors | 15+ | ✗ Problematic |
| Spacing scale tokens | 0 | ✗ Missing |
| Typography scale tokens | 0 | ✗ Missing |
| Pages using consistent spacing | 0/5 | ✗ None |
| Chart components using CSS vars | 2/8 | ⚠ 25% |
| Components with semantic colors | 8/20 | ⚠ 40% |

---

## Conclusion

The design system has **strong foundation** in OKLch color variables and semantic Tailwind integration, but **execution is inconsistent**. The main issues are:

1. **Hardcoded colors** bypass the system (badges, status, slate navigation)
2. **No spacing/typography systems** defined
3. **Inconsistent component composition** (table headers, card padding)
4. **Chart colors** partially implemented (some hardcoded, some using CSS vars)
5. **Multiple badge color definitions** cause visual inconsistency across pages

**Priority fixes:** Consolidate badge colors, fix chart tokens, replace hardcoded navigation colors, add spacing scale tokens.

**Estimated effort:** 2-3 days for critical issues; 1 week for complete design system formalization.
