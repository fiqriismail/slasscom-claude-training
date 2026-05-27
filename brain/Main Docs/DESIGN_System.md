# TinyPM — Design System

*Clear Sky theme · shadcn/ui · Tailwind CSS v4 · Light + Dark mode*

| | |
|---|---|
| **Version** | 1.0 |
| **Status** | Approved |
| **Date** | May 2026 |
| **Theme** | Clear Sky — Sky blue primary · Amber yellow accent · Slate neutrals |
| **Personality** | Minimal & Zen — breathable, uncluttered, content-first |
| **PRD Reference** | `docs/PRD_Project_Management_Tool.md` |
| **Frontend Ref** | `docs/ARCH_Frontend.md` |

---

## Table of Contents

1. [Design Principles](#1-design-principles)
2. [Colour System](#2-colour-system)
3. [Typography](#3-typography)
4. [Spacing Scale](#4-spacing-scale)
5. [Border Radius](#5-border-radius)
6. [Elevation & Shadows](#6-elevation--shadows)
7. [Component Tokens](#7-component-tokens)
8. [Task Status System](#8-task-status-system)
9. [Dark Mode](#9-dark-mode)
10. [globals.css — Full Implementation](#10-globalscss--full-implementation)
11. [Tailwind Config Extensions](#11-tailwind-config-extensions)
12. [Font Setup (next/font)](#12-font-setup-nextfont)
13. [shadcn/ui Initialisation](#13-shadcnui-initialisation)
14. [Component Usage Guidelines](#14-component-usage-guidelines)

---

## 1. Design Principles

These four principles govern every token, component, and layout decision in TinyPM.

### 1.1 Invisible Chrome
The interface should not compete with the work. Borders are subtle, backgrounds are near-white, navigation recedes. When a user is looking at their tasks, they should see tasks — not the product.

### 1.2 One Colour, One Job
Every colour in the system has a single semantic role:
- **Sky blue** — primary actions, active states, interactive elements
- **Amber yellow** — accents, due-date urgency, highlights
- **Slate** — text, borders, backgrounds (neutral container)
- **Status colours** — only for task/project state (green=done, orange=in-progress, red=overdue)

No colour is used decoratively for a job another colour already holds.

### 1.3 Serif for Identity, Sans for Function
Lora serif appears only in page titles, project names, section headings, and modal titles. Everything operational (labels, buttons, body text, metadata) is Inter. This creates a quiet editorial quality without slowing the user down.

### 1.4 Elevation is Earned
Shadows increase only as elements genuinely float above the page. Task rows are flat. Cards are level 1. Dropdowns are level 2. Modals are level 3. Nothing uses elevation for decoration.

---

## 2. Colour System

### 2.1 Raw Palette

#### Sky Blue — Primary family
| Token | Hex | Usage |
|---|---|---|
| `--sky-50` | `#e0f2fe` | Lightest tint, hover backgrounds |
| `--sky-100` | `#bae6fd` | Border tints, chip borders |
| `--sky-200` | `#7dd3fc` | **Dark mode primary** |
| `--sky-300` | `#38bdf8` | Hover state of primary |
| `--sky-400` | `#38a3c8` | **Light mode primary ⭐** |
| `--sky-500` | `#0e7490` | Shadow tint colour, hover of primary |
| `--sky-600` | `#155e75` | Active/pressed primary |
| `--sky-900` | `#0c4a6e` | **Dark mode primary-foreground** |

#### Amber Yellow — Accent family
| Token | Hex | Usage |
|---|---|---|
| `--yellow-50` | `#fefce8` | Lightest accent background |
| `--yellow-100` | `#fef9c3` | Accent surface, In Progress badge bg |
| `--yellow-200` | `#fde68a` | Accent border |
| `--yellow-400` | `#fbbf24` | **Accent colour ⭐** (both modes) |
| `--yellow-500` | `#f59e0b` | Accent hover |
| `--yellow-700` | `#b45309` | **Accent foreground** (text on yellow bg) |

#### Slate — Neutral family
| Token | Hex | Usage |
|---|---|---|
| `--slate-50` | `#f8fafc` | **Light mode background** |
| `--slate-sky` | `#f0f8fc` | **Muted surface** (sky-tinted slate-50) |
| `--slate-200` | `#e2e8f0` | Neutral border |
| `--slate-sky-border` | `#e2f0f7` | **Primary border** (sky-tinted) |
| `--slate-400` | `#94a3b8` | Muted foreground, placeholders |
| `--slate-500` | `#64748b` | Secondary text |
| `--slate-600` | `#475569` | Body text secondary |
| `--slate-800` | `#1e293b` | **Light mode foreground ⭐** |
| `--slate-900` | `#0f172a` | **Dark mode background ⭐** |
| `--slate-950` | `#020617` | Dark mode deepest background |

#### Semantic Status
| Token | Hex | Role |
|---|---|---|
| `--green-100` | `#dcfce7` | Done badge background |
| `--green-400` | `#4ade80` | Dark mode success |
| `--green-500` | `#22c55e` | Success / Done |
| `--green-700` | `#15803d` | Done badge text |
| `--red-100` | `#fef2f2` | Destructive / Overdue background |
| `--red-400` | `#ef4444` | Destructive / Overdue |
| `--red-600` | `#dc2626` | Destructive hover |
| `--orange-500` | `#f97316` | Warning |
| `--purple-100` | `#f3e8ff` | Blocked / special badge bg |
| `--purple-500` | `#a855f7` | Blocked / special |

### 2.2 Semantic Token Map (shadcn/ui variables)

These are the variables you set in `globals.css`. They map to shadcn/ui's built-in token names.

| CSS Variable | Light Mode | Dark Mode | Semantic Role |
|---|---|---|---|
| `--background` | `#f8fafc` | `#0f172a` | Page background |
| `--foreground` | `#1e293b` | `#f1f5f9` | Primary text |
| `--card` | `#ffffff` | `#1e293b` | Card surface |
| `--card-foreground` | `#1e293b` | `#f1f5f9` | Text on cards |
| `--popover` | `#ffffff` | `#1e293b` | Popover/dropdown surface |
| `--popover-foreground` | `#1e293b` | `#f1f5f9` | Text in popovers |
| `--primary` | `#38a3c8` | `#7dd3fc` | Primary action colour |
| `--primary-foreground` | `#ffffff` | `#0c4a6e` | Text on primary |
| `--secondary` | `#f0f8fc` | `#164e63` | Secondary button/surface |
| `--secondary-foreground` | `#38a3c8` | `#7dd3fc` | Text on secondary |
| `--muted` | `#f0f8fc` | `#1e293b` | Muted backgrounds |
| `--muted-foreground` | `#94a3b8` | `#475569` | Muted/placeholder text |
| `--accent` | `#fef9c3` | `#451a03` | Accent surface (yellow) |
| `--accent-foreground` | `#b45309` | `#fbbf24` | Text on accent |
| `--destructive` | `#ef4444` | `#f87171` | Destructive actions |
| `--destructive-foreground` | `#ffffff` | `#1e293b` | Text on destructive |
| `--border` | `#e2f0f7` | `#334155` | Default border |
| `--input` | `#e2f0f7` | `#334155` | Input border |
| `--ring` | `#38a3c8` | `#7dd3fc` | Focus ring |
| `--radius` | `8px` | `8px` | Base border radius (md) |

### 2.3 Extended Semantic Tokens (custom, added to globals.css)

These extend shadcn/ui's defaults for TinyPM-specific needs.

| CSS Variable | Light Mode | Dark Mode | Used for |
|---|---|---|---|
| `--surface-raised` | `#ffffff` | `#1e293b` | Cards lifted above background |
| `--surface-sunken` | `#f0f8fc` | `#0f172a` | Inputs, code blocks, sidebar |
| `--border-strong` | `#bae6fd` | `#155e75` | Active/focused borders |
| `--text-tertiary` | `#94a3b8` | `#475569` | Timestamps, meta labels |
| `--shadow-color` | `14 116 144` | `0 0 0` | RGB for shadow tinting |
| `--status-todo-bg` | `#f0f8fc` | `#164e63` | To Do badge background |
| `--status-todo-fg` | `#38a3c8` | `#7dd3fc` | To Do badge text |
| `--status-todo-border` | `#bae6fd` | `#155e75` | To Do badge border |
| `--status-progress-bg` | `#fef9c3` | `#451a03` | In Progress badge background |
| `--status-progress-fg` | `#b45309` | `#fbbf24` | In Progress badge text |
| `--status-progress-border` | `#fde68a` | `#78350f` | In Progress badge border |
| `--status-done-bg` | `#dcfce7` | `#14532d` | Done badge background |
| `--status-done-fg` | `#15803d` | `#4ade80` | Done badge text |
| `--status-done-border` | `#86efac` | `#166534` | Done badge border |
| `--status-overdue-bg` | `#fef2f2` | `#450a0a` | Overdue badge background |
| `--status-overdue-fg` | `#dc2626` | `#f87171` | Overdue badge text |
| `--status-overdue-border` | `#fca5a5` | `#7f1d1d` | Overdue badge border |

---

## 3. Typography

### 3.1 Font Families

| Role | Family | Fallback | Where used |
|---|---|---|---|
| **Display / Headings** | Lora | Georgia, serif | Page titles, project names, section headings, modal titles |
| **UI / Body** | Inter | system-ui, sans-serif | All interface text: labels, buttons, body, meta |
| **Mono** | JetBrains Mono | ui-monospace, monospace | Task IDs, keyboard shortcuts, code in comments |

### 3.2 Type Scale

| Step | Size | Weight | Family | Line Height | Tailwind | Used for |
|---|---|---|---|---|---|---|
| **Display** | 32px | 700 | Lora | 1.2 | `text-4xl font-bold font-serif` | Page hero titles (rare) |
| **H1** | 24px | 600 | Lora | 1.3 | `text-2xl font-semibold font-serif` | Page titles, project name in header |
| **H2** | 18px | 600 | Lora | 1.4 | `text-lg font-semibold font-serif` | Section headings, view titles |
| **H3** | 15px | 600 | Inter | 1.4 | `text-base font-semibold` | Card titles, modal section heads |
| **Body** | 14px | 400 | Inter | 1.6 | `text-sm` | Task descriptions, comment body |
| **Body Medium** | 14px | 500 | Inter | 1.5 | `text-sm font-medium` | Task titles in list view |
| **Label** | 13px | 500 | Inter | 1.4 | `text-xs font-medium` | Nav items, form labels, tab labels |
| **Caption** | 11.5px | 400 | Inter | 1.4 | `text-xs` | Timestamps, meta, secondary hints |
| **Badge** | 11px | 600 | Inter | 1 | `text-xs font-semibold` | Status chips, tags |
| **Mono** | 12px | 400 | JetBrains Mono | 1.5 | `font-mono text-xs` | Task IDs, shortcuts |

### 3.3 Typography Rules

- **Lora is never used below 15px** — at small sizes, serif becomes hard to read on screen.
- **Letter spacing:** Headings use `tracking-tight` (-0.02em). Uppercase labels use `tracking-wider` (0.05em).
- **No bold body text** beyond `font-semibold` (600). Reserve `font-bold` (700) for Display only.
- **Colour on body text:** Default is `--foreground` (`#1e293b`). Secondary text uses `--muted-foreground` (`#94a3b8`).
- **Paragraph line height** is 1.6 for comfort. Single-line labels are 1.4.

---

## 4. Spacing Scale

All spacing is on a **4px base grid**. Use only Tailwind's built-in scale — never arbitrary values.

| Token | px | Tailwind | Primary use |
|---|---|---|---|
| `space-1` | 4px | `p-1 / m-1 / gap-1` | Icon internal padding, tight inline gaps |
| `space-2` | 8px | `p-2 / m-2 / gap-2` | Badge padding, chip gaps, avatar stack offset |
| `space-3` | 12px | `p-3 / m-3 / gap-3` | Small button padding, task row padding |
| `space-4` | 16px | `p-4 / m-4 / gap-4` | Default button padding, card inner gaps, form field spacing |
| `space-5` | 20px | `p-5 / m-5 / gap-5` | Default card padding, modal body padding |
| `space-6` | 24px | `p-6 / m-6 / gap-6` | Section spacing, page horizontal padding |
| `space-8` | 32px | `p-8 / m-8 / gap-8` | Between major page sections, page top padding |
| `space-12` | 48px | `p-12` | Page max-width gutters |

### Page Layout Dimensions

| Element | Value |
|---|---|
| Page max-width | `1280px` (`max-w-7xl`) |
| Page horizontal padding | `24px` (`px-6`) |
| Sidebar width | `200px` |
| Topbar height | `56px` |
| Task row min-height | `44px` |
| Kanban card min-height | `72px` |
| Modal max-width | `480px` (sm) · `640px` (md) |

---

## 5. Border Radius

The `--radius` CSS variable (set to `8px`) is shadcn/ui's base. All component radii are derived from it or use the Tailwind scale directly.

| Name | Value | Tailwind | Used for |
|---|---|---|---|
| **None** | `0px` | `rounded-none` | Full-width dividers, strips |
| **XS** | `4px` | `rounded-sm` | Badges, code chips, checkboxes, progress bars |
| **SM** | `6px` | `rounded` | Text inputs, selects, textareas, small buttons |
| **MD** ⭐ default | `8px` | `rounded-lg` | Buttons (default), dropdowns, toasts, Kanban cards |
| **LG** | `12px` | `rounded-xl` | Cards, project tiles, panels, popovers |
| **XL** | `16px` | `rounded-2xl` | Modal dialogs, sidebar drawers, sheet panels |
| **Full** | `9999px` | `rounded-full` | Avatars, status pills, tags, progress bars (outer) |

---

## 6. Elevation & Shadows

All shadows are **sky-tinted** using the RGB value `14 116 144` (sky-500) in light mode, and `0 0 0` in dark mode. This keeps the colour palette coherent — no cold grey box shadows.

| Level | Name | CSS `box-shadow` | Tailwind | Used for |
|---|---|---|---|---|
| **0** | Flat | `none` + `border: 1px solid var(--border)` | `shadow-none` | Task rows, table rows, nav items |
| **1** | Subtle | `0 1px 3px rgb(var(--shadow-color)/.06), 0 1px 2px rgb(var(--shadow-color)/.04)` | `shadow-sm` | Cards, project tiles, list items on hover |
| **2** | Raised | `0 4px 12px rgb(var(--shadow-color)/.08), 0 2px 4px rgb(var(--shadow-color)/.05)` | `shadow-md` | Dropdowns, popovers, date pickers, select menus |
| **3** | Floating | `0 8px 24px rgb(var(--shadow-color)/.12), 0 4px 8px rgb(var(--shadow-color)/.06)` | `shadow-lg` | Modals, drawers, toast notifications |

### Focus Ring
All interactive elements use a sky-tinted focus ring:
```css
outline: none;
box-shadow: 0 0 0 3px rgba(56, 163, 200, 0.20);
```
In dark mode: `rgba(125, 211, 252, 0.25)`.

---

## 7. Component Tokens

Quick reference for building each major component. All values are CSS variable references.

### Button

| Variant | Background | Text | Border | Hover bg |
|---|---|---|---|---|
| Primary | `--primary` | `--primary-foreground` | none | `#0e7490` |
| Secondary | `--secondary` | `--secondary-foreground` | `--border-strong` | `#e0f2fe` |
| Ghost | transparent | `--muted-foreground` | `--border` | `--muted` |
| Destructive | `--destructive` | `--destructive-foreground` | none | `#dc2626` |
| Accent | `--accent` | `--accent-foreground` | `--status-progress-border` | `#fde68a` |

Button sizes:

| Size | Font | Padding | Radius |
|---|---|---|---|
| Large | 15px / 600 | `10px 20px` | `rounded-lg` (9px) |
| Default | 13px / 600 | `8px 16px` | `rounded-lg` (8px) |
| Small | 11.5px / 600 | `5px 11px` | `rounded` (6px) |
| Icon | 15px | `0` · 34×34px | `rounded-lg` |

### Input / Textarea / Select

```
border:  1.5px solid var(--input)
radius:  6px (rounded)
padding: 8px 12px
font:    14px Inter 400
bg:      var(--card)
color:   var(--foreground)
focus:   border: var(--ring) + focus ring shadow
error:   border: var(--destructive) + error ring shadow
```

### Card

```
bg:       var(--card)
border:   1px solid var(--border)
radius:   12px (rounded-xl)
shadow:   Level 1 (shadow-sm)
padding:  20px (p-5)
hover:    Level 2 shadow (shadow-md)
```

### Badge / Status Chip

```
font:    11px Inter 600
padding: 3px 9px
radius:  9999px (rounded-full)
border:  1px solid (status-specific)
bg:      status-specific --status-*-bg
color:   status-specific --status-*-fg
```

### Avatar

| Size | Dimensions | Font | Radius |
|---|---|---|---|
| SM | 22×22px | 9px / 700 | full |
| Default | 28×28px | 11px / 700 | full |
| MD | 32×32px | 12px / 700 | full |
| LG | 36×36px | 13px / 700 | full |

Avatar colour assignment (deterministic by user initial):
- A → `#38a3c8` (sky) · B → `#a855f7` (purple) · C → `#22c55e` (green)
- D → `#f97316` (orange) · E → `#fbbf24` (yellow, dark text) · and so on
- When no initial is available: `--muted` background + `--muted-foreground` text

### Sidebar Navigation

```
width:           200px
bg:              var(--card)
border-right:    1px solid var(--border)
nav-item:        13px Inter 500 · padding: 8px 16px · radius: 7px (inside 8px margin)
nav-item.active: bg: var(--muted) · color: var(--primary) · font-weight: 600
nav-item:hover:  bg: var(--muted)
section-label:   10px Inter 700 · uppercase · tracking-wider · color: var(--muted-foreground)
```

### Kanban Board Columns

| Status | Column background | Header text | Count badge |
|---|---|---|---|
| To Do | `--muted` (`#f0f8fc`) | `--muted-foreground` | `--muted` / primary text |
| In Progress | `#fefce8` | `#b45309` | `#fde68a` / `#b45309` |
| Done | `#f0fdf4` | `#15803d` | `#bbf7d0` / `#15803d` |

Kanban card:
```
bg:      var(--card)
border:  1px solid var(--border)
radius:  8px (rounded-lg)
shadow:  Level 1
padding: 11px 12px
cursor:  grab (dragging: grabbing)
drag-overlay: Level 3 shadow + scale(1.02) transform
```

---

## 8. Task Status System

The status system is used across List view (badges), Board view (column tinting), My Tasks (inline chips), and email notifications.

| Status | Label | BG Token | FG Token | Border Token | Board column tint |
|---|---|---|---|---|---|
| `todo` | To Do | `--status-todo-bg` | `--status-todo-fg` | `--status-todo-border` | `--muted` |
| `in_progress` | In Progress | `--status-progress-bg` | `--status-progress-fg` | `--status-progress-border` | `#fefce8` |
| `done` | Done | `--status-done-bg` | `--status-done-fg` | `--status-done-border` | `#f0fdf4` |
| `overdue` (derived) | Overdue | `--status-overdue-bg` | `--status-overdue-fg` | `--status-overdue-border` | — |

> `overdue` is not a DB status — it is a derived display state: `status = todo \| in_progress AND due_date < today`.

---

## 9. Dark Mode

TinyPM uses Tailwind's `class` dark mode strategy. The `.dark` class is toggled on `<html>` by next-themes.

### Key Dark Mode Decisions

| Element | Light | Dark | Rationale |
|---|---|---|---|
| Page bg | `#f8fafc` (warm white) | `#0f172a` (midnight) | Midnight slate, not pure black — reduces eye strain |
| Card bg | `#ffffff` | `#1e293b` | Cards lift one step above the dark bg |
| Sidebar bg | `#ffffff` | `#0f172a` | Sidebar merges with bg — less chrome |
| Primary | `#38a3c8` | `#7dd3fc` | Lighter sky on dark bg maintains contrast ratio |
| Accent | `#fef9c3` bg / `#b45309` text | `#451a03` bg / `#fbbf24` text | Warm amber works on both modes |
| Border | `#e2f0f7` | `#334155` | Both are subtle — neither dominates |
| Shadow | Sky-tinted RGB | Pure black RGB | Sky tint would be invisible on dark canvas |
| Focus ring | `rgba(56,163,200,.20)` | `rgba(125,211,252,.25)` | Slightly stronger alpha on dark for visibility |

### next-themes Setup

```tsx
// app/layout.tsx
import { ThemeProvider } from 'next-themes'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

---

## 10. globals.css — Full Implementation

Paste this into `frontend/app/globals.css`. This is the complete shadcn/ui-compatible CSS variable definition with all TinyPM tokens.

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

/* ─────────────────────────────────────────────
   TINYPM — Clear Sky Design System
   shadcn/ui CSS variable tokens
───────────────────────────────────────────── */

@layer base {
  :root {
    /* ── Core shadcn/ui tokens ── */
    --background:            222.2 84% 98%;   /* #f8fafc */
    --foreground:            215 28% 17%;      /* #1e293b */

    --card:                  0 0% 100%;        /* #ffffff */
    --card-foreground:       215 28% 17%;      /* #1e293b */

    --popover:               0 0% 100%;
    --popover-foreground:    215 28% 17%;

    --primary:               199 57% 50%;      /* #38a3c8 */
    --primary-foreground:    0 0% 100%;        /* #ffffff */

    --secondary:             199 57% 96%;      /* #f0f8fc */
    --secondary-foreground:  199 57% 50%;      /* #38a3c8 */

    --muted:                 199 57% 96%;      /* #f0f8fc */
    --muted-foreground:      215 16% 47%;      /* #94a3b8 — WCAG AA on white */

    --accent:                55 97% 88%;       /* #fef9c3 */
    --accent-foreground:     32 81% 35%;       /* #b45309 */

    --destructive:           0 84% 60%;        /* #ef4444 */
    --destructive-foreground: 0 0% 100%;

    --border:                199 57% 91%;      /* #e2f0f7 */
    --input:                 199 57% 91%;      /* #e2f0f7 */
    --ring:                  199 57% 50%;      /* #38a3c8 */

    --radius:                0.5rem;           /* 8px — base radius */

    /* ── Extended TinyPM tokens ── */
    --surface-raised:        0 0% 100%;
    --surface-sunken:        199 57% 96%;      /* #f0f8fc */
    --border-strong:         199 79% 81%;      /* #bae6fd */
    --text-tertiary:         215 16% 47%;      /* #94a3b8 */

    /* Shadow tint — sky-500 in RGB for use in rgba() */
    --shadow-color:          14 116 144;       /* rgb(14 116 144) */

    /* ── Task status tokens ── */
    --status-todo-bg:        199 57% 96%;      /* #f0f8fc */
    --status-todo-fg:        199 57% 50%;      /* #38a3c8 */
    --status-todo-border:    199 79% 81%;      /* #bae6fd */

    --status-progress-bg:    55 97% 88%;       /* #fef9c3 */
    --status-progress-fg:    32 81% 35%;       /* #b45309 */
    --status-progress-border: 45 96% 77%;      /* #fde68a */

    --status-done-bg:        141 79% 93%;      /* #dcfce7 */
    --status-done-fg:        142 72% 29%;      /* #15803d */
    --status-done-border:    142 77% 73%;      /* #86efac */

    --status-overdue-bg:     0 86% 97%;        /* #fef2f2 */
    --status-overdue-fg:     0 72% 51%;        /* #dc2626 */
    --status-overdue-border: 0 94% 82%;        /* #fca5a5 */

    /* ── Sidebar ── */
    --sidebar:               0 0% 100%;
    --sidebar-foreground:    215 28% 17%;
    --sidebar-accent:        199 57% 96%;
    --sidebar-accent-foreground: 199 57% 50%;
    --sidebar-border:        199 57% 91%;
    --sidebar-ring:          199 57% 50%;
  }

  .dark {
    /* ── Core shadcn/ui tokens — dark ── */
    --background:            222 47% 7%;       /* #0f172a */
    --foreground:            213 31% 95%;      /* #f1f5f9 */

    --card:                  215 28% 17%;      /* #1e293b */
    --card-foreground:       213 31% 95%;      /* #f1f5f9 */

    --popover:               215 28% 17%;
    --popover-foreground:    213 31% 95%;

    --primary:               199 95% 74%;      /* #7dd3fc */
    --primary-foreground:    199 100% 24%;     /* #0c4a6e */

    --secondary:             199 70% 24%;      /* #164e63 */
    --secondary-foreground:  199 95% 74%;      /* #7dd3fc */

    --muted:                 215 28% 17%;      /* #1e293b */
    --muted-foreground:      215 16% 47%;      /* #475569 */

    --accent:                20 100% 16%;      /* #451a03 */
    --accent-foreground:     45 93% 58%;       /* #fbbf24 */

    --destructive:           0 74% 72%;        /* #f87171 */
    --destructive-foreground: 215 28% 17%;

    --border:                215 25% 27%;      /* #334155 */
    --input:                 215 25% 27%;
    --ring:                  199 95% 74%;      /* #7dd3fc */

    /* ── Extended TinyPM tokens — dark ── */
    --surface-raised:        215 28% 17%;      /* #1e293b */
    --surface-sunken:        222 47% 7%;       /* #0f172a */
    --border-strong:         199 70% 28%;      /* #155e75 */
    --text-tertiary:         215 16% 47%;      /* #475569 */

    /* Shadow tint — pure black on dark canvas */
    --shadow-color:          0 0 0;

    /* ── Task status tokens — dark ── */
    --status-todo-bg:        199 70% 24%;      /* #164e63 */
    --status-todo-fg:        199 95% 74%;      /* #7dd3fc */
    --status-todo-border:    199 70% 28%;      /* #155e75 */

    --status-progress-bg:    20 100% 16%;      /* #451a03 */
    --status-progress-fg:    45 93% 58%;       /* #fbbf24 */
    --status-progress-border: 32 91% 26%;      /* #78350f */

    --status-done-bg:        142 76% 20%;      /* #14532d */
    --status-done-fg:        142 71% 45%;      /* #4ade80 */
    --status-done-border:    142 72% 29%;      /* #166534 */

    --status-overdue-bg:     0 91% 17%;        /* #450a0a */
    --status-overdue-fg:     0 91% 71%;        /* #f87171 */
    --status-overdue-border: 0 63% 31%;        /* #7f1d1d */

    /* ── Sidebar — dark ── */
    --sidebar:               222 47% 7%;       /* #0f172a — merges with bg */
    --sidebar-foreground:    213 31% 95%;
    --sidebar-accent:        215 28% 17%;
    --sidebar-accent-foreground: 199 95% 74%;
    --sidebar-border:        215 25% 27%;
    --sidebar-ring:          199 95% 74%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Serif heading utility */
  .font-serif {
    font-family: var(--font-lora), Georgia, serif;
  }

  /* Smooth theme transitions */
  *,
  *::before,
  *::after {
    transition-property: background-color, border-color;
    transition-duration: 150ms;
    transition-timing-function: ease;
  }

  /* Scrollbar — light */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 99px; }
  ::-webkit-scrollbar-thumb:hover { background: hsl(var(--muted-foreground)); }

  /* Focus visible ring */
  :focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px hsl(var(--ring) / 0.20);
  }
}

/* ── Custom shadow utilities ── */
@layer utilities {
  .shadow-sky-sm {
    box-shadow: 0 1px 3px rgb(var(--shadow-color) / 0.06),
                0 1px 2px rgb(var(--shadow-color) / 0.04);
  }
  .shadow-sky-md {
    box-shadow: 0 4px 12px rgb(var(--shadow-color) / 0.08),
                0 2px 4px  rgb(var(--shadow-color) / 0.05);
  }
  .shadow-sky-lg {
    box-shadow: 0 8px 24px rgb(var(--shadow-color) / 0.12),
                0 4px 8px  rgb(var(--shadow-color) / 0.06);
  }
  .ring-sky {
    box-shadow: 0 0 0 3px hsl(var(--ring) / 0.20);
  }

  /* Status badge utilities */
  .badge-todo     { background: hsl(var(--status-todo-bg));      color: hsl(var(--status-todo-fg));      border: 1px solid hsl(var(--status-todo-border)); }
  .badge-progress { background: hsl(var(--status-progress-bg));  color: hsl(var(--status-progress-fg));  border: 1px solid hsl(var(--status-progress-border)); }
  .badge-done     { background: hsl(var(--status-done-bg));      color: hsl(var(--status-done-fg));      border: 1px solid hsl(var(--status-done-border)); }
  .badge-overdue  { background: hsl(var(--status-overdue-bg));   color: hsl(var(--status-overdue-fg));   border: 1px solid hsl(var(--status-overdue-border)); }
}
```

---

## 11. Tailwind Config Extensions

Add to `tailwind.config.ts` to expose custom tokens as Tailwind utilities.

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-lora)', 'Georgia', 'serif'],
        mono:  ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Re-expose CSS vars as Tailwind colours for arbitrary use
        sky: {
          50:  '#e0f2fe',
          100: '#bae6fd',
          200: '#7dd3fc',
          300: '#38bdf8',
          400: '#38a3c8',   // primary
          500: '#0e7490',
          600: '#155e75',
          900: '#0c4a6e',
        },
        amber: {
          50:  '#fefce8',
          100: '#fef9c3',
          200: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
          700: '#b45309',
        },
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        DEFAULT: '8px',
        'lg': '12px',   // cards
        'xl': '16px',   // modals
      },
      boxShadow: {
        'sky-sm': '0 1px 3px rgb(14 116 144 / 0.06), 0 1px 2px rgb(14 116 144 / 0.04)',
        'sky-md': '0 4px 12px rgb(14 116 144 / 0.08), 0 2px 4px rgb(14 116 144 / 0.05)',
        'sky-lg': '0 8px 24px rgb(14 116 144 / 0.12), 0 4px 8px rgb(14 116 144 / 0.06)',
      },
      maxWidth: {
        'page': '1280px',
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 12. Font Setup (next/font)

```ts
// app/layout.tsx
import { Inter } from 'next/font/google'
import { Lora } from 'next/font/google'
import { JetBrains_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
```

---

## 13. shadcn/ui Initialisation

Run once to bootstrap shadcn/ui with the correct base settings.

```bash
# From frontend/
pnpm dlx shadcn@latest init
```

When prompted, choose:

```
Which style would you like to use? › Default
Which color would you like to use as the base color? › Slate
Would you like to use CSS variables for theming? › Yes
```

Then **replace the generated `globals.css`** content with the full CSS from Section 10.

### Components to install for v1.0

```bash
pnpm dlx shadcn@latest add \
  button card badge input textarea select \
  checkbox switch avatar \
  dialog sheet popover dropdown-menu \
  table tabs separator \
  toast sonner \
  form label \
  skeleton tooltip \
  command scroll-area
```

---

## 14. Component Usage Guidelines

### When to use each Button variant

| Variant | Use for | Max per view |
|---|---|---|
| Primary | The single most important action on a page (Create task, Save changes) | 1–2 |
| Secondary | Supporting actions (View archived, Filter) | Any |
| Ghost | Tertiary or destructive-adjacent (Cancel, Clear) | Any |
| Destructive | Permanent deletions only — always behind a confirmation dialog | 1 |
| Accent | Upsell / upgrade CTAs only | 1 |

### When to use Lora (serif)

✅ Use Lora for: page titles, project names (in headers and cards), modal titles, section headings (H1/H2), empty state headlines.

❌ Do not use Lora for: button text, form labels, table headers, badge text, nav items, toast messages, body paragraphs in comments, any text below 15px.

### Badge size guidance

- Use **standard badges** (11px, `rounded-full`) for status in list views and Kanban cards.
- Use **dot badges** (7px dot + label) in sidebar counters and project list metadata.
- Never combine more than 2 badges on a single task row — pick the most important status.

### Kanban column tinting

The In Progress column uses a **warm amber tint** (`#fefce8` bg, amber border). This is the only place where the surface colour departs from sky-blue — it creates a visual "work in motion" signal without being distracting.

### Dark mode testing checklist

Before shipping any new component, verify all four states in dark mode:
- [ ] Default state readable (contrast ≥ 4.5:1 for text)
- [ ] Hover/active state visible
- [ ] Focus ring visible
- [ ] Disabled state appropriately muted (opacity 40%)

---

*— End of Design System Document —*
