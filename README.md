# rkives ui kit

> I built this collection of copy-paste React components for my own dashboard projects. Sharing it publicly in case it's useful to you too.

A compact Supabase-style dashboard component library built with **Next.js 16**, **Tailwind CSS v4**, **Radix UI**, and **Lucide icons**. 55+ components, 17 pre-built blocks, dark/light themes, and a full dashboard demo.

## Quick start

```bash
npx shadcn@latest add https://rkives.rkingg.com/r/button
```

Or clone and explore:

```bash
git clone https://github.com/your-username/rkives-ui-kit.git
cd rkives-ui-kit
npm install
npm run dev
```

## Using in another project

Every component is designed to be **copy-pasted** into your own Next.js project. The shadcn registry auto-installs dependencies:

```bash
npx shadcn@latest add https://rkives.rkingg.com/r/switch
npx shadcn@latest add https://rkives.rkingg.com/r/select
npx shadcn@latest add https://rkives.rkingg.com/r/dialog
```

Or manually copy from `components/ui/` and install:

```bash
npm install clsx tailwind-merge lucide-react
npm install @radix-ui/react-switch @radix-ui/react-select @radix-ui/react-dialog
```

All styling uses CSS variables — override `--accent`, `--border`, `--background`, etc. in your `globals.css` to match your brand.

## What's inside

- **55+ UI components** — button, input, select, dialog, dropdown, table, tabs, switch, calendar, charts, and more
- **17 pre-built blocks** — pricing tables, login forms, file managers, chat, kanban, and more
- **Full dashboard demo** — overview, analytics, inbox, ecommerce, kanban, calendar, notifications, settings, profile, auth
- **Dark/light themes** — CSS variable-based, toggle with one click
- **CSS variable theming** — change colors globally without touching components

## Local development

```bash
npm run dev     # http://localhost:3000
npm run build
npm run typecheck
```

## Routes

| Route | What's there |
|---|---|
| `/` | Homepage + quick start guide |
| `/components/components` | All 55+ components with search |
| `/components/blocks` | All 17 pre-built blocks with search |
| `/dashboard` | Full dashboard demo |

## Design

- Orange accent (`#F97316` / `#EA580C`)
- Off-black background, subtle border system
- Inter + JetBrains Mono
- Compact sizing (h-7 buttons, 13px text)

## License

MIT — use it, fork it, remix it. Built for myself, shared with you.

## Contact

- [rkingg.com](https://rkingg.com)
- `hello@rkingg.com`
