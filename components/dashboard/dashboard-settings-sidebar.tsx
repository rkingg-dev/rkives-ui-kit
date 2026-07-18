"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const groups = [
  {
    label: "Configuration",
    items: [
      { href: "/dashboard/settings#general", label: "General" },
      { href: "/dashboard/settings#notifications", label: "Notifications" },
      { href: "/dashboard/settings#security", label: "Security" },
      { href: "/dashboard/settings#appearance", label: "Appearance" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { href: "/dashboard/settings#members", label: "Members" },
      { href: "/dashboard/settings#billing", label: "Billing" },
      { href: "/dashboard/settings#integrations", label: "Integrations" },
      { href: "/dashboard/settings#danger", label: "Danger Zone" },
    ],
  },
]

export function DashboardSettingsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-border bg-card">
      <nav className="flex-1 overflow-y-auto">
        {groups.map((group, index) => (
          <div key={group.label} className={cn("px-3 py-3", index > 0 && "border-t border-border")}>
            <p className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground">
              {group.label}
            </p>
            <div className="space-y-px">
              {group.items.map((item, itemIndex) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex h-[30px] items-center rounded-md px-2 text-[13px] leading-none transition-colors duration-150",
                    pathname === "/dashboard/settings" && index === 0 && itemIndex === 0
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
