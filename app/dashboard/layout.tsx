import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardTopBar } from "@/components/dashboard/dashboard-topbar"
import { DashboardSidebarController } from "@/components/dashboard/dashboard-sidebar-controller"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen min-h-screen overflow-hidden">
      <DashboardSidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardTopBar />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <DashboardSidebarController />
          <main className="flex-1 overflow-auto bg-[var(--background)]">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
