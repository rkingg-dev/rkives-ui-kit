# rkives UI Kit

> A personal collection of copy-paste React components for building dashboard interfaces. Built for myself, shared publicly.

## Brand Identity
- **Personality:** Modern, developer-friendly, approachable
- **Colors:**
  - Background: `#FAFAF9` (off-white) / `#000000` (dark)
  - Foreground: `#1C1917` (off-black) / `#EEEEEE` (dark)
  - Accent: `#EA580C` (warm orange) / `#F97316` (dark)
  - Border system: `border` → `border-strong` → `border-stronger` (Supabase-style)
- **Fonts:** Inter (body + headings) + JetBrains Mono (code)

## Pages
- **Homepage** (`/`) — Quick start guide + personal intro with component and block cards. Installation instructions on the page.
- **Components** (`/components`) — Redirects to `/components/components`
- **Registry API** (`/r/[component]`) — Serves component files for `npx shadcn@latest add`
- **Dashboard** (`/dashboard`) — Full Supabase-style dashboard demo
  - `/dashboard` — Overview with metric cards, bar chart, recent activity
  - `/dashboard/inbox` — Message management with search and filtering
  - `/dashboard/analytics` — Analytics dashboard with charts and top pages table
  - `/dashboard/settings` — Multi-tab settings (General, Notifications, Security, Appearance)
   - `/dashboard/ecommerce` — Products table with DataTable component
   - `/dashboard/orders` — Order management with search, status filters, metric cards
   - `/dashboard/products` — Product inventory table with search and status filters
   - `/dashboard/customers` — Customer list with avatar, status, order history
   - `/dashboard/chat` — AI chat assistant demo with suggestion chips and quick actions
   - `/dashboard/kanban` — Kanban board with drag-and-drop columns
  - `/dashboard/calendar` — Monthly calendar view with event dots
  - `/dashboard/notifications` — Notification center with read/unread, filters, mark all read
  - `/dashboard/profile` — User profile with personal info and account overview
  - `/dashboard/login` — Sign-in page (centered card layout)
  - `/dashboard/register` — Registration page (centered card layout)
- **404** (`not-found.tsx`) — Error page with code, title, description, and action buttons

### Auth Blocks
- **LoginForm** — `components/blocks/login-form.tsx` — Login card with email/password, forgot password link, sign up link. Uses Mail, Lock, LogIn icons.
- **SignUpForm** — `components/blocks/sign-up-form.tsx` — Registration card with name, email, password, confirm password. Validates passwords match.
- **ForgotPasswordForm** — `components/blocks/forgot-password-form.tsx` — Reset-password card with email input + success state after submission.
- **UpdatePasswordForm** — `components/blocks/update-password-form.tsx` — Password update card with new password + confirm password.
- **SocialAuthButtons** — `components/blocks/social-auth-buttons.tsx` — GitHub, Google, X (Twitter) sign-in buttons with inline SVG icons.

## Supabase UI Blocks

### Auth
- **Login Form** — `components/blocks/login-form.tsx` — Email/password sign-in with forgot password link
- **Sign Up Form** — `components/blocks/sign-up-form.tsx` — Registration with confirmation password match
- **Forgot Password Form** — `components/blocks/forgot-password-form.tsx` — Email input with success state
- **Update Password Form** — `components/blocks/update-password-form.tsx` — New password + confirm
- **Social Auth Buttons** — `components/blocks/social-auth-buttons.tsx` — GitHub, Google, X login buttons

### Realtime
- **Realtime Chat** — `components/blocks/realtime-chat.tsx` — Chat message UI with auto-scroll
- **Realtime Cursor** — `components/blocks/realtime-cursor.tsx` — Collaborative cursor sharing UI
- **Avatar Stack** — `components/blocks/avatar-stack.tsx` — Overlapping presence avatars with +N overflow

### Data
- **Infinite List** — `components/blocks/infinite-list.tsx` — Infinite scroll with IntersectionObserver
- **Dropzone** — `components/blocks/dropzone.tsx` — Drag-and-drop file upload (react-dropzone)
- **Current User Avatar** — `components/blocks/current-user-avatar.tsx` — Auth-connected avatar with fallback
- **File Manager** — `components/blocks/file-manager.tsx` — File browser with grid/list views, search, upload, download, delete actions
- **Stats Row** — `components/blocks/stats-row.tsx` — Metric cards with labels, values, trend indicators (up/down/neutral)
- **Pricing Table** — `components/blocks/pricing-table.tsx` — Tiered pricing cards with features, CTAs, highlighted tier
- **Testimonial Card** — `components/blocks/testimonial-card.tsx` — Quote card with avatar, author info, optional star rating
- **Newsletter Signup** — `components/blocks/newsletter-signup.tsx` — Email capture card with loading/success states
- **Error Page** — `components/blocks/error-page.tsx` — 404/403/500 error card with icon, title, description, action buttons

