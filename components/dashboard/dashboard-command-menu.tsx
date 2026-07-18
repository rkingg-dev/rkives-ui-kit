"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Box, Calendar, ChartArea, FileText, Home, LayoutDashboard, Search, Settings } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"

const dashboardItems = [
  { label: "Overview", href: "/dashboard", keywords: "home project dashboard overview", icon: Home },
  { label: "Inbox", href: "/dashboard/inbox", keywords: "messages email inbox", icon: FileText },
  { label: "Analytics", href: "/dashboard/analytics", keywords: "charts metrics reports analytics", icon: ChartArea },
  { label: "E-Commerce", href: "/dashboard/ecommerce", keywords: "store orders revenue commerce", icon: LayoutDashboard },
  { label: "Kanban", href: "/dashboard/kanban", keywords: "tasks board planning kanban", icon: LayoutDashboard },
  { label: "Profile", href: "/dashboard/profile", keywords: "account user profile", icon: Settings },
  { label: "Settings", href: "/dashboard/settings", keywords: "configuration preferences settings", icon: Settings },
]

const componentItems = [
  "accordion",
  "alert",
  "alert-dialog",
  "area-chart",
  "avatar",
  "badge",
  "button",
  "calendar",
  "card",
  "charts",
  "checkbox",
  "collapsible",
  "command",
  "data-table",
  "date-picker",
  "date-time-picker",
  "dialog",
  "donut-chart",
  "dropdown-menu",
  "file-upload",
  "horizontal-bar-chart",
  "input",
  "input-group",
  "label",
  "pagination",
  "multi-file-upload",
  "popover",
  "progress",
  "radio-group",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "skeleton",
  "slider",
  "switch",
  "table",
  "tabs",
  "tags-input",
  "textarea",
  "time-picker",
  "toast",
  "toggle",
  "tooltip",
  "vertical-bar-chart",
].map((slug) => ({
  label: slug.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" "),
  href: `/components/${slug}`,
  keywords: `${slug} component ui kit example`,
  icon: Box,
}))

export function DashboardCommandMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const items = useMemo(() => ({ dashboard: dashboardItems, components: componentItems }), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const runCommand = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative hidden h-8 w-64 items-center rounded-full border border-strong bg-transparent pl-8 pr-3 text-left text-[13px] text-muted-foreground transition-[border-color,box-shadow,background-color] duration-150 hover:border-stronger hover:bg-selection focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring md:flex"
      >
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2" strokeWidth={1.8} />
        <span className="flex-1">Search...</span>
        <kbd className="font-mono text-[11px] text-muted-foreground">⌘K</kbd>
      </button>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md p-1.5 text-muted-foreground transition-colors duration-150 hover:bg-selection hover:text-foreground md:hidden"
        aria-label="Open search"
      >
        <Search className="h-4 w-4" />
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search pages, components, examples..." />
        <CommandList className="max-h-[420px]">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {items.dashboard.map((item) => {
              const Icon = item.icon
              return (
                <CommandItem
                  key={item.href}
                  value={`${item.label} ${item.keywords}`}
                  onSelect={() => runCommand(item.href)}
                >
                  <Icon className="mr-2 h-4 w-4 text-muted-foreground" />
                  {item.label}
                </CommandItem>
              )
            })}
          </CommandGroup>
          <CommandGroup heading="Components">
            {items.components.map((item) => {
              const Icon = item.icon
              return (
                <CommandItem
                  key={item.href}
                  value={`${item.label} ${item.keywords}`}
                  onSelect={() => runCommand(item.href)}
                >
                  <Icon className="mr-2 h-4 w-4 text-muted-foreground" />
                  {item.label}
                  <CommandShortcut>component</CommandShortcut>
                </CommandItem>
              )
            })}
          </CommandGroup>
          <CommandGroup heading="Quick actions">
            <CommandItem onSelect={() => runCommand("/components")}>
              <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
              Browse component library
              <CommandShortcut>UI</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
