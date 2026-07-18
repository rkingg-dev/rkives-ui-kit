"use client"

import { usePathname } from "next/navigation"
import { DashboardComponentsSidebar } from "./dashboard-components-sidebar"

export function DashboardSidebarController() {
  const pathname = usePathname()

  if (pathname.startsWith("/dashboard/components")) return <DashboardComponentsSidebar />
  return null
}
