"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { cn } from "@/lib/utils"

const groups = [
  {
    label: "Layout",
    items: [
      { href: "/dashboard/components/card", label: "Card" },
      { href: "/dashboard/components/separator", label: "Separator" },
      { href: "/dashboard/components/scroll-area", label: "Scroll Area" },
    ],
  },
  {
    label: "Forms",
    items: [
      { href: "/dashboard/components/button", label: "Button" },
      { href: "/dashboard/components/input", label: "Input" },
      { href: "/dashboard/components/input-group", label: "Input Group" },
      { href: "/dashboard/components/tags-input", label: "Tags Input" },
      { href: "/dashboard/components/file-upload", label: "File Upload" },
      { href: "/dashboard/components/multi-file-upload", label: "Multi File Upload" },
      { href: "/dashboard/components/textarea", label: "Textarea" },
      { href: "/dashboard/components/label", label: "Label" },
      { href: "/dashboard/components/checkbox", label: "Checkbox" },
      { href: "/dashboard/components/radio-group", label: "Radio Group" },
      { href: "/dashboard/components/switch", label: "Switch" },
      { href: "/dashboard/components/select", label: "Select" },
      { href: "/dashboard/components/slider", label: "Slider" },
    ],
  },
  {
    label: "Overlay",
    items: [
      { href: "/dashboard/components/dialog", label: "Dialog" },
      { href: "/dashboard/components/alert-dialog", label: "Alert Dialog" },
      { href: "/dashboard/components/sheet", label: "Sheet" },
      { href: "/dashboard/components/dropdown-menu", label: "Dropdown Menu" },
      { href: "/dashboard/components/popover", label: "Popover" },
      { href: "/dashboard/components/tooltip", label: "Tooltip" },
      { href: "/dashboard/components/command", label: "Command" },
    ],
  },
  {
    label: "Data",
    items: [
      { href: "/dashboard/components/badge", label: "Badge" },
      { href: "/dashboard/components/table", label: "Table" },
      { href: "/dashboard/components/data-table", label: "Data Table" },
      { href: "/dashboard/components/pagination", label: "Pagination" },
      { href: "/dashboard/components/progress", label: "Progress" },
      { href: "/dashboard/components/skeleton", label: "Skeleton" },
    ],
  },
  {
    label: "Charts",
    items: [
      { href: "/dashboard/components/charts", label: "Charts" },
      { href: "/dashboard/components/donut-chart", label: "Donut Chart" },
      { href: "/dashboard/components/vertical-bar-chart", label: "Vertical Bar Chart" },
      { href: "/dashboard/components/horizontal-bar-chart", label: "Horizontal Bar Chart" },
      { href: "/dashboard/components/area-chart", label: "Area Chart" },
    ],
  },
  {
    label: "Navigation",
    items: [
      { href: "/dashboard/components/accordion", label: "Accordion" },
      { href: "/dashboard/components/tabs", label: "Tabs" },
      { href: "/dashboard/components/toggle", label: "Toggle" },
      { href: "/dashboard/components/collapsible", label: "Collapsible" },
    ],
  },
  {
    label: "Display",
    items: [
      { href: "/dashboard/components/alert", label: "Alert" },
      { href: "/dashboard/components/avatar", label: "Avatar" },
      { href: "/dashboard/components/calendar", label: "Calendar" },
      { href: "/dashboard/components/date-picker", label: "Date Picker" },
      { href: "/dashboard/components/time-picker", label: "Time Picker" },
      { href: "/dashboard/components/date-time-picker", label: "Date Time Picker" },
      { href: "/dashboard/components/toast", label: "Toast" },
    ],
  },
]

export function DashboardComponentsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-border bg-card">
      <nav className="flex-1 overflow-y-auto">
        {groups.map((group, index) => (
          <div key={group.label} className={cn("px-3 py-2.5", index > 0 && "border-t border-border")}>
            <p className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground">
              {group.label}
            </p>
            <div className="space-y-px">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex h-[30px] items-center rounded-md px-2 text-[13px] leading-none transition-colors duration-150",
                    pathname === item.href
                      ? "bg-selection font-medium text-foreground"
                      : "text-muted-foreground hover:bg-selection hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  )
}
