"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Inbox,
  BarChart3,
  ShoppingCart,
  Columns3,
  Settings,
  User,
  LogIn,
  UserPlus,
  PanelLeftClose,
  Home,
  Calendar,
  Bell,
  ClipboardList,
  Package,
  Users,
  MessageSquare,
} from "lucide-react"

const navGroups = [
  {
    label: "Main",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/inbox", label: "Inbox", icon: Inbox },
      { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Apps",
    items: [
      { href: "/dashboard/ecommerce", label: "E-Commerce", icon: ShoppingCart },
      { href: "/dashboard/orders", label: "Orders", icon: ClipboardList },
      { href: "/dashboard/products", label: "Products", icon: Package },
      { href: "/dashboard/customers", label: "Customers", icon: Users },
      { href: "/dashboard/chat", label: "AI Chat", icon: MessageSquare },
      { href: "/dashboard/kanban", label: "Kanban", icon: Columns3 },
      { href: "/dashboard/calendar", label: "Calendar", icon: Calendar },
    ],
  },
  {
    label: "User",
    items: [
      { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
      { href: "/dashboard/profile", label: "Profile", icon: User },
      { href: "/dashboard/settings", label: "Settings", icon: Settings },
    ],
  },
  {
    label: "Auth",
    items: [
      { href: "/dashboard/login", label: "Login", icon: LogIn },
      { href: "/dashboard/register", label: "Register", icon: UserPlus },
    ],
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card transition-all duration-200",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Logo */}
      <div className={cn("flex h-12 items-center border-b border-border px-3", collapsed && "justify-center")}>
        {!collapsed && (
          <Link href="/" className="font-[family-name:var(--font-display)] text-sm font-semibold leading-none">
            rkives<span className="text-accent">.</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "ml-auto rounded-md p-1 text-muted-foreground hover:bg-selection hover:text-foreground",
            collapsed && "ml-0"
          )}
        >
          <PanelLeftClose className="h-4 w-4" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto">
        {navGroups.map((group, index) => (
          <div key={group.label} className={cn("px-2 py-2.5", index > 0 && "border-t border-border")}>
            {!collapsed && (
              <p className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase leading-4 tracking-[0.08em] text-muted-foreground">
                {group.label}
              </p>
            )}
            <div className="space-y-px">
              {group.items.map((item) => {
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex h-[30px] items-center gap-2 rounded-md px-2 text-[13px] leading-none transition-colors duration-150",
                      collapsed && "justify-center px-0",
                      active
                        ? "bg-selection font-medium text-foreground"
                        : "text-muted-foreground hover:bg-selection hover:text-foreground"
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-2">
        <Link
          href="/"
          className={cn(
            "flex h-[30px] items-center gap-2 rounded-md px-2 text-[13px] leading-none text-muted-foreground transition-colors duration-150 hover:bg-selection hover:text-foreground",
            collapsed && "justify-center px-0"
          )}
          title={collapsed ? "Back to homepage" : undefined}
        >
          <Home className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          {!collapsed && <span>Back to homepage</span>}
        </Link>
      </div>
    </aside>
  )
}
