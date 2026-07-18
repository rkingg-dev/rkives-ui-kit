---
name: rkives-ui-kit
description: Use when installing, adapting, or extending rkives ui kit components in a dashboard app, especially when preserving compact spacing, neutral surfaces, orange actions, and reusable product-screen examples.
---

# rkives ui kit

Use this skill to copy or adapt the kit into another React/Next.js dashboard repo.

## Start Here

1. Read `README.md` for install options and required packages.
2. Read `CODEBASE.md` for project structure, design tokens, routes, and conventions.
3. Inspect `/components/[component]` examples before changing or copying a component. Use `/dashboard/components/[component]` only when you need to verify the dual-sidebar shell.

## Installation Pattern

Copy these pieces into the target repo:

- `components/ui/`
- optionally expose copied primitives as `components/rk-ui/` for imports like `@/components/rk-ui/card`
- `components/dashboard/` when the target needs the dashboard shell, sidebars, or command search
- `lib/utils.ts`
- theme tokens and animation keyframes from `app/globals.css`
- relevant page examples from `app/dashboard/`

Install the dependencies used by the copied components. Common packages include Radix UI primitives, `cmdk`, `sonner`, `recharts`, `react-day-picker`, `lucide-react`, `clsx`, and `tailwind-merge`.

## Visual Rules

- Product name is `rkives ui kit`.
- Recommended app import namespace is `@/components/rk-ui/...`.
- Do not mention competitor or inspiration names in visible app copy.
- Primary actions use orange. Avoid orange as a page background.
- Keep components compact: 13px body controls, 10-11px mono metadata headings, 6-8px radius, subtle borders.
- Use `font-mono` for IDs, invoice numbers, times, dates, amounts, percentages, codes, and technical labels.
- Keep borders subtle in both themes: use tokenized borders, not pure white/black outlines.
- Dashboard content should be horizontally centered with max-width constraints on wide screens.

## Interaction Rules

- If a sample has a close/remove/copy/filter/sort button, it must perform the action in the sample.
- Dialogs use modal behavior with fade in/out, fixed header/footer, and scrollable body for long forms.
- Data tables should include search, filter, sort, view toggle, row actions, and pagination when demonstrating full use.
- Toasts should be dismissible.
- Upload samples should include limits, queue state, progress, and remove actions.

## Verification

After changes, run:

```bash
npm run build
```

Then visually check `/`, `/components`, `/components/data-table`, `/dashboard`, and `/dashboard/components/data-table`.