### Data
- **Data Table Toolbar** — `components/blocks/data-table-toolbar.tsx` — Table toolbar with search input, filter dropdowns, clear button, action slot
- **Tags Input** — `components/blocks/tags-input.tsx` — Tag chip input with enter/comma to add, backspace to remove

## Components

### Interactive
- **Accordion** — `components/ui/accordion.tsx` — Expandable sections (Radix)
- **Alert Dialog** — `components/ui/alert-dialog.tsx` — Confirmation modals (Radix)
- **Button** — `components/ui/button.tsx` — 5 variants (default, secondary, outline, ghost, destructive). 2 sizes (sm/default). Supabase-style focus ring.
- **Checkbox** — `components/ui/checkbox.tsx` — Selection checkboxes (Radix)
- **Collapsible** — `components/ui/collapsible.tsx` — Collapsible content sections (Radix)
- **Context Menu** — `components/ui/context-menu.tsx` — Right-click context menus with items, checkboxes, radio items, submenus (Radix)
- **Dialog** — `components/ui/dialog.tsx` — Modal dialogs (Radix)
- **Dropdown Menu** — `components/ui/dropdown-menu.tsx` — Context menus (Radix)
- **Hover Card** — `components/ui/hover-card.tsx` — Rich hover preview panels (Radix)
- **Popover** — `components/ui/popover.tsx` — Floating content panels (Radix)
- **Radio Group** — `components/ui/radio-group.tsx` — Radio button groups (Radix)
- **Select** — `components/ui/select.tsx` — Dropdown selection menus (Radix)
- **Sheet** — `components/ui/sheet.tsx` — Slide-out panels (Radix Dialog)
- **Slider** — `components/ui/slider.tsx` — Range sliders (Radix)
- **Switch** — `components/ui/switch.tsx` — Toggle switches (Radix)
- **Tabs** — `components/ui/tabs.tsx` — Tabbed interfaces (Radix)
- **Toggle** — `components/ui/toggle.tsx` — On/off toggle buttons (Radix)
- **Tooltip** — `components/ui/tooltip.tsx` — Hover tooltips (Radix)

### Display
- **Alert** — `components/ui/alert.tsx` — Notification messages (2 variants: default, destructive)
- **Avatar** — `components/ui/avatar.tsx` — User profile images with fallback (Radix)
- **Badge** — `components/ui/badge.tsx` — 6 variants (default, secondary, outline, success, warning, destructive). 2 sizes (sm/default).
- **Card** — `components/ui/card.tsx` — Composable with Header, Title, Description, Content
- **Data Table** — `components/ui/data-table.tsx` — TanStack Table wrapper with sortable columns
- **Empty State** — `components/ui/empty-state.tsx` — "No data" placeholder with icon, title, description, action slot
- **Progress** — `components/ui/progress.tsx` — Progress bars (Radix)
- **Separator** — `components/ui/separator.tsx` — Horizontal/vertical dividers (Radix)
- **Skeleton** — `components/ui/skeleton.tsx` — Loading placeholder animations
- **Table** — `components/ui/table.tsx` — Semantic HTML table components
- **Scroll Area** — `components/ui/scroll-area.tsx` — Custom scrollable containers (Radix)
- **Timeline** — `components/ui/timeline.tsx` — Vertical timeline with dots, lines, titles, descriptions, timestamps

### Input
- **Breadcrumb** — `components/ui/breadcrumb.tsx` — Navigation breadcrumb with links and separator (ChevronRight)
- **Combobox** — `components/ui/combobox.tsx` — Searchable select with Command + Popover
- **Date Picker** — `components/ui/date-picker.tsx` — Calendar popover date selector with format display
- **Input** — `components/ui/input.tsx` — Text input with error state, 2 sizes (sm/default)
- **Input Group** — `components/ui/input-group.tsx` — Input + button/addon groupings
- **Input OTP** — `components/ui/input-otp.tsx` — One-time passcode input with keyboard nav and paste
- **Label** — `components/ui/label.tsx` — Form labels (Radix)
- **Rating** — `components/ui/rating.tsx` — Star rating with hover preview, readonly mode, click-to-rate
- **Textarea** — `components/ui/textarea.tsx` — Multi-line text input

### Layout
- **Resizable** — `components/ui/resizable.tsx` — Resizable panel layouts (react-resizable-panels)
- **Sidebar** — `components/ui/sidebar.tsx` — Collapsible sidebar with Header, Nav, Group, Item, Footer
- **Extended Sidebar** — `components/ui/extended-sidebar.tsx` — Secondary slide-out panel for sub-navigation

