import Link from "next/link"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const groups = [
  {
    label: "Forms",
    items: ["button", "input", "tags-input", "file-upload", "multi-file-upload", "select"],
  },
  {
    label: "Overlays",
    items: ["dialog", "alert-dialog", "sheet", "dropdown-menu", "popover", "tooltip", "command"],
  },
  {
    label: "Data",
    items: ["data-table", "table", "pagination", "badge", "charts", "spinner"],
  },
  {
    label: "Layout",
    items: ["card", "tabs", "accordion", "collapsible", "date-time-picker"],
  },
]

const title = (slug: string) =>
  slug.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" ")

export default function DashboardComponentsIndex() {
  return (
    <div className="mx-auto w-full max-w-6xl px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold leading-8">Components</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
          Dashboard-shell component library. This route keeps the dual-sidebar layout visible while the public docs live at /components.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {groups.map((group) => (
          <section key={group.label}>
            <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              {group.label}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.items.map((slug) => (
                <Link key={slug} href={`/dashboard/components/${slug}`}>
                  <Card className="h-full transition-colors hover:border-strong">
                    <CardHeader className="p-4">
                      <CardTitle>{title(slug)}</CardTitle>
                      <CardDescription>Open the interactive dashboard-shell example.</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
