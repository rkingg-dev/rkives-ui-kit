import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

interface TestimonialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string
  author: string
  title?: string
  avatar?: string
  rating?: number
}

const TestimonialCard = React.forwardRef<HTMLDivElement, TestimonialCardProps>(
  ({ className, quote, author, title, avatar, rating, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("flex flex-col", className)} {...props}>
        <CardContent className="flex flex-1 flex-col p-5">
          {rating && (
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < rating ? "fill-accent text-accent" : "fill-none text-muted-foreground"
                  )}
                  strokeWidth={1.5}
                />
              ))}
            </div>
          )}
          <p className="flex-1 text-[13px] leading-6 text-foreground">&ldquo;{quote}&rdquo;</p>
          <div className="mt-4 flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={avatar} alt={author} />
              <AvatarFallback className="bg-secondary text-[11px] font-medium text-foreground">
                {author.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[13px] font-medium text-foreground">{author}</p>
              {title && <p className="text-[11px] text-muted-foreground">{title}</p>}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }
)
TestimonialCard.displayName = "TestimonialCard"

export { TestimonialCard }