### Navigation
- **Menubar** — `components/ui/menubar.tsx` — Desktop menu bars with items, checkboxes, radio items, submenus (Radix)
- **Navigation Menu** — `components/ui/navigation-menu.tsx` — Multi-level navigation with dropdown content (Radix)
- **Pagination** — `components/ui/pagination.tsx` — Page navigation with prev/next, ellipsis, active state

### Advanced
- **Calendar** — `components/ui/calendar.tsx` — Date picker calendar with month/year dropdowns (react-day-picker v8)
- **Chart** — `components/ui/chart.tsx` — Recharts wrappers: AreaChart, BarChart, LineChart, PieChart with tooltips
- **Command** — `components/ui/command.tsx` — ⌘K command palette (cmdk)
- **Drawer** — `components/ui/drawer.tsx` — Mobile-friendly bottom drawer with drag handle (vaul)
- **Form** — `components/ui/form.tsx` — React Hook Form integration with FormField, FormLabel, FormMessage
- **Stepper** — `components/ui/stepper.tsx` — Step indicator with labels, descriptions, completed/active/pending states
- **Toast** — `components/ui/toast.tsx` — Notification toasts (sonner)

## Utilities
- **cn()** — `lib/utils.ts` — Tailwind class merging (clsx + tailwind-merge)
- **ThemeProvider** — `components/theme-provider.tsx` — Dark/light theme with localStorage persistence
- **ThemeToggle** — `components/theme-toggle.tsx` — Compact toggle button
- **Header** — `components/header.tsx` — Shared nav bar with page links

## AI Skill
- **SKILL.md** — `.claude/skills/rkives-ui-kit/SKILL.md` — For AI assistants to understand the UI kit

