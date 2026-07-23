"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Box, Layers, Command, FileText } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

const componentItems = [
  "accordion", "alert", "alert-dialog", "avatar", "badge", "breadcrumb", "button",
  "calendar", "card", "checkbox", "collapsible", "command", "context-menu",
  "data-table", "dialog", "dropdown-menu", "empty-state", "hover-card",
  "input", "input-group", "label", "pagination", "popover", "progress",
  "radio-group", "rating", "scroll-area", "select", "separator", "sheet",
  "sidebar", "skeleton", "slider", "stepper", "switch", "table", "tabs",
  "textarea", "timeline", "toast", "toggle", "tooltip",
].map((slug) => ({
  label: slug.split("-").map((p) => p[0]?.toUpperCase() + p.slice(1)).join(" "),
  href: `/components/${slug}`,
  keywords: `${slug} component ui`,
}))

const blockItems = [
  "pricing-table", "testimonial-card", "stats-row", "newsletter-signup",
  "error-page", "file-manager", "login-form", "sign-up-form",
  "forgot-password-form", "update-password-form", "social-auth-buttons",
  "current-user-avatar", "avatar-stack", "dropzone", "infinite-list",
  "realtime-chat", "realtime-cursor", "course-card", "blog-card",
  "product-card", "event-card", "team-members", "activity-feed",
  "notification-list", "feature-grid", "faq-section", "contact-form",
  "analytics-card", "invoice-table",
].map((slug) => ({
  label: slug.split("-").map((p) => p[0]?.toUpperCase() + p.slice(1)).join(" "),
  href: `/components/blocks/${slug}`,
  keywords: `${slug} block pattern`,
}))

export function SiteCommandMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)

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
        className="relative hidden h-7 w-44 items-center rounded-md border border-border bg-secondary px-2 text-left text-[13px] text-muted-foreground transition-colors hover:border-strong hover:bg-selection md:flex"
      >
        <Search className="mr-1.5 h-3.5 w-3.5" />
        <span className="flex-1">Search...</span>
        <kbd className="font-mono text-[10px] text-muted-foreground">⌘K</kbd>
      </button>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-selection hover:text-foreground md:hidden"
        aria-label="Open search"
      >
        <Search className="h-4 w-4" />
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search components, blocks..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Components">
            {componentItems.map((item) => (
              <CommandItem
                key={item.href}
                value={`${item.label} ${item.keywords}`}
                onSelect={() => runCommand(item.href)}
              >
                <Box className="mr-2 h-4 w-4 text-muted-foreground" />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Blocks">
            {blockItems.map((item) => (
              <CommandItem
                key={item.href}
                value={`${item.label} ${item.keywords}`}
                onSelect={() => runCommand(item.href)}
              >
                <Layers className="mr-2 h-4 w-4 text-muted-foreground" />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
