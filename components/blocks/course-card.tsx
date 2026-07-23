import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Star, User, BookOpen } from "lucide-react"

interface CourseCardData {
  title: string
  instructor: string
  category: string
  rating: number
  students: number
  lessons: number
  duration: string
  price: string
  originalPrice?: string
}

const gradients = [
  "from-violet-600 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-rose-600",
  "from-sky-500 to-blue-600",
  "from-pink-500 to-purple-600",
  "from-amber-500 to-orange-600",
]

function getGradient(title: string) {
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = ((hash << 5) - hash) + title.charCodeAt(i)
  return gradients[Math.abs(hash) % gradients.length]
}

function CourseCardInner({ data }: { data: CourseCardData }) {
  return (
    <Card className="group flex flex-col overflow-hidden">
      <div className={cn("relative flex h-36 items-end justify-start bg-gradient-to-br p-4", getGradient(data.title))}>
        <Badge variant="secondary" className="border-border bg-background/80 text-[11px] backdrop-blur-sm">
          {data.category}
        </Badge>
      </div>
      <CardContent className="flex flex-1 flex-col p-4">
        <h3 className="mb-3 text-sm font-medium leading-snug">{data.title}</h3>
        <div className="mb-3 flex items-center gap-2 text-[13px] text-muted-foreground">
          <User className="h-3 w-3" />
          <span>{data.instructor}</span>
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-3 text-[13px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-accent text-accent" />
            {data.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            {data.lessons} lessons
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {data.duration}
          </span>
        </div>
        <div className="mb-3 flex items-center gap-2">
          <span className="text-base font-semibold">{data.price}</span>
          {data.originalPrice && (
            <span className="text-[13px] text-muted-foreground line-through">{data.originalPrice}</span>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-[13px] text-muted-foreground">{data.students.toLocaleString()} students</span>
          <Button size="sm">Enroll now</Button>
        </div>
      </CardContent>
    </Card>
  )
}

interface CourseCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  courses: CourseCardData[]
}

const CourseCards = React.forwardRef<HTMLDivElement, CourseCardsProps>(
  ({ className, courses, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("grid gap-4 sm:grid-cols-3", className)} {...props}>
        {courses.map((course) => (
          <CourseCardInner key={course.title} data={course} />
        ))}
      </div>
    )
  }
)
CourseCards.displayName = "CourseCards"

export { CourseCards }
export type { CourseCardData }
