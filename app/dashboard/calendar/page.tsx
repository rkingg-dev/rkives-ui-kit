"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin } from "lucide-react"

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

interface CalendarEvent {
  title: string
  color: string
  time?: string
  location?: string
  attendees?: string[]
}

const SAMPLE_EVENTS: Record<string, CalendarEvent[]> = {
  "2026-07-17": [
    { title: "Team standup", color: "bg-accent", time: "9:00 AM", attendees: ["AL", "KM"] },
    { title: "Design review", color: "bg-emerald-500", time: "2:00 PM", location: "Zoom", attendees: ["SK", "JR"] },
  ],
  "2026-07-18": [
    { title: "Sprint planning", color: "bg-accent-secondary", time: "10:00 AM", attendees: ["AL", "KM", "JR"] },
  ],
  "2026-07-21": [{ title: "1:1 with manager", color: "bg-accent", time: "3:00 PM" }],
  "2026-07-23": [
    { title: "Release v2.0", color: "bg-emerald-500", time: "All day" },
    { title: "Demo day", color: "bg-amber-500", time: "4:00 PM", location: "Main office" },
  ],
  "2026-07-25": [{ title: "Friday retro", color: "bg-accent", time: "11:00 AM", attendees: ["AL"] }],
}

const upcomingEvents = [
  { title: "Team standup", date: "Today", time: "9:00 AM", color: "bg-accent", attendees: ["AL", "KM"] },
  { title: "Design review", date: "Today", time: "2:00 PM", color: "bg-emerald-500", attendees: ["SK", "JR"] },
  { title: "Sprint planning", date: "Tomorrow", time: "10:00 AM", color: "bg-accent-secondary", attendees: ["AL", "KM", "JR"] },
  { title: "Release v2.0", date: "Jul 23", time: "All day", color: "bg-emerald-500" },
  { title: "Demo day", date: "Jul 23", time: "4:00 PM", color: "bg-amber-500" },
]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

function formatDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

export default function CalendarPage() {
  const today = new Date()
  const [year, setYear] = React.useState(today.getFullYear())
  const [month, setMonth] = React.useState(today.getMonth())

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(year - 1) }
    else setMonth(month - 1)
  }

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(year + 1) }
    else setMonth(month + 1)
  }

  const monthName = new Date(year, month).toLocaleString("default", { month: "long", year: "numeric" })

  return (
    <TooltipProvider>
      <div className="mx-auto max-w-5xl space-y-6 p-6">
        {/* Breadcrumb */}
        <Breadcrumb>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span>Calendar</span>
          </BreadcrumbItem>
        </Breadcrumb>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Calendar</h1>
            <p className="text-sm text-muted-foreground">View and manage your schedule.</p>
          </div>
          <Button size="sm">
            <CalendarIcon className="mr-1.5 h-3.5 w-3.5" />
            New Event
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Calendar grid */}
          <Card className="lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle>{monthName}</CardTitle>
              <div className="flex items-center gap-1">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" onClick={prevMonth}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Previous month</TooltipContent>
                </Tooltip>
                <Button variant="ghost" size="sm" onClick={() => { setYear(today.getFullYear()); setMonth(today.getMonth()) }}>
                  Today
                </Button>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" onClick={nextMonth}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Next month</TooltipContent>
                </Tooltip>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-px">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="py-2 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-px">
                {Array.from({ length: firstDay }, (_, i) => (
                  <div key={`empty-${i}`} className="min-h-[80px] bg-secondary/30" />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const day = i + 1
                  const dateKey = formatDate(year, month, day)
                  const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
                  const events = SAMPLE_EVENTS[dateKey] || []
                  return (
                    <Tooltip key={day}>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "min-h-[80px] border-t border-border p-1.5 transition-colors hover:bg-selection cursor-pointer",
                            isToday && "bg-accent/5"
                          )}
                        >
                          <span
                            className={cn(
                              "inline-flex h-6 w-6 items-center justify-center rounded-full text-[13px] font-medium",
                              isToday && "bg-accent text-accent-foreground"
                            )}
                          >
                            {day}
                          </span>
                          <div className="mt-1 space-y-0.5">
                            {events.map((event, idx) => (
                              <div
                                key={idx}
                                className={cn(
                                  "truncate rounded px-1 py-0.5 text-[10px] font-medium text-white",
                                  event.color
                                )}
                              >
                                {event.title}
                              </div>
                            ))}
                          </div>
                        </div>
                      </TooltipTrigger>
                      {events.length > 0 && (
                        <TooltipContent>
                          <div className="space-y-1">
                            {events.map((event, idx) => (
                              <div key={idx} className="text-xs">
                                <span className="font-medium">{event.title}</span>
                                {event.time && <span className="text-muted-foreground"> · {event.time}</span>}
                              </div>
                            ))}
                          </div>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming events sidebar */}
          <Card>
            <CardHeader className="p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
                <Badge variant="outline" size="sm">{upcomingEvents.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="space-y-3">
                {upcomingEvents.map((event, i) => (
                  <div key={i}>
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${event.color}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-medium">{event.title}</p>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <span className="flex items-center gap-0.5">
                            <CalendarIcon className="h-2.5 w-2.5" />
                            {event.date}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <Clock className="h-2.5 w-2.5" />
                            {event.time}
                          </span>
                        </div>
                        {event.attendees && (
                          <div className="mt-1 flex -space-x-1">
                            {event.attendees.map((a) => (
                              <Avatar key={a} className="h-4 w-4 border border-background">
                                <AvatarFallback className="text-[7px]">{a}</AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    {i < upcomingEvents.length - 1 && <Separator className="mt-3" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  )
}
