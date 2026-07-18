"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { EmptyState } from "@/components/ui/empty-state"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import {
  Search,
  Plus,
  Inbox,
  Star,
  Mail,
  MailOpen,
  Trash2,
  Reply,
  Forward,
  Archive,
  MoreHorizontal,
} from "lucide-react"

type MessageStatus = "unread" | "read"

interface Message {
  id: number
  name: string
  initials: string
  subject: string
  preview: string
  body: string
  date: string
  status: MessageStatus
  starred?: boolean
  labels?: string[]
}

const messages: Message[] = [
  {
    id: 1,
    name: "Sophia Chen",
    initials: "SC",
    subject: "Q4 Campaign Assets",
    preview: "Hey, I've uploaded the latest campaign assets for Q4. Let me know if you need any adjustments to the creative direction.",
    body: "Hey,\n\nI've uploaded the latest campaign assets for Q4. Let me know if you need any adjustments to the creative direction.\n\nThe package includes:\n- 5 banner variations (leaderboard, skyscraper, rectangle)\n- 3 social media templates\n- Updated brand guidelines PDF\n\nI'll be offline tomorrow but feel free to leave comments.\n\nBest,\nSophia",
    date: "2h ago",
    status: "unread",
    labels: ["design", "campaign"],
  },
  {
    id: 2,
    name: "Marcus Johnson",
    initials: "MJ",
    subject: "Re: Budget Approval",
    preview: "The budget has been approved for the new initiative. We can move forward with the plan we discussed last week.",
    body: "The budget has been approved for the new initiative. We can move forward with the plan we discussed last week.\n\nKey numbers:\n- Total allocated: $45,000\n- Q3: $20,000\n- Q4: $25,000\n\nLet's schedule a kickoff meeting for next Tuesday.",
    date: "5h ago",
    status: "read",
    labels: ["finance"],
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    initials: "ER",
    subject: "Design System Updates",
    preview: "Just pushed the latest design system updates. The new component library includes improved typography and spacing tokens.",
    body: "Just pushed the latest design system updates. The new component library includes improved typography and spacing tokens.\n\nChanges:\n- Updated color palette for better accessibility\n- New spacing scale (4px base unit)\n- Revised component variants\n- Dark mode improvements\n\nCheck the Figma link for the full changelog.",
    date: "1d ago",
    status: "unread",
    starred: true,
    labels: ["design", "urgent"],
  },
  {
    id: 4,
    name: "David Kim",
    initials: "DK",
    subject: "Meeting Tomorrow",
    preview: "Reminder about our 10 AM meeting tomorrow. We'll be discussing the roadmap for next quarter's deliverables.",
    body: "Reminder about our 10 AM meeting tomorrow. We'll be discussing the roadmap for next quarter's deliverables.\n\nAgenda:\n1. Review Q2 performance\n2. Q3 planning priorities\n3. Resource allocation\n4. Timeline review\n\nPlease come prepared with your team's updates.",
    date: "1d ago",
    status: "read",
    labels: ["meeting"],
  },
  {
    id: 5,
    name: "Aisha Patel",
    initials: "AP",
    subject: "New Feature Request",
    preview: "The client has requested a new analytics dashboard feature. Here are the requirements they sent over this morning.",
    body: "The client has requested a new analytics dashboard feature. Here are the requirements they sent over this morning.\n\nCore features:\n- Real-time data visualization\n- Custom date range filtering\n- Export to PDF/CSV\n- Team performance metrics\n\nTimeline: 3 weeks\nPriority: High",
    date: "2d ago",
    status: "unread",
    labels: ["feature", "client"],
  },
  {
    id: 6,
    name: "Liam O'Brien",
    initials: "LO",
    subject: "Weekly Standup Notes",
    preview: "Here are the notes from today's standup. Key items: API integration is on track, design review scheduled for Thursday.",
    body: "Here are the notes from today's standup.\n\nKey items:\n- API integration is on track (80% complete)\n- Design review scheduled for Thursday\n- Bug fix for login issue deployed\n- Performance optimization in progress\n\nBlockers: None currently",
    date: "3d ago",
    status: "read",
    labels: ["standup"],
  },
  {
    id: 7,
    name: "Zoe Williams",
    initials: "ZW",
    subject: "Project Timeline Update",
    preview: "The timeline has shifted by two weeks due to the additional scope. New milestones are reflected in the attached document.",
    body: "The timeline has shifted by two weeks due to the additional scope. New milestones are reflected in the attached document.\n\nUpdated timeline:\n- Phase 1: Jul 15 - Jul 30\n- Phase 2: Aug 1 - Aug 15\n- Phase 3: Aug 16 - Aug 30\n- Launch: Sep 5\n\nLet me know if you have any concerns.",
    date: "4d ago",
    status: "unread",
    labels: ["timeline"],
  },
]

