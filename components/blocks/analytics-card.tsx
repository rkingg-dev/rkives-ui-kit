import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, TrendingUp, Eye, MousePointerClick, Clock, Users } from "lucide-react"

interface AnalyticsMetric {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: string
}

const metricIcons: Record<string, React.ElementType> = {
  views: Eye, clicks: MousePointerClick, duration: Clock, users: Users,
}

interface AnalyticsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  metrics: AnalyticsMetric[]
}

const AnalyticsCard = React.forwardRef<HTMLDivElement, AnalyticsCardProps>(
  ({ className, title = "Analytics", metrics, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader className="pb-3">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {metrics.map((m, i) => {
            const Icon = metricIcons[m.icon] || TrendingUp
            return (
              <div key={m.label} className={cn("flex items-center justify-between px-4 py-3", i < metrics.length - 1 && "border-b border-border")}>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-[13px] text-muted-foreground">{m.label}</p>
                    <p className="text-sm font-semibold">{m.value}</p>
                  </div>
                </div>
                <div className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium", m.trend === "up" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400")}>
                  {m.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {m.change}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    )
  }
)
AnalyticsCard.displayName = "AnalyticsCard"

export { AnalyticsCard }
export type { AnalyticsMetric }
