"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { EmptyState } from "@/components/ui/empty-state"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Timeline, TimelineItem, TimelineDot, TimelineContent } from "@/components/ui/timeline"
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  MessageSquare,
  UserPlus,
  AlertTriangle,
  CreditCard,
  Settings,
  Trash2,
  Eye,
  Filter,
} from "lucide-react"

interface Notification {
  id: string
  title: string
  description: string
  time: string
  read: boolean
  type: "message" | "team" | "alert" | "billing" | "system"
}

const typeConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  message: { icon: MessageSquare, color: "text-accent-secondary", label: "Message" },
  team: { icon: UserPlus, color: "text-emerald-600", label: "Team" },
  alert: { icon: AlertTriangle, color: "text-amber-600", label: "Alert" },
  billing: { icon: CreditCard, color: "text-accent", label: "Billing" },
  system: { icon: Settings, color: "text-muted-foreground", label: "System" },
}

const SAMPLE_NOTIFICATIONS: Notification[] = [
  { id: "1", title: "New message from Sarah", description: "Hey, can we sync on the dashboard redesign?", time: "2 min ago", read: false, type: "message" },
  { id: "2", title: "Alex joined the team", description: "Alex Chen has been added to the project.", time: "1 hour ago", read: false, type: "team" },
  { id: "3", title: "Payment failed", description: "Your card ending in 4242 was declined.", time: "3 hours ago", read: false, type: "billing" },
  { id: "4", title: "Deployment successful", description: "v2.1.0 has been deployed to production.", time: "5 hours ago", read: true, type: "system" },
  { id: "5", title: "High CPU usage detected", description: "Server us-east-1 exceeded 90% CPU for 10 minutes.", time: "Yesterday", read: true, type: "alert" },
  { id: "6", title: "New comment on PR #142", description: "Mike approved your pull request.", time: "Yesterday", read: true, type: "message" },
  { id: "7", title: "Team meeting reminder", description: "Weekly standup starts in 15 minutes.", time: "2 days ago", read: true, type: "team" },
  { id: "8", title: "New login from Chrome on Mac", description: "A new sign-in was detected from Manila, Philippines.", time: "3 days ago", read: true, type: "system" },
]

const activityTimeline = [
  { title: "Sarah sent you a message", time: "2 min ago", type: "message" as const },
  { title: "Alex Chen joined the project", time: "1 hour ago", type: "team" as const },
  { title: "Payment failed for Pro plan", time: "3 hours ago", type: "billing" as const },
  { title: "v2.1.0 deployed to production", time: "5 hours ago", type: "system" as const },
  { title: "CPU alert on us-east-1", time: "Yesterday", type: "alert" as const },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = React.useState(SAMPLE_NOTIFICATIONS)
  const [filter, setFilter] = React.useState<"all" | "unread" | "message" | "team" | "alert" | "billing" | "system">("all")

  const unreadCount = notifications.filter((n) => !n.read).length
  const filtered = filter === "all"
    ? notifications
    : filter === "unread"
    ? notifications.filter((n) => !n.read)
    : notifications.filter((n) => n.type === filter)

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const dismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const typeCounts = {
    message: notifications.filter((n) => n.type === "message").length,
    team: notifications.filter((n) => n.type === "team").length,
    alert: notifications.filter((n) => n.type === "alert").length,
    billing: notifications.filter((n) => n.type === "billing").length,
    system: notifications.filter((n) => n.type === "system").length,
  }

  return (
      <div className="mx-auto max-w-5xl space-y-6 p-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <span>Notifications</span>
        </BreadcrumbItem>
      </Breadcrumb>

      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            You have {unreadCount} unread notification{unreadCount !== 1 && "s"}.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={markAllRead} disabled={unreadCount === 0}>
            <CheckCheck className="mr-1.5 h-3.5 w-3.5" />
            Mark all read
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="mr-1.5 h-3.5 w-3.5" />
            Preferences
          </Button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                <Bell className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="text-[13px] text-muted-foreground">Total</p>
                <p className="font-mono text-lg font-bold">{notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                <Eye className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="text-[13px] text-muted-foreground">Unread</p>
                <p className="font-mono text-lg font-bold">{unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
                <MessageSquare className="h-4 w-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-[13px] text-muted-foreground">Messages</p>
                <p className="font-mono text-lg font-bold">{typeCounts.message}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="text-[13px] text-muted-foreground">Alerts</p>
                <p className="font-mono text-lg font-bold">{typeCounts.alert}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Notification list */}
        <div className="lg:col-span-2">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList className="mb-4 h-8">
              <TabsTrigger value="all" className="px-3 text-xs">All</TabsTrigger>
              <TabsTrigger value="unread" className="px-3 text-xs">
                Unread
                {unreadCount > 0 && <Badge variant="default" size="sm" className="ml-1">{unreadCount}</Badge>}
              </TabsTrigger>
              <TabsTrigger value="message" className="px-3 text-xs">
                <MessageSquare className="mr-1 h-3 w-3" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="team" className="px-3 text-xs">
                <UserPlus className="mr-1 h-3 w-3" />
                Team
              </TabsTrigger>
              <TabsTrigger value="alert" className="px-3 text-xs">
                <AlertTriangle className="mr-1 h-3 w-3" />
                Alerts
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Card>
            <CardContent className="p-0">
              {filtered.length === 0 ? (
                <EmptyState
                  icon={BellOff}
                  title="No notifications"
                  description={filter === "unread" ? "You're all caught up!" : `No ${filter} notifications.`}
                />
              ) : (
                <div className="divide-y divide-border">
                  {filtered.map((notification) => {
                    const config = typeConfig[notification.type] || typeConfig.system
                    const Icon = config.icon
                    return (
                      <div
                        key={notification.id}
                        className={cn(
                          "flex gap-3 px-4 py-3 transition-colors hover:bg-selection",
                          !notification.read && "bg-accent/[0.03]"
                        )}
                      >
                        <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary", config.color)}>
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className={cn("text-[13px]", !notification.read && "font-medium text-foreground")}>
                              {notification.title}
                            </p>
                            <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{notification.time}</span>
                          </div>
                          <p className="mt-0.5 text-[13px] text-muted-foreground">{notification.description}</p>
                          <Badge variant="outline" size="sm" className="mt-1.5">{config.label}</Badge>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          {!notification.read && (
                            <Button variant="ghost" size="sm" onClick={() => markRead(notification.id)}>
                              <Check className="h-3.5 w-3.5" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => dismiss(notification.id)} className="text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Activity timeline sidebar */}
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-4 text-sm font-medium">Recent Activity</h3>
            <Timeline>
              {activityTimeline.map((item, i) => {
                const config = typeConfig[item.type]
                return (
                  <TimelineItem key={i}>
                    <TimelineDot className={config.color} />
                    <TimelineContent>
                      <p className="text-[13px] font-medium">{item.title}</p>
                      <p className="text-[11px] text-muted-foreground">{item.time}</p>
                    </TimelineContent>
                  </TimelineItem>
                )
              })}
            </Timeline>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
