import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

interface PricingTier {
  name: string
  price: string
  period?: string
  description?: string
  features: string[]
  highlighted?: boolean
  cta?: string
}

interface PricingTableProps extends React.HTMLAttributes<HTMLDivElement> {
  tiers: PricingTier[]
  onCtaClick?: (tier: PricingTier) => void
}

const PricingTable = React.forwardRef<HTMLDivElement, PricingTableProps>(
  ({ className, tiers, onCtaClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-4",
          tiers.length === 2 && "max-w-2xl grid-cols-1 md:grid-cols-2",
          tiers.length === 3 && "max-w-4xl grid-cols-1 md:grid-cols-3",
          tiers.length >= 4 && "max-w-6xl grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
          tiers.length === 1 && "max-w-sm mx-auto grid-cols-1",
          className
        )}
        {...props}
      >
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              "relative flex flex-col",
              tier.highlighted && "border-accent shadow-sm"
            )}
          >
            {tier.highlighted && (
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                <Badge variant="default">Most Popular</Badge>
              </div>
            )}
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              {tier.description && (
                <p className="text-[13px] text-muted-foreground">{tier.description}</p>
              )}
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-[13px] text-muted-foreground">/{tier.period}</span>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <ul className="flex-1 space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[13px] text-foreground">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.highlighted ? "default" : "secondary"}
                className="mt-4 w-full"
                onClick={() => onCtaClick?.(tier)}
              >
                {tier.cta || "Get started"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }
)
PricingTable.displayName = "PricingTable"

export { PricingTable, type PricingTier }