export default function InboxPage() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "starred">("all")
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)

  const filtered = messages.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.preview.toLowerCase().includes(search.toLowerCase())
    if (activeTab === "unread") return matchesSearch && m.status === "unread"
    if (activeTab === "starred") return matchesSearch && m.starred
    return matchesSearch
  })

  const unreadCount = messages.filter((m) => m.status === "unread").length
  const starredCount = messages.filter((m) => m.starred).length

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
            <span>Inbox</span>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Page header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
              <Inbox className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                Inbox
              </h1>
              <p className="text-sm text-muted-foreground">
                {unreadCount} unread message{unreadCount !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <Archive className="mr-1.5 h-3.5 w-3.5" />
                  Archive
                </Button>
              </TooltipTrigger>
              <TooltipContent>Archive selected messages</TooltipContent>
            </Tooltip>
            <Button size="sm">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Compose
            </Button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                  <Mail className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="text-[13px] text-muted-foreground">Total Messages</p>
                  <p className="font-mono text-lg font-bold">{messages.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                  <MailOpen className="h-4 w-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-[13px] text-muted-foreground">Unread</p>
                  <p className="font-mono text-lg font-bold">{unreadCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                  <Star className="h-4 w-4 text-amber-500" />
                </div>
                <div>
                  <p className="text-[13px] text-muted-foreground">Starred</p>
                  <p className="font-mono text-lg font-bold">{starredCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search + Tabs */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
            <TabsList className="h-8">
              <TabsTrigger value="all" className="px-3 text-xs">All</TabsTrigger>
              <TabsTrigger value="unread" className="px-3 text-xs">
                Unread
                {unreadCount > 0 && <Badge variant="default" size="sm" className="ml-1.5">{unreadCount}</Badge>}
              </TabsTrigger>
              <TabsTrigger value="starred" className="px-3 text-xs">
                Starred
                {starredCount > 0 && <Badge variant="default" size="sm" className="ml-1.5">{starredCount}</Badge>}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search messages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 sm:w-64"
            />
          </div>
        </div>

        {/* Messages card */}
        <Card>
          <CardContent className="p-0">
            {filtered.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title={activeTab === "unread" ? "No unread messages" : activeTab === "starred" ? "No starred messages" : "No messages found"}
                description={search ? `No results for "${search}"` : "Your inbox is empty."}
                action={
                  search ? (
                    <Button variant="outline" size="sm" onClick={() => setSearch("")}>
                      Clear search
                    </Button>
                  ) : undefined
                }
              />
            ) : (
              <div className="divide-y divide-border">
                {filtered.map((message) => (
                  <div
                    key={message.id}
                    className={`group flex items-start gap-4 px-4 py-3 transition-colors hover:bg-selection/50 cursor-pointer ${
                      message.status === "unread" ? "bg-accent/[0.03]" : ""
                    }`}
                    onClick={() => setSelectedMessage(message)}
                  >
                    <Avatar className="mt-0.5 h-9 w-9 shrink-0">
                      <AvatarFallback className="text-xs">{message.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm ${message.status === "unread" ? "font-semibold" : ""}`}>
                          {message.name}
                        </span>
                        {message.starred && <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />}
                        {message.labels?.map((label) => (
                          <Badge key={label} variant="outline" size="sm" className="hidden sm:inline-flex">
                            {label}
                          </Badge>
                        ))}
                      </div>
                      <p className="truncate text-sm text-foreground">{message.subject}</p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">{message.preview}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="whitespace-nowrap text-xs text-muted-foreground">{message.date}</span>
                      {message.status === "unread" ? (
                        <Badge variant="default" size="sm">New</Badge>
                      ) : (
                        <Badge variant="outline" size="sm" className="border-border">Read</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Showing {filtered.length} of {messages.length} messages
        </p>

        {/* Message preview dialog */}
        <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="text-xs">{selectedMessage?.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <DialogTitle className="text-sm">{selectedMessage?.subject}</DialogTitle>
                  <DialogDescription className="text-xs">
                    From {selectedMessage?.name} · {selectedMessage?.date}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            <Separator />
            <div className="whitespace-pre-wrap text-sm text-muted-foreground leading-relaxed">
              {selectedMessage?.body}
            </div>
            <Separator />
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Reply className="mr-1.5 h-3.5 w-3.5" />
                Reply
              </Button>
              <Button size="sm" variant="outline">
                <Forward className="mr-1.5 h-3.5 w-3.5" />
                Forward
              </Button>
              <Button size="sm" variant="ghost" className="ml-auto text-destructive">
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                Delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}
