import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Clock, ArrowRight } from "lucide-react"

interface BlogCardData {
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: string
}

const thumbnails = [
  "from-sky-500/20 to-blue-600/20 bg-gradient-to-br",
  "from-emerald-500/20 to-teal-600/20 bg-gradient-to-br",
  "from-violet-500/20 to-purple-600/20 bg-gradient-to-br",
  "from-rose-500/20 to-pink-600/20 bg-gradient-to-br",
  "from-amber-500/20 to-orange-600/20 bg-gradient-to-br",
]

const patterns = [
  "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)",
  "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
  "radial-gradient(circle at 50% 80%, rgba(255,255,255,0.05) 0%, transparent 50%)",
]

function getStyle(title: string) {
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = ((hash << 5) - hash) + title.charCodeAt(i)
  return {
    bg: thumbnails[Math.abs(hash) % thumbnails.length],
    pattern: patterns[Math.abs(hash) % patterns.length],
  }
}

function BlogCardInner({ data }: { data: BlogCardData }) {
  const style = getStyle(data.title)
  return (
    <Card className="group flex flex-col overflow-hidden">
      <div className={cn("flex h-36 items-end justify-start p-4", style.bg)} style={{ backgroundImage: style.pattern }}>
        <Badge variant="secondary" className="border-border bg-background/80 text-[11px] backdrop-blur-sm">
          {data.category}
        </Badge>
      </div>
      <CardContent className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 text-sm font-medium leading-snug">{data.title}</h3>
        <p className="mb-3 text-[13px] leading-5 text-muted-foreground">{data.excerpt}</p>
        <div className="mb-3 flex flex-wrap items-center gap-3 text-[13px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            {data.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {data.readTime}
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-[13px] text-muted-foreground">By {data.author}</span>
          <span className="flex items-center gap-1 text-[13px] text-accent">
            Read more <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

interface BlogCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  blogs: BlogCardData[]
}

const BlogCards = React.forwardRef<HTMLDivElement, BlogCardsProps>(
  ({ className, blogs, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("grid gap-4 sm:grid-cols-3", className)} {...props}>
        {blogs.map((blog) => (
          <BlogCardInner key={blog.title} data={blog} />
        ))}
      </div>
    )
  }
)
BlogCards.displayName = "BlogCards"

export { BlogCards }
export type { BlogCardData }
