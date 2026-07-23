import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Bolt, Shield, Zap, Globe, Lock, BarChart3, Users, Bell } from "lucide-react"

const featureIcons: Record<string, React.ElementType> = {
  bolt: Bolt, shield: Shield, zap: Zap, globe: Globe,
  lock: Lock, analytics: BarChart3, users: Users, bell: Bell,
}

interface Feature {
  icon: string
  title: string
  description: string
}

interface FeatureGridProps extends React.HTMLAttributes<HTMLDivElement> {
  features: Feature[]
}

const FeatureGrid = React.forwardRef<HTMLDivElement, FeatureGridProps>(
  ({ className, features, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)} {...props}>
        {features.map((f, i) => {
          const Icon = featureIcons[f.icon] || Bolt
          return (
            <Card key={i} className="group border-border/50 transition-colors hover:border-border">
              <CardContent className="p-4">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-4.5 w-4.5 text-primary" />
                </div>
                <h3 className="mb-1 text-sm font-medium">{f.title}</h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{f.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    )
  }
)
FeatureGrid.displayName = "FeatureGrid"

export { FeatureGrid }
export type { Feature }
