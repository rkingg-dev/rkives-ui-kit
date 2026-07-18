"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import {
  Plus,
  MoreHorizontal,
  Calendar,
  Clock,
  MessageSquare,
  Paperclip,
  CheckCircle2,
} from "lucide-react"

type Priority = "urgent" | "medium" | "low"
type Label = "design" | "backend" | "frontend" | "docs" | "devops"

type Task = {
  id: string
  title: string
  priority: Priority
  labels: Label[]
  assignee: string
  dueDate?: string
  comments?: number
  attachments?: number
}

type Column = {
  id: string
  title: string
  icon: React.ElementType
  tasks: Task[]
}

const priorityConfig: Record<Priority, { label: string; variant: "destructive" | "warning" | "secondary" }> = {
  urgent: { label: "Urgent", variant: "destructive" },
  medium: { label: "Medium", variant: "warning" },
  low: { label: "Low", variant: "secondary" },
}

const labelConfig: Record<Label, { label: string; color: string }> = {
  design: { label: "Design", color: "bg-pink-500/10 text-pink-600" },
  backend: { label: "Backend", color: "bg-blue-500/10 text-blue-600" },
  frontend: { label: "Frontend", color: "bg-emerald-500/10 text-emerald-600" },
  docs: { label: "Docs", color: "bg-amber-500/10 text-amber-600" },
  devops: { label: "DevOps", color: "bg-purple-500/10 text-purple-600" },
}

const columns: Column[] = [
  {
    id: "backlog",
    title: "Backlog",
    icon: Clock,
    tasks: [
      { id: "b1", title: "Design system color tokens", priority: "medium", labels: ["design"], assignee: "AL", comments: 3 },
      { id: "b2", title: "Rewrite API client", priority: "low", labels: ["backend"], assignee: "KM", dueDate: "Jul 25" },
      { id: "b3", title: "Research auth providers", priority: "low", labels: ["backend", "docs"], assignee: "JR" },
      { id: "b4", title: "Plan Q3 roadmap", priority: "medium", labels: ["docs"], assignee: "AL", attachments: 2 },
    ],
  },
  {
    id: "in_progress",
    title: "In Progress",
    icon: Clock,
    tasks: [
      { id: "p1", title: "User avatar component", priority: "urgent", labels: ["frontend", "design"], assignee: "SK", comments: 5, dueDate: "Jul 18" },
      { id: "p2", title: "Migration guide docs", priority: "medium", labels: ["docs"], assignee: "KM", comments: 1 },
      { id: "p3", title: "Notification preferences", priority: "urgent", labels: ["frontend"], assignee: "JR", comments: 2 },
    ],
  },
  {
    id: "review",
    title: "Review",
    icon: MessageSquare,
    tasks: [
      { id: "r1", title: "Dark mode v2", priority: "medium", labels: ["frontend", "design"], assignee: "SK", comments: 8, attachments: 1 },
      { id: "r2", title: "Export CSV feature", priority: "low", labels: ["frontend"], assignee: "AL" },
      { id: "r3", title: "Pricing page redesign", priority: "urgent", labels: ["design", "frontend"], assignee: "KM", comments: 4, dueDate: "Jul 20" },
    ],
  },
  {
    id: "done",
    title: "Done",
    icon: CheckCircle2,
    tasks: [
      { id: "d1", title: "Dashboard charts", priority: "medium", labels: ["frontend"], assignee: "JR", comments: 6 },
      { id: "d2", title: "Onboarding flow", priority: "urgent", labels: ["frontend", "design"], assignee: "SK", comments: 12, attachments: 3 },
      { id: "d3", title: "Email templates", priority: "low", labels: ["frontend"], assignee: "AL", comments: 2 },
      { id: "d4", title: "Footer links", priority: "low", labels: ["frontend"], assignee: "KM" },
    ],
  },
]

const teamMembers = [
  { initials: "AL", name: "Alex Lee" },
  { initials: "KM", name: "Kim Martinez" },
  { initials: "JR", name: "Jordan Rivera" },
  { initials: "SK", name: "Sam Kim" },
]

export default function KanbanPage() {
  return (
    <TooltipProvider>
      <div className="mx-auto max-w-6xl space-y-6 p-6">
        {/* Breadcrumb */}
        <Breadcrumb>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span>Kanban</span>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Page header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Kanban Board</h1>
            <p className="text-sm text-muted-foreground">Track and manage your team&apos;s tasks.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {teamMembers.map((member) => (
                <Tooltip key={member.initials}>
                  <TooltipTrigger asChild>
                    <Avatar className="h-7 w-7 border-2 border-background">
                      <AvatarFallback className="text-[10px]">{member.initials}</AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>{member.name}</TooltipContent>
                </Tooltip>
              ))}
            </div>
            <Button size="sm">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Task
            </Button>
          </div>
        </div>

        {/* Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => {
            const Icon = column.icon
            return (
              <div key={column.id} className="w-72 shrink-0">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <CardTitle className="text-sm">{column.title}</CardTitle>
                      <Badge variant="outline" size="sm">{column.tasks.length}</Badge>
                    </div>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="rounded-md p-1 text-muted-foreground hover:text-foreground">
                          <MoreHorizontal className="h-3 w-3" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Column options</TooltipContent>
                    </Tooltip>
                  </CardHeader>
                  <CardContent className="px-3 pb-3">
                    <ScrollArea className="h-[calc(100vh-340px)]">
                      <div className="space-y-2">
                        {column.tasks.map((task) => (
                          <Card key={task.id} className="border-border/50 hover:border-border transition-colors">
                            <CardContent className="p-3">
                              <div className="mb-2 flex items-start justify-between gap-2">
                                <p className="text-xs font-medium leading-snug">{task.title}</p>
                              </div>
                              <div className="mb-2 flex flex-wrap gap-1">
                                {task.labels.map((label) => (
                                  <span
                                    key={label}
                                    className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium ${labelConfig[label].color}`}
                                  >
                                    {labelConfig[label].label}
                                  </span>
                                ))}
                              </div>
                              <Separator className="mb-2" />
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Badge variant={priorityConfig[task.priority].variant} size="sm">
                                    {priorityConfig[task.priority].label}
                                  </Badge>
                                  {task.dueDate && (
                                    <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                      <Calendar className="h-2.5 w-2.5" />
                                      {task.dueDate}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {task.comments && task.comments > 0 && (
                                    <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                      <MessageSquare className="h-2.5 w-2.5" />
                                      {task.comments}
                                    </span>
                                  )}
                                  {task.attachments && task.attachments > 0 && (
                                    <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                      <Paperclip className="h-2.5 w-2.5" />
                                      {task.attachments}
                                    </span>
                                  )}
                                  <Avatar className="h-5 w-5">
                                    <AvatarFallback className="text-[9px]">{task.assignee}</AvatarFallback>
                                  </Avatar>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </TooltipProvider>
  )
}
