import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RefreshCw, UserPlus, Upload, Settings, FileEdit, LogIn } from "lucide-react"

interface ActivityItem {
  action: string
  detail: string
  time: string
  type: "deploy" | "member" | "upload" | "settings" | "edit" | "login"
}

const activityIcons: Record<string, React.ElementType> = {
  deploy: RefreshCw,
  member: UserPlus,
  upload: Upload,
  settings: Settings,
  edit: FileEdit,
  login: LogIn,
}

const activityColors: Record<string, string> = {
  deploy: "text-emerald-400 bg-emerald-500/10",
  member: "text-blue-400 bg-blue-500/10",
  upload: "text-orange-400 bg-orange-500/10",
  settings: "text-violet-400 bg-violet-500/10",
  edit: "text-amber-400 bg-amber-500/10",
  login: "text-sky-400 bg-sky-500/10",
}

interface ActivityFeedProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ActivityItem[]
}

const ActivityFeed = React.forwardRef<HTMLDivElement, ActivityFeedProps>(
  ({ className, items, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader className="pb-3">
          <CardTitle>Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="relative px-4 pb-4">
            <div className="absolute left-[25px] top-0 h-full w-px bg-border" />
            <div className="space-y-4">
              {items.map((item, i) => {
                const Icon = activityIcons[item.type] || RefreshCw
                return (
                  <div key={i} className="relative flex gap-3 pl-2">
                    <div className={cn("relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full", activityColors[item.type] || activityColors.deploy)}>
                      <Icon className="h-3 w-3" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{item.action}</span>
                      </p>
                      <p className="text-[13px] text-muted-foreground">{item.detail}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{item.time}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }
)
ActivityFeed.displayName = "ActivityFeed"

export { ActivityFeed }
export type { ActivityItem }
