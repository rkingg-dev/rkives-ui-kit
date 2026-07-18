"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Timeline, TimelineItem, TimelineDot, TimelineContent } from "@/components/ui/timeline"
import {
  User,
  Globe,
  Shield,
  Activity,
  Camera,
  Link as LinkIcon,
  MapPin,
  Calendar,
} from "lucide-react"

function SettingsSection({
  title,
  desc,
  children,
}: {
  title: string
  desc: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-6 border-b border-border px-8 py-10 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div>
        <h2 className="text-base font-medium">{title}</h2>
        <p className="mt-1 max-w-sm text-[13px] leading-5 text-muted-foreground">{desc}</p>
      </div>
      <div>{children}</div>
    </section>
  )
}

const teamMembers = [
  { initials: "AL", name: "Alex Lee", role: "Admin" },
  { initials: "KM", name: "Kim Martinez", role: "Editor" },
  { initials: "JR", name: "Jordan Rivera", role: "Viewer" },
  { initials: "SK", name: "Sam Kim", role: "Editor" },
  { initials: "MC", name: "Morgan Chen", role: "Viewer" },
]

const activityLog = [
  { title: "Updated profile bio", time: "2 hours ago", type: "profile" as const },
  { title: "Changed password", time: "Yesterday", type: "security" as const },
  { title: "Joined project: rkives-ui-kit", time: "Jul 10, 2026", type: "project" as const },
  { title: "Enabled 2FA", time: "Jul 8, 2026", type: "security" as const },
  { title: "Created account", time: "Jul 1, 2026", type: "profile" as const },
]

export default function ProfilePage() {
  return (
    <TooltipProvider>
      <div className="space-y-0">
        {/* Breadcrumb */}
        <div className="px-8 pt-8">
          <Breadcrumb>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span>Profile</span>
            </BreadcrumbItem>
          </Breadcrumb>
        </div>

        <div className="mx-auto w-full max-w-6xl py-6">
          {/* Profile header card */}
          <div className="px-8 pb-6">
            <Card className="overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-accent/20 to-accent-secondary/20" />
              <div className="relative px-6 pb-6">
                <div className="-mt-10 flex items-end gap-4">
                  <div className="relative">
                    <Avatar className="h-20 w-20 border-4 border-background">
                      <AvatarFallback className="text-xl">RK</AvatarFallback>
                    </Avatar>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-secondary border border-border hover:bg-secondary/80">
                          <Camera className="h-3.5 w-3.5" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>Change avatar</TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="flex-1 pb-1">
                    <div className="flex items-center gap-2">
                      <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold">r king garcia</h1>
                      <Badge variant="success">owner</Badge>
                    </div>
                    <p className="text-[13px] text-muted-foreground">@rkingg · rkingg.com</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <LinkIcon className="mr-1.5 h-3.5 w-3.5" />
                    Copy profile link
                  </Button>
                </div>

                {/* Quick stats */}
                <div className="mt-6 grid grid-cols-4 gap-4">
                  {[
                    { label: "Projects", value: "12", icon: Activity },
                    { label: "Team Members", value: "5", icon: User },
                    { label: "Storage Used", value: "2.4 GB", icon: Globe },
                    { label: "Joined", value: "Jul 2026", icon: Calendar },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-lg border border-border p-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <stat.icon className="h-3.5 w-3.5" />
                        <span className="text-[11px]">{stat.label}</span>
                      </div>
                      <p className="mt-1 font-mono text-sm font-bold">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <SettingsSection title="Public profile" desc="This information appears in shared workspaces, comments, and activity logs.">
            <Card className="overflow-hidden">
              <div className="grid gap-4 p-4">
                <div className="grid gap-2">
                  <Label>Full name</Label>
                  <Input defaultValue="r king garcia" />
                </div>
                <div className="grid gap-2">
                  <Label>Username</Label>
                  <Input defaultValue="rkingg" />
                </div>
                <div className="grid gap-2">
                  <Label>Bio</Label>
                  <Textarea defaultValue="Building reusable dashboard interfaces and component systems." />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label>Location</Label>
                    <Input defaultValue="Manila, Philippines" />
                  </div>
                  <div className="grid gap-2">
                    <Label>Website</Label>
                    <Input defaultValue="https://rkingg.com" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 border-t border-border p-3">
                <Button variant="secondary">Cancel</Button>
                <Button>Save</Button>
              </div>
            </Card>
          </SettingsSection>

          <SettingsSection title="Account access" desc="Manage contact details, sign-in methods, and security notifications.">
            <Card className="overflow-hidden">
              <div className="grid gap-4 p-4">
                <div className="grid gap-2">
                  <Label>Email address</Label>
                  <Input defaultValue="hello@rkingg.com" />
                </div>
                <div className="flex items-center justify-between rounded-md border border-border p-3">
                  <div>
                    <p className="text-sm font-medium">Security alerts</p>
                    <p className="text-[13px] text-muted-foreground">Email when a new device signs in.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </Card>
          </SettingsSection>

          <SettingsSection title="Team members" desc="People who have access to your workspaces and projects.">
            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.initials} className="flex items-center justify-between rounded-md border border-border p-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-xs">{member.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-[13px] text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <Badge variant="outline" size="sm">{member.role}</Badge>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full">
                Invite team member
              </Button>
            </div>
          </SettingsSection>

          <SettingsSection title="Usage overview" desc="Small account summary cards can sit beside settings without changing the page layout.">
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { label: "Projects", value: "12 / 50", progress: 24, color: "text-accent" },
                { label: "Storage", value: "2.4 GB", progress: 48, color: "text-accent-secondary" },
                { label: "Requests", value: "84k", progress: 72, color: "text-emerald-600" },
              ].map((stat) => (
                <Card key={stat.label} className="p-4">
                  <p className="text-[13px] text-muted-foreground">{stat.label}</p>
                  <p className={`mt-2 font-mono text-lg font-semibold ${stat.color}`}>{stat.value}</p>
                  <Progress className="mt-4" value={stat.progress} />
                  <p className="mt-1 text-[11px] text-muted-foreground">{stat.progress}% of limit</p>
                </Card>
              ))}
            </div>
          </SettingsSection>

          <SettingsSection title="Recent activity" desc="Your recent actions and changes.">
            <Timeline>
              {activityLog.map((item, i) => (
                <TimelineItem key={i}>
                  <TimelineDot className={
                    item.type === "security" ? "text-amber-600" : item.type === "project" ? "text-emerald-600" : "text-accent"
                  } />
                  <TimelineContent>
                    <p className="text-[13px] font-medium">{item.title}</p>
                    <p className="text-[11px] text-muted-foreground">{item.time}</p>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </SettingsSection>
        </div>
      </div>
    </TooltipProvider>
  )
}
