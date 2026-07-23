import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, CheckCheck, AlertCircle, GitPullRequest, MessageSquare, Star, X } from "lucide-react"

interface NotificationItem {
  title: string
  description: string
  time: string
  read: boolean
  type: "alert" | "pr" | "message" | "star"
}

const notifIcons: Record<string, React.ElementType> = {
  alert: AlertCircle,
  pr: GitPullRequest,
  message: MessageSquare,
  star: Star,
}

const notifColors: Record<string, string> = {
  alert: "text-rose-400 bg-rose-500/10",
  pr: "text-violet-400 bg-violet-500/10",
  message: "text-sky-400 bg-sky-500/10",
  star: "text-amber-400 bg-amber-500/10",
}

interface NotificationListProps extends React.HTMLAttributes<HTMLDivElement> {
  items: NotificationItem[]
}

const NotificationList = React.forwardRef<HTMLDivElement, NotificationListProps>(
  ({ className, items, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle>Notifications</CardTitle>
          <Button variant="ghost" size="sm" className="h-6 gap-1 px-2 text-[11px]">
            <CheckCheck className="h-3 w-3" />
            Mark all read
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {items.map((item, i) => {
            const Icon = notifIcons[item.type] || Bell
            return (
              <div key={i} className={cn("flex items-start gap-3 px-4 py-3", !item.read && "bg-accent/[0.03]", i < items.length - 1 && "border-b border-border")}>
                <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full", notifColors[item.type] || notifColors.alert)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className={cn("text-sm", !item.read && "font-medium")}>{item.title}</p>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="text-[13px] text-muted-foreground">{item.description}</p>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    )
  }
)
NotificationList.displayName = "NotificationList"

export { NotificationList }
export type { NotificationItem }
