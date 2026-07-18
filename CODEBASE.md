# rkives ui kit Codebase Guide

## Overview

`rkives ui kit` is a reusable dashboard UI kit built with Next.js App Router, React, TypeScript, Tailwind CSS v4, Radix UI primitives, lucide icons, and compact dashboard examples.

The repo serves three jobs:

- reference implementation for the visual system
- live dashboard and component showcase
- portable source for installing the components into another repo

Do not use visible copy that mentions external inspiration brands. The kit should stand alone as a general dashboard system.

## Structure

```txt
app/
├── page.tsx                         # Homepage, install flow, skill section
├── components/                      # Public component index
├── dashboard/
│   ├── layout.tsx                   # Dashboard shell
│   ├── page.tsx                     # Overview sample
│   ├── analytics/page.tsx
│   ├── ecommerce/page.tsx
│   ├── inbox/page.tsx
│   ├── kanban/page.tsx
│   ├── login/page.tsx
│   ├── profile/page.tsx
│   ├── register/page.tsx
│   ├── settings/page.tsx
│   └── components/
│       ├── page.tsx                 # Dashboard component index
│       └── [component]/page.tsx     # Interactive component examples
├── globals.css                      # Tokens, theme, Tailwind v4, keyframes
└── layout.tsx                       # Root providers

components/
├── ui/                              # Source reusable primitives
├── rk-ui/                           # Recommended install namespace in target apps
├── dashboard/                       # Dashboard shell, sidebar, topbar, command menu
├── blocks/                          # Larger reusable feature blocks
├── header.tsx                       # Public nav
├── theme-provider.tsx
├── theme-toggle.tsx
├── component-sidebar.tsx
└── components-nav.tsx

skills/
└── rkives-ui-kit/SKILL.md           # Portable AI-agent skill
```

## Design System

### Themes

Theme tokens live in `app/globals.css`.

- Dark mode uses neutral near-black surfaces.
- Light mode uses soft neutral backgrounds and readable muted text.
- Borders use `--border`, `--border-control`, `--border-strong`, and `--border-stronger`.
- Avoid pure white outlines in dark mode and pure black outlines in light mode.

### Accent

Orange is the primary action color. Use it for:

- primary buttons
- checked switches/checkboxes/radios
- active pagination
- chart accents
- focused product actions

Avoid using orange as a broad section background.

### Typography

- Body and headings: Inter
- Code and metadata: Source Code Pro / mono token
- Controls and labels: 13px rhythm
- Sidebar items: compact 13px rows
- Table headings and section labels: 10-11px mono uppercase with restrained tracking
- IDs, invoice numbers, codes, dates, times, percentages, amounts: `font-mono`

## Dashboard Layout

The dashboard is the primary experience. Public nav is hidden under `/dashboard`.

The shell includes:

- fixed left sidebar
- topbar with command search and icon controls
- optional extended sidebar on component routes
- main content with centered max-width containers where appropriate
- back-to-home action at the bottom of the sidebar

Component showcase pages live under `/components/[component]`. The same examples are re-exported under `/dashboard/components/[component]` to demonstrate the dual-sidebar dashboard shell.

## Component Showcase Rules

Examples should behave like product UI, not static screenshots.

- Data table: search, status filter, sort, grid/list toggle, row actions, pagination.
- Dialog: trigger-first, fade in/out, fixed header/footer, scrollable body for long forms.
- Sheet: side drawer with fixed header/footer and scrollable body.
- Dropdown/popover: include different side/align examples.
- Tooltip: hover/focus should show content.
- Toast: dismissible and position examples.
- File upload: dropzone, limit text, queue rows, progress, remove action.
- Tags input: chips with remove action and keyboard add/delete.
- Code containers: copy button.

## Installability

To use this kit in another repo, copy:

```txt
components/ui/
components/rk-ui/ if exposing the kit under the recommended namespace
components/dashboard/
lib/utils.ts
app/globals.css token sections
skills/rkives-ui-kit/SKILL.md
```

Then install only the dependencies required by the copied files. Common packages:

- Radix UI primitives
- `cmdk`
- `sonner`
- `recharts`
- `react-day-picker`
- `lucide-react`
- `clsx`
- `tailwind-merge`

For AI-assisted installs, copy `skills/rkives-ui-kit/` into the agent skill directory and ask the agent to use `rkives-ui-kit`.

## Current Important Files

- `components/ui/button.tsx`: button sizes and variants
- `components/rk-ui/*`: recommended public import namespace when copied to another app
- `components/ui/badge.tsx`: readable status labels
- `components/ui/dialog.tsx`: modal behavior
- `components/ui/dropdown-menu.tsx`: anchored menu styling
- `components/ui/popover.tsx`: anchored floating panel styling
- `components/dashboard/dashboard-command-menu.tsx`: Cmd K search
- `app/components/[component]/page.tsx`: canonical interactive examples
- `app/dashboard/components/[component]/page.tsx`: dashboard-shell re-export of the canonical examples
- `app/page.tsx`: homepage and install/skill story
- `app/components/page.tsx`: public component index

## Verification

Run:

```bash
npm run build
```

Then inspect:

- `/`
- `/components`
- `/dashboard`
- `/components/data-table`
- `/dashboard/components/data-table`
- `/dashboard/components/dialog`
- `/dashboard/components/multi-file-upload`

Check both dark and light themes for contrast, subtle borders, working controls, and no stale product-name or inspiration-name copy.
