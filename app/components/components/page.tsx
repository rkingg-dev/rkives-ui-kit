"use client"

import { useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const groups = [
  {
    label: "Layout",
    items: [
      ["Card", "card", "Bordered panels for grouped information."],
      ["Separator", "separator", "Subtle horizontal and vertical dividers."],
      ["Scroll Area", "scroll-area", "Constrained scrolling containers."],
      ["Empty State", "empty-state", "No-data placeholder with icon and action."],
      ["Sidebar", "sidebar", "Collapsible nav sidebar with groups, items, and footer."],
      ["Extended Sidebar", "extended-sidebar", "Secondary panel that slides out for sub-navigation."],
    ],
  },
  {
    label: "Input",
    items: [
      ["Breadcrumb", "breadcrumb", "Navigation breadcrumb with links and separator."],
      ["Input", "input", "Text fields, password tools, and copy/generate actions."],
      ["Input Group", "input-group", "Connected input and action controls."],
      ["Rating", "rating", "Star rating with hover preview and click-to-rate."],
      ["Tags Input", "tags-input", "Multi-entry field with removable chips."],
      ["File Upload", "file-upload", "Single upload dropzone with size limits."],
      ["Multi File Upload", "multi-file-upload", "Upload queue with progress and remove buttons."],
      ["Textarea", "textarea", "Multi-line text entry."],
      ["Label", "label", "Compact field labels."],
      ["Checkbox", "checkbox", "Binary selection control."],
      ["Radio Group", "radio-group", "Mutually exclusive option groups."],
      ["Switch", "switch", "On/off setting control."],
      ["Select", "select", "Dense listbox selection fields."],
      ["Slider", "slider", "Range control for numeric settings."],
    ],
  },
  {
    label: "Interactive",
    items: [
      ["Button", "button", "Compact actions with orange primary state."],
      ["Context Menu", "context-menu", "Right-click context menus with items and submenus."],
      ["Hover Card", "hover-card", "Rich hover preview panels."],
      ["Stepper", "stepper", "Multi-step progress indicator."],
    ],
  },
  {
    label: "Overlay",
    items: [
      ["Dialog", "dialog", "Scrollable modal with fixed header and footer."],
      ["Alert Dialog", "alert-dialog", "Confirmation modal for destructive actions."],
      ["Sheet", "sheet", "Right-side drawer for contextual forms."],
      ["Dropdown Menu", "dropdown-menu", "Anchored action menus with edge examples."],
      ["Popover", "popover", "Floating panels for filters and project pickers."],
      ["Tooltip", "tooltip", "Hover helper text."],
      ["Command", "command", "Cmd K search palette."],
    ],
  },
  {
    label: "Data",
    items: [
      ["Data Table", "data-table", "Search, status filter, sorting, grid/list, and pagination."],
      ["Table", "table", "Metadata headings and compact rows."],
      ["Pagination", "pagination", "Small page controls for table footers."],
      ["Badge", "badge", "Readable lowercase status labels."],
      ["Progress", "progress", "Linear completion indicator."],
      ["Skeleton", "skeleton", "Loading placeholders."],
      ["Spinner", "spinner", "Compact activity indicator for pending agent and data states."],
    ],
  },
  {
    label: "Charts",
    items: [
      ["Charts", "charts", "Donut, horizontal, vertical, area, and widget sparklines."],
      ["Donut Chart", "donut-chart", "Part-to-whole usage visualization."],
      ["Vertical Bar Chart", "vertical-bar-chart", "Time-bucket comparison bars."],
      ["Horizontal Bar Chart", "horizontal-bar-chart", "Ranked category bars."],
      ["Area Chart", "area-chart", "Trend chart for dashboard metrics."],
    ],
  },
  {
    label: "Navigation",
    items: [
      ["Accordion", "accordion", "Stacked disclosure sections."],
      ["Tabs", "tabs", "Compact horizontal page sections."],
      ["Toggle", "toggle", "Pressed and unpressed button state."],
      ["Collapsible", "collapsible", "Expandable configuration sections."],
    ],
  },
  {
    label: "Display",
    items: [
      ["Alert", "alert", "Inline notice with compact title and body."],
      ["Avatar", "avatar", "Identity marker with fallback initials."],
      ["Calendar", "calendar", "Calendar surface for picking dates."],
      ["Date Picker", "date-picker", "Single-date calendar popover."],
      ["Time Picker", "time-picker", "Compact hour, minute, and second fields."],
      ["Date Time Picker", "date-time-picker", "Preset list, calendar range, and time fields."],
      ["Timeline", "timeline", "Vertical timeline with dots, lines, and timestamps."],
      ["Toast", "toast", "Dismissible feedback notifications."],
    ],
  },
]

export default function ComponentsListPage() {
  const [query, setQuery] = useState("")

  const filtered = groups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        ([name, slug, desc]) =>
          name.toLowerCase().includes(query.toLowerCase()) ||
          slug.toLowerCase().includes(query.toLowerCase()) ||
          desc.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0)

  const totalCount = groups.reduce((acc, g) => acc + g.items.length, 0)

  return (
    <div className="w-full">
      <div className="mb-8 rk-reveal">
        <Badge variant="secondary" className="mb-4">library</Badge>
        <h1 className="mb-2 text-3xl font-semibold">Components</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          {totalCount} components for building dashboards. Each one uses compact sizing, Tailwind tokens, and Radix primitives.
        </p>
      </div>

      <div className="mb-6 rk-reveal">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search components..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.map((group, groupIndex) => (
        <section key={group.label} className={`mb-8 rk-reveal ${groupIndex % 3 === 0 ? "rk-delay-1" : groupIndex % 3 === 1 ? "rk-delay-2" : "rk-delay-3"}`}>
          <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            {group.label}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map(([name, slug, desc]) => (
              <Link key={slug} href={`/components/${slug}`}>
                <Card className="h-full transition-colors hover:border-strong">
                  <CardHeader className="p-4">
                    <CardTitle className="text-accent">{name}</CardTitle>
                    <CardDescription>{desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-sm text-muted-foreground">No components match &ldquo;{query}&rdquo;</p>
        </div>
      )}
    </div>
  )
}
