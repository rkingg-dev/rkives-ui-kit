"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  items: FAQItem[]
}

const FAQSection = React.forwardRef<HTMLDivElement, FAQSectionProps>(
  ({ className, items, ...props }, ref) => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null)

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardContent className="p-0">
          {items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} className={cn("border-b border-border last:border-b-0")}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-medium transition-colors hover:bg-accent/5"
                >
                  {item.question}
                  <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-0">
                    <p className="text-[13px] leading-relaxed text-muted-foreground">{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </CardContent>
      </Card>
    )
  }
)
FAQSection.displayName = "FAQSection"

export { FAQSection }
export type { FAQItem }
