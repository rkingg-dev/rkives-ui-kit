# rkives UI Kit

> A collection of reusable React components built with Tailwind CSS. Copy, paste, and build faster.

## Brand Identity
- **Colors:**
  - Accent: `#EA580C` (warm orange) / `#F97316` (dark mode)
  - Background: off-white (`#FAFAF9`), dark mode: near-black (`#0C0A09`)
  - Foreground: off-black (`#1C1917`), dark mode: off-white (`#FAFAF9`)
  - Border system: `--border` → `--border-strong` → `--border-stronger`
- **Fonts:** Space Grotesk (headings) + DM Sans (body)
- **Compact UI:** All components use compact sizing (26px default height, text-xs)

## Page Structure
- `/` — Homepage
- `/components` — Full component documentation with code snippets
- `/dashboard` — Sample dashboard using components

## All Components (40+)

All components use the same styling system:
- `cn()` utility for class merging
- CSS variables for theming
- `forwardRef` pattern
- TypeScript with full prop types

### Layout
| Component | File | Notes |
|-----------|------|-------|
| Card | `@/components/ui/card` | Composable: Header, Title, Description, Content, Footer |
| Separator | `@/components/ui/separator` | Horizontal/vertical (Radix) |
| Scroll Area | `@/components/ui/scroll-area` | Custom scrollable containers (Radix) |
| Empty State | `@/components/ui/empty-state` | No-data placeholder with icon, title, description, action slot |

### Forms
| Component | File | Notes |
|-----------|------|-------|
| Button | `@/components/ui/button` | 5 variants × 2 sizes, `buttonVariants()` utility exported |
| Input | `@/components/ui/input` | 2 sizes (`sm`/`default`), `error` prop for validation |
| Input Group | `@/components/ui/input-group` | Flex container for Input + Button/addon |
| Textarea | `@/components/ui/textarea` | Standard textarea with rkives styling |
| Label | `@/components/ui/label` | Form labels (Radix) |
| Checkbox | `@/components/ui/checkbox` | Checkbox with Check icon (Radix) |
| Radio Group | `@/components/ui/radio-group` | Radio button group with Circle indicator (Radix) |
| Switch | `@/components/ui/switch` | Toggle switch (Radix) |
| Select | `@/components/ui/select` | Dropdown with trigger/content/items (Radix) |
| Slider | `@/components/ui/slider` | Range slider with track/thumb (Radix) |
| Breadcrumb | `@/components/ui/breadcrumb` | Navigation breadcrumb with links and ChevronRight separator |
| Rating | `@/components/ui/rating` | Star rating with hover preview, readonly mode, click-to-rate |

### Interactive
| Component | File | Notes |
|-----------|------|-------|
| Context Menu | `@/components/ui/context-menu` | Right-click context menus with items, checkboxes, radio items, submenus (Radix) |
| Hover Card | `@/components/ui/hover-card` | Rich hover preview panels anchored to trigger (Radix) |
| Stepper | `@/components/ui/stepper` | Multi-step progress indicator with labels, descriptions, completed/active/pending states |

### Overlay
| Component | File | Notes |
|-----------|------|-------|
| Dialog | `@/components/ui/dialog` | Modal with overlay, header, footer, close (Radix) |
| Alert Dialog | `@/components/ui/alert-dialog` | Confirmation modal with cancel/action (Radix) |
| Sheet | `@/components/ui/sheet` | Slide-out panel (top/bottom/left/right) (Radix Dialog) |
| Dropdown Menu | `@/components/ui/dropdown-menu` | Full dropdown with items, checkboxes, submenus (Radix) |
| Popover | `@/components/ui/popover` | Floating content panel (Radix) |
| Tooltip | `@/components/ui/tooltip` | Hover tooltip (Radix) |
| Command | `@/components/ui/command` | ⌘K command palette with search (cmdk) |

### Data
| Component | File | Notes |
|-----------|------|-------|
| Badge | `@/components/ui/badge` | 6 variants × 2 sizes |
| Table | `@/components/ui/table` | Semantic HTML: Table, Header, Body, Row, Head, Cell, Caption |
| Data Table | `@/components/ui/data-table` | Generic TanStack Table wrapper with sorting |
| Progress | `@/components/ui/progress` | Progress bar (Radix) |
| Skeleton | `@/components/ui/skeleton` | Animated loading placeholder |
| Timeline | `@/components/ui/timeline` | Vertical timeline with dots, lines, titles, descriptions, timestamps |

