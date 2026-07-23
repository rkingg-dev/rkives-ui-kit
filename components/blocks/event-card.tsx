import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, Clock, MapPin, Users } from "lucide-react"

interface EventCardData {
  title: string
  date: string
  time: string
  location: string
  price: string
  category: string
  attendees: number
}

const borders = [
  "border-l-violet-500",
  "border-l-emerald-500",
  "border-l-sky-500",
  "border-l-rose-500",
  "border-l-amber-500",
  "border-l-cyan-500",
]

function getBorder(title: string) {
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = ((hash << 5) - hash) + title.charCodeAt(i)
  return borders[Math.abs(hash) % borders.length]
}

const monthColor = [
  "text-violet-400",
  "text-emerald-400",
  "text-sky-400",
  "text-rose-400",
  "text-amber-400",
  "text-cyan-400",
]

function getMonthColor(title: string) {
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = ((hash << 5) - hash) + title.charCodeAt(i)
  return monthColor[Math.abs(hash) % monthColor.length]
}

function EventCardInner({ data }: { data: EventCardData }) {
  const [month, day] = data.date.split(" ")
  return (
    <Card className={cn("flex flex-col overflow-hidden border-l-2", getBorder(data.title))}>
      <CardContent className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex items-start justify-between">
          <div className="text-center">
            <p className={cn("text-xs font-semibold uppercase tracking-wider", getMonthColor(data.title))}>{month}</p>
            <p className="text-2xl font-semibold tracking-tight">{day}</p>
          </div>
          <Badge variant="secondary" className="border-border text-[11px]">
            {data.category}
          </Badge>
        </div>
        <h3 className="mb-3 text-sm font-medium leading-snug">{data.title}</h3>
        <div className="mb-3 space-y-1.5 text-[13px] text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <Clock className="h-3 w-3" />
            {data.time}
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3" />
            {data.location}
          </p>
          <p className="flex items-center gap-1.5">
            <Users className="h-3 w-3" />
            {data.attendees.toLocaleString()} attending
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-base font-semibold">{data.price}</span>
          <Button size="sm">Register</Button>
        </div>
      </CardContent>
    </Card>
  )
}

interface EventCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  events: EventCardData[]
}

const EventCards = React.forwardRef<HTMLDivElement, EventCardsProps>(
  ({ className, events, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("grid gap-4 sm:grid-cols-3", className)} {...props}>
        {events.map((event) => (
          <EventCardInner key={event.title} data={event} />
        ))}
      </div>
    )
  }
)
EventCards.displayName = "EventCards"

export { EventCards }
export type { EventCardData }