## Recent Changes
- Jul 17, 2026: Added 7 new UI components: Breadcrumb, EmptyState, Stepper, Timeline, Rating, HoverCard, ContextMenu
- Jul 17, 2026: Added 6 new blocks: PricingTable, TestimonialCard, StatsRow, NewsletterSignup, ErrorPage, FileManager
- Jul 17, 2026: Added Calendar and Notifications dashboard pages with nav links
- Jul 17, 2026: Added global 404 error page
- Jul 17, 2026: Added 5 Supabase-inspired auth block components (LoginForm, SignUpForm, ForgotPasswordForm, UpdatePasswordForm, SocialAuthButtons) under `components/blocks/`
- Jul 17, 2026: Added Analytics page (metric cards, CSS bar chart, top pages table) and Settings page (tabbed form with General/Notifications/Security/Appearance) under Dashboard
- Jul 17, 2026: Added Profile, Login, Register, and Inbox pages under Dashboard
- Jul 16, 2026: Created rkives UI Kit project structure
- Jul 16, 2026: Added UI components (Button, Card, Badge, Input)
- Jul 16, 2026: Built component showcase with dark mode toggle
- Jul 16, 2026: Added Supabase-style border tokens and button styling
- Jul 16, 2026: Added dark/light theme toggle with localStorage
- Jul 16, 2026: Simplified components (removed sizes, compact only)
- Jul 16, 2026: Reorganized site into Homepage, Components, Dashboard pages
- Jul 16, 2026: Created rkives-ui-kit AI skill
- Jul 16, 2026: Completed all interactive components (batch 1-2: Accordion, Alert, Alert Dialog, Avatar, Checkbox, Collapsible, Dialog, Dropdown Menu)
- Jul 16, 2026: Completed form and advanced components (batch 3-4: Input Group, Label, Popover, Progress, Radio Group, Scroll Area, Select, Separator, Sheet, Skeleton, Slider)
- Jul 16, 2026: Completed utility and data components (batch 5-6: Switch, Table, Tabs, Textarea, Toast, Toggle, Tooltip, Calendar, Command, Data Table)
- Jul 17, 2026: Updated components showcase page with all 30+ component examples
- Jul 17, 2026: Restructured components to individual pages (shadcn-style per-component routing)
- Jul 17, 2026: Redesigned homepage as product marketing landing page
- Jul 17, 2026: Built full Supabase-style dashboard with sidebar navigation
- Jul 17, 2026: Added dashboard pages: Overview, Inbox, Analytics, Settings, E-Commerce, Kanban, Profile, Login, Register
- Jul 17, 2026: Added Supabase UI blocks (Auth forms, Dropzone, Chat, Cursor, Avatar Stack, Infinite List)
- Jul 17, 2026: Installed @supabase/supabase-js, @supabase/ssr, react-dropzone, recharts
- Jul 17, 2026: Added DashboardTopBar with search, notifications dropdown, user menu, theme toggle
- Jul 17, 2026: Revamped dashboard overview with recharts AreaChart, metric cards, orders, top pages
- Jul 17, 2026: Polished dashboard layout with breadcrumbs and sticky top bar
- Jul 17, 2026: Removed orange (accent) tints from all decorative backgrounds
- Jul 17, 2026: Added ComponentsNav — horizontal category navigation bar for browsing UI components
- Jul 17, 2026: Moved Components into the dashboard sidebar — new "UI > Components" nav item
- Jul 17, 2026: Switched fonts to Inter (body + headings) + JetBrains Mono (code), matching Supabase's type system
- Jul 18, 2026: Restored homepage at `/` with landing content and 3-card grid (Components, Blocks, Installation)
- Jul 18, 2026: Reordered left sidebar to: Components (1st), Blocks (2nd), Installation (3rd)
- Jul 18, 2026: Widened header, components layout, and footer from `max-w-7xl` to `max-w-[1440px]`
- Jul 18, 2026: Simplified header nav to only "How to use" + "Dashboard" links
- Jul 18, 2026: Rewrote homepage with personal tone ("built for myself, shared publicly"), terminal-style quick start guide, and 2-card grid (Components + Blocks)
- Jul 18, 2026: Sidebar simplified to only Components + Blocks (removed "How to use" item — homepage serves that role)
- Jul 18, 2026: `/components` now redirects to `/components/components`
- Jul 18, 2026: Header "How to use" link changed to "Components" pointing to `/components/components`
- Jul 18, 2026: Removed Usage/code sample sections from all component and block detail pages
- Jul 18, 2026: Sidebar widened to w-60 with right border separator
- Jul 18, 2026: Fixed inconsistent page widths — removed max-w-6xl from component and block detail pages
- Jul 18, 2026: Created shadcn-style registry API at `/app/r/[component]/route.ts` for `npx shadcn@latest add` commands
- Jul 18, 2026: Fixed import path on component pages from `@/components/rk-ui/` to `@/components/ui/`
- Jul 18, 2026: Added CLI install command (`shadcn add`) to homepage, component detail, and block detail pages
- Jul 18, 2026: Added 8 new blocks — Team Members, Activity Feed, Notification List, Feature Grid, FAQ Section, Contact Form, Analytics Card, Invoice Table
- Jul 18, 2026: Created `/r/dashboard` registry endpoint — dashboard now installable via `npx shadcn@latest add https://rkives.rkingg.com/r/dashboard` instead of cloning
- Jul 18, 2026: Updated homepage — dashboard quick start now uses `shadcn add` instead of `git clone + cp -r`
- Jul 18, 2026: Added ⌘K global command palette — searches all 55+ components and 34 blocks
- Jul 18, 2026: Added 5 new blocks — Settings Page, API Keys, Onboarding Wizard, Multi-step Form, Billing Page (total 34 blocks)
- Jul 18, 2026: Created Changelog page at /changelog with release history
- Jul 18, 2026: Added Framer Motion animations — FadeIn, StaggerContainer, ScrollReveal components; hover/entrance animations on homepage cards, blocks list, and block detail pages
- Jul 18, 2026: Added Changelog link to site footer
- Jul 23, 2026: Added 10 new UI components — DatePicker, Combobox, Pagination, NavigationMenu, Menubar, InputOTP, Chart (4 recharts wrappers), Resizable panels, Drawer (vaul), Form (react-hook-form + zod)
- Jul 23, 2026: Added 2 new blocks — DataTableToolbar (search + filters), TagsInput (multi-value tag entry)
- Jul 23, 2026: Added 4 new dashboard pages — Orders (with status filters), Products (inventory table), Customers (with avatar list), AI Chat (suggestion chips + quick actions panel)
- Jul 23, 2026: Installed react-hook-form, @hookform/resolvers, zod, vaul, react-resizable-panels
- Jul 23, 2026: Added new sidebar nav items — Orders, Products, Customers, AI Chat

## How to Use Components
1. **Via CLI (recommended)** — Run `npx shadcn@latest add https://rkives.rkingg.com/r/[component-name]` in your Next.js project
2. **Manual** — Copy the component file from `components/ui/` to your project, install dependencies (Radix UI, clsx, tailwind-merge, etc.), and copy the `cn()` utility from `lib/utils.ts`

## How to Customize
- **Colors:** Edit `app/globals.css` — CSS variables in `:root` (light) and `[data-theme="dark"]` (dark)
- **Component styles:** Edit individual files in `components/ui/`
- **Showcase pages:** Edit files in `app/`, `app/components/`, `app/dashboard/`
