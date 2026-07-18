"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Star } from "lucide-react"

interface RatingProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  size?: "sm" | "default"
  readonly?: boolean
  onValueChange?: (value: number) => void
}

const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  ({ className, value, max = 5, size = "default", readonly = false, onValueChange, ...props }, ref) => {
    const [hoverValue, setHoverValue] = React.useState<number | null>(null)
    const displayValue = hoverValue ?? value

    const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-0.5", className)}
        onMouseLeave={() => !readonly && setHoverValue(null)}
        {...props}
      >
        {Array.from({ length: max }, (_, i) => {
          const starIndex = i + 1
          const filled = starIndex <= displayValue
          return (
            <button
              key={i}
              type="button"
              disabled={readonly}
              onClick={() => !readonly && onValueChange?.(starIndex)}
              onMouseEnter={() => !readonly && setHoverValue(starIndex)}
              className={cn(
                "rounded-sm transition-colors",
                !readonly && "cursor-pointer hover:scale-110",
                readonly && "cursor-default"
              )}
            >
              <Star
                className={cn(
                  iconSize,
                  filled ? "fill-accent text-accent" : "fill-none text-muted-foreground"
                )}
                strokeWidth={1.5}
              />
            </button>
          )
        })}
      </div>
    )
  }
)
Rating.displayName = "Rating"

export { Rating }