### Navigation
| Component | File | Notes |
|-----------|------|-------|
| Accordion | `@/components/ui/accordion` | Expandable items with chevron animation (Radix) |
| Tabs | `@/components/ui/tabs` | Tab list/trigger/content (Radix) |
| Toggle | `@/components/ui/toggle` | On/off state button, 3 sizes, 2 variants (Radix) |

### Display
| Component | File | Notes |
|-----------|------|-------|
| Alert | `@/components/ui/alert` | Info/error messages, 2 variants (default/destructive) |
| Avatar | `@/components/ui/avatar` | Image + fallback initials (Radix) |
| Calendar | `@/components/ui/calendar` | Date picker (react-day-picker v8) |
| Toast | `@/components/ui/toast` | Sonner Toaster wrapper with rkives theming |

### Collapsible (`@/components/ui/collapsible`)
Bare Radix re-export — no default styling. Apply styles at usage site.

## Blocks (`@/components/blocks/`)

Higher-level composed components built on top of the UI primitives.

### Auth
| Block | File | Notes |
|-------|------|-------|
| LoginForm | `@/components/blocks/login-form` | Email/password sign-in card with forgot password link |
| SignUpForm | `@/components/blocks/sign-up-form` | Registration card with password confirmation |
| ForgotPasswordForm | `@/components/blocks/forgot-password-form` | Email input with success state |
| UpdatePasswordForm | `@/components/blocks/update-password-form` | New password + confirm |
| SocialAuthButtons | `@/components/blocks/social-auth-buttons` | GitHub, Google, X login buttons |

### Realtime
| Block | File | Notes |
|-------|------|-------|
| Realtime Chat | `@/components/blocks/realtime-chat` | Chat message UI with auto-scroll |
| Realtime Cursor | `@/components/blocks/realtime-cursor` | Collaborative cursor sharing UI |
| Avatar Stack | `@/components/blocks/avatar-stack` | Overlapping presence avatars with +N overflow |

### Data & Files
| Block | File | Notes |
|-------|------|-------|
| Infinite List | `@/components/blocks/infinite-list` | Infinite scroll with IntersectionObserver |
| Dropzone | `@/components/blocks/dropzone` | Drag-and-drop file upload (react-dropzone) |
| Current User Avatar | `@/components/blocks/current-user-avatar` | Auth-connected avatar with fallback |
| File Manager | `@/components/blocks/file-manager` | File browser with grid/list views, search, upload, download, delete |

### Marketing & Content
| Block | File | Notes |
|-------|------|-------|
| Pricing Table | `@/components/blocks/pricing-table` | Tiered pricing cards with features, CTAs, highlighted tier |
| Testimonial Card | `@/components/blocks/testimonial-card` | Quote card with avatar, author info, optional star rating |
| Stats Row | `@/components/blocks/stats-row` | Metric cards with labels, values, trend indicators |
| Newsletter Signup | `@/components/blocks/newsletter-signup` | Email capture card with loading/success states |

### Errors
| Block | File | Notes |
|-------|------|-------|
| Error Page | `@/components/blocks/error-page` | 404/403/500 error card with icon, title, description, action buttons |

## Key Pattern: All components use `cn()` and `forwardRef`

```tsx
// Standard pattern for every component
const Component = React.forwardRef<HTMLElement, ComponentProps>(
  ({ className, ...props }, ref) => (
    <PrimitiveElement
      ref={ref}
      className={cn("base-styles", className)}
      {...props}
    />
  )
)
Component.displayName = "Component"
```

## Utilities

### cn() (`@/lib/utils.ts`)
Tailwind class merging utility. Uses `clsx` + `tailwind-merge`.

```tsx
import { cn } from "@/lib/utils"

cn("px-4 py-2", "px-6") // → "px-6 py-2"
```

## Installation
Users copy component files directly into their project. Requirements:
- `clsx` and `tailwind-merge` in dependencies
- `cn()` utility from `@/lib/utils.ts`
- Tailwind CSS v4 project

## Theming
- Dark mode via `data-theme="dark"` attribute on `<html>`
- `ThemeProvider` component with localStorage persistence
- `ThemeToggle` component for light/dark switch
- CSS variables in `:root` and `[data-theme="dark"]`
- Tailwind dark variant configured for `data-theme` selector

## Site Map
- **Homepage** (`/`) — Hero, how it works, links to Components and Dashboard
- **Components** (`/components`) — Full docs with live previews, code snippets, copy button
- **Dashboard** (`/dashboard`) — Sample dashboard with stats cards, search, table, badges
