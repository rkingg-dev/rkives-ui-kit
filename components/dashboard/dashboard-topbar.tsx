"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Bell, Settings, User, LogOut, Moon, Sun, Menu } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { DashboardCommandMenu } from "@/components/dashboard/dashboard-command-menu"

export function DashboardTopBar() {
  const pathname = usePathname()
  const { theme, toggle } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const breadcrumbs = pathname.split("/").filter(Boolean)

  return (
    <header className="sticky top-0 z-30 flex h-12 items-center gap-3 border-b border-border bg-card px-4 lg:px-6">
      {/* Mobile menu */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="rounded-md p-1 text-muted-foreground hover:text-foreground lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Breadcrumbs */}
      <div className="hidden items-center gap-1.5 text-[13px] sm:flex">
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-muted-foreground">/</span>}
            <span className={cn(
              i === breadcrumbs.length - 1 ? "font-medium text-foreground" : "text-muted-foreground"
            )}>
              {crumb === "dashboard" ? "Dashboard" : crumb.charAt(0).toUpperCase() + crumb.slice(1)}
            </span>
          </span>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      <DashboardCommandMenu />

      {/* Theme toggle */}
      <button
        onClick={toggle}
        className="rounded-md p-1.5 text-muted-foreground transition-colors duration-150 hover:bg-selection hover:text-foreground"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      {/* Notifications */}
      <Popover>
        <PopoverTrigger asChild>
          <button className="relative rounded-md p-1.5 text-muted-foreground transition-colors duration-150 hover:bg-selection hover:text-foreground">
            <Bell className="h-4 w-4" strokeWidth={1.8} />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
              3
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
          <div className="border-b border-border px-4 py-2.5 text-[13px] font-medium">Notifications</div>
          <div className="divide-y divide-border">
            {[
              { title: "New signup", desc: "John joined your project", time: "2m ago" },
              { title: "Deployment complete", desc: "Production deployed v2.4.1", time: "1h ago" },
              { title: "Payment received", desc: "$499 from Acme Corp", time: "3h ago" },
            ].map((n, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-selection/50">
                <div className="flex-1">
                  <p className="text-[13px] font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{n.desc}</p>
                </div>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-md p-0.5 text-sm transition-colors duration-150 hover:bg-selection">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-xs">RK</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>rkives.dev</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" /> Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" /> Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            <LogOut className="mr-2 h-4 w-4" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
