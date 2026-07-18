"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Layers, Puzzle } from "lucide-react"

const navItems = [
  { href: "/components/components", label: "Components", icon: Puzzle },
  { href: "/components/blocks", label: "Blocks", icon: Layers },
]

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-60 shrink-0 border-r border-border md:block">
      <nav className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-8">
        <div className="space-y-1">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-[34px] items-center gap-2.5 rounded-md px-3 text-[13px] leading-none transition-colors duration-150",
                  active
                    ? "bg-selection font-medium text-accent"
                    : "text-muted-foreground hover:bg-selection hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}
