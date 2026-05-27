# TinyPM Project Instructions

## Design System

Always use the project design system located at `design-system/project/` when building any user interface.

- **Primary design file:** `design-system/project/Tiny PM.html` — read this in full before implementing any UI
- **Supporting files:**
  - `design-system/project/shared.jsx` — shared components
  - `design-system/project/screens.jsx` — screen definitions
  - `design-system/project/chrome.jsx` — app shell / chrome
  - `design-system/project/task-drawer.jsx` — task drawer component
  - `design-system/project/styles.css` — design tokens, colours, typography, spacing
  - `design-system/project/data.js` — sample/mock data shapes
- All UI must be **pixel-perfect** to the design prototype — match colours, layout, spacing, and typography exactly
- Implement in React/Next.js (do not copy the prototype's internal HTML/JS structure); recreate the visual output using shadcn/ui components with the light theme
- Before implementing any new screen or component, read the relevant section of the design files first

## Memory & Knowledge Management

Always use **Obsidian** as your memory system for this project.

- **Vault path:** `/Users/fiqriismail/Documents/Vaults/TinyPM`
- **Vault name:** `Tiny PM`
- Use the `obsidian-cli` skill when interacting with the vault.

### Stories

- Track all features and tasks as **Stories** in the Obsidian vault.
- After completing any task or feature, **update the corresponding story** to reflect the completion status, outcomes, and any relevant notes.
- Sotry instructions are at the root /Stories/Stories.md

### Daily Notes

- After each task is completed, **add a Daily Note** in Obsidian summarising what was done.
- Daily notes should include: what was completed, any decisions made, and next steps if applicable.
