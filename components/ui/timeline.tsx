"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TimelineItemData {
  title: string
  description?: string
  time?: string
  icon?: React.ReactNode
}

interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: TimelineItemData[]
}

interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {}

interface TimelineDotProps extends React.HTMLAttributes<HTMLDivElement> {}

interface TimelineContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const TimelineContext = React.createContext<{ isLast: boolean }>({ isLast: false })

const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ className, items, children, ...props }, ref) => {
    if (items) {
      return (
        <div ref={ref} className={cn("relative space-y-0", className)} {...props}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <TimelineContext.Provider key={index} value={{ isLast }}>
                <div className="relative flex gap-4 pb-6">
                  {!isLast && (
                    <div className="absolute left-[11px] top-6 h-full w-[1px] bg-border" />
                  )}
                  <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-card">
                    {item.icon || <div className="h-2 w-2 rounded-full bg-accent" />}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[13px] font-medium text-foreground">{item.title}</p>
                      {item.time && (
                        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{item.time}</span>
                      )}
                    </div>
                    {item.description && (
                      <p className="mt-0.5 text-[13px] text-muted-foreground">{item.description}</p>
                    )}
                  </div>
                </div>
              </TimelineContext.Provider>
            )
          })}
        </div>
      )
    }

    return (
      <div ref={ref} className={cn("relative space-y-0", className)} {...props}>
        {children}
      </div>
    )
  }
)
Timeline.displayName = "Timeline"

const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <TimelineContext.Consumer>
        {({ isLast }) => (
          <div ref={ref} className={cn("relative flex gap-4 pb-6", className)} {...props}>
            {!isLast && (
              <div className="absolute left-[11px] top-6 h-full w-[1px] bg-border" />
            )}
            {children}
          </div>
        )}
      </TimelineContext.Consumer>
    )
  }
)
TimelineItem.displayName = "TimelineItem"

const TimelineDot = React.forwardRef<HTMLDivElement, TimelineDotProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-card",
        className
      )}
      {...props}
    >
      <div className="h-2 w-2 rounded-full bg-current" />
    </div>
  )
)
TimelineDot.displayName = "TimelineDot"

const TimelineContent = React.forwardRef<HTMLDivElement, TimelineContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("min-w-0 flex-1 pt-0.5", className)} {...props} />
  )
)
TimelineContent.displayName = "TimelineContent"

export { Timeline, TimelineItem, TimelineDot, TimelineContent, type TimelineItemData }
