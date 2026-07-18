import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus, type LucideIcon } from "lucide-react"

interface Stat {
  label: string
  value: string
  change?: string
  trend?: "up" | "down" | "neutral"
  icon?: LucideIcon
}

interface StatsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  stats: Stat[]
}

const StatsRow = React.forwardRef<HTMLDivElement, StatsRowProps>(
  ({ className, stats, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-4",
          stats.length <= 4 && "grid-cols-2 lg:grid-cols-4",
          stats.length === 5 && "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
          stats.length >= 6 && "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
          className
        )}
        {...props}
      >
        {stats.map((stat) => {
          const TrendIcon =
            stat.trend === "up" ? TrendingUp : stat.trend === "down" ? TrendingDown : Minus
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] text-muted-foreground">{stat.label}</p>
                  {stat.icon && (
                    <stat.icon className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  )}
                </div>
                <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                  {stat.value}
                </p>
                {stat.change && (
                  <div className="mt-1 flex items-center gap-1">
                    <TrendIcon
                      className={cn(
                        "h-3 w-3",
                        stat.trend === "up" && "text-emerald-600",
                        stat.trend === "down" && "text-red-600",
                        stat.trend === "neutral" && "text-muted-foreground"
                      )}
                    />
                    <span
                      className={cn(
                        "text-[11px] font-medium",
                        stat.trend === "up" && "text-emerald-600",
                        stat.trend === "down" && "text-red-600",
                        stat.trend === "neutral" && "text-muted-foreground"
                      )}
                    >
                      {stat.change}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    )
  }
)
StatsRow.displayName = "StatsRow"

export { StatsRow, type Stat }
