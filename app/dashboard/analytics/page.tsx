"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Pie,
  PieChart,
  Cell,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Eye,
  Clock,
  Activity,
  Users,
  Globe,
  Monitor,
  Smartphone,
  Download,
  ArrowUpRight,
  BarChart3,
  PieChart as PieChartIcon,
} from "lucide-react"

const metrics = [
  { label: "Page Views", value: "128.4K", change: "+12.3%", trend: "up", icon: Eye, color: "text-accent" },
  { label: "Unique Visitors", value: "42.1K", change: "+8.7%", trend: "up", icon: Users, color: "text-accent-secondary" },
  { label: "Bounce Rate", value: "34.2%", change: "-2.1%", trend: "down", icon: Activity, color: "text-amber-600" },
  { label: "Avg. Session", value: "3m 42s", change: "+5.4%", trend: "up", icon: Clock, color: "text-emerald-600" },
]

const trafficData = [
  { date: "Jan", pageViews: 4200, uniqueVisitors: 2800, sessions: 3100 },
  { date: "Feb", pageViews: 3800, uniqueVisitors: 2500, sessions: 2900 },
  { date: "Mar", pageViews: 5100, uniqueVisitors: 3400, sessions: 3800 },
  { date: "Apr", pageViews: 4600, uniqueVisitors: 3100, sessions: 3400 },
  { date: "May", pageViews: 5800, uniqueVisitors: 3900, sessions: 4200 },
  { date: "Jun", pageViews: 6200, uniqueVisitors: 4200, sessions: 4600 },
  { date: "Jul", pageViews: 7100, uniqueVisitors: 4800, sessions: 5200 },
  { date: "Aug", pageViews: 6800, uniqueVisitors: 4500, sessions: 4900 },
  { date: "Sep", pageViews: 7500, uniqueVisitors: 5100, sessions: 5500 },
  { date: "Oct", pageViews: 8200, uniqueVisitors: 5600, sessions: 6100 },
  { date: "Nov", pageViews: 7900, uniqueVisitors: 5300, sessions: 5800 },
  { date: "Dec", pageViews: 8800, uniqueVisitors: 6000, sessions: 6500 },
]

const deviceData = [
  { name: "Desktop", value: 58, color: "#EA580C" },
  { name: "Mobile", value: 32, color: "#F97316" },
  { name: "Tablet", value: 10, color: "#FB923C" },
]

const topPages = [
  { path: "/", views: "24,891", bounceRate: "28.3%", avgTime: "4m 12s", trend: "+14%" },
  { path: "/pricing", views: "12,456", bounceRate: "35.1%", avgTime: "2m 48s", trend: "+8%" },
  { path: "/docs", views: "8,234", bounceRate: "22.7%", avgTime: "6m 04s", trend: "+22%" },
  { path: "/blog", views: "6,789", bounceRate: "41.2%", avgTime: "3m 21s", trend: "+5%" },
  { path: "/contact", views: "3,456", bounceRate: "52.6%", avgTime: "1m 55s", trend: "-3%" },
]

const referrers = [
  { source: "Google", visits: "18,432", percentage: 42 },
  { source: "Direct", visits: "12,108", percentage: 28 },
  { source: "Twitter / X", visits: "6,543", percentage: 15 },
  { source: "GitHub", visits: "4,321", percentage: 10 },
  { source: "Other", visits: "2,320", percentage: 5 },
]

const realtimeUsers = [
  { page: "/dashboard", users: 234 },
  { page: "/dashboard/analytics", users: 189 },
  { page: "/dashboard/inbox", users: 67 },
  { page: "/dashboard/ecommerce", users: 45 },
  { page: "/dashboard/settings", users: 23 },
]

export default function AnalyticsPage() {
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
            <span>Analytics</span>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Page header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Analytics</h1>
            <p className="text-sm text-muted-foreground">Track your site performance and traffic.</p>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="30d">
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 hours</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="mr-1.5 h-3.5 w-3.5" />
                  Export
                </Button>
              </TooltipTrigger>
              <TooltipContent>Download analytics report as CSV</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Metrics cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => {
            const Icon = m.icon
            return (
              <Card key={m.label}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] text-muted-foreground">{m.label}</p>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                      <Icon className={`h-4 w-4 ${m.color}`} />
                    </div>
                  </div>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">{m.value}</p>
                  <span
                    className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                      m.trend === "up" ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    {m.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    <span className="font-mono">{m.change}</span>
                    <span className="text-muted-foreground ml-1">vs last month</span>
                  </span>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Traffic chart + Device breakdown */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between p-4">
              <div>
                <CardTitle className="text-sm font-medium">Traffic Overview</CardTitle>
                <CardDescription className="text-xs">Monthly visitors and page views</CardDescription>
              </div>
              <Tabs defaultValue="pageviews">
                <TabsList className="h-7">
                  <TabsTrigger value="pageviews" className="px-2 py-1 text-xs">Page Views</TabsTrigger>
                  <TabsTrigger value="visitors" className="px-2 py-1 text-xs">Visitors</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trafficData}>
                    <defs>
                      <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#EA580C" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#EA580C" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="var(--foreground-muted)" />
                    <YAxis tick={{ fontSize: 11 }} stroke="var(--foreground-muted)" />
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Area type="monotone" dataKey="pageViews" stroke="#EA580C" fill="url(#trafficGrad)" strokeWidth={2} />
                    <Area type="monotone" dataKey="uniqueVisitors" stroke="#F97316" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-medium">Device Breakdown</CardTitle>
              <CardDescription className="text-xs">Traffic by device type</CardDescription>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="flex justify-center">
                <ResponsiveContainer width={180} height={180}>
                  <PieChart>
                    <Pie
                      data={deviceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {deviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                      formatter={(value) => [`${value}%`, "Share"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {deviceData.map((device) => (
                  <div key={device.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: device.color }} />
                      <span className="text-[13px]">{device.name}</span>
                    </div>
                    <span className="font-mono text-[13px] text-muted-foreground">{device.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top pages + Referrers */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between p-4">
              <div>
                <CardTitle className="text-sm font-medium">Top Pages</CardTitle>
                <CardDescription className="text-xs">Most visited pages this month</CardDescription>
              </div>
              <Badge variant="outline" size="sm">
                <BarChart3 className="mr-1 h-3 w-3" />
                5 pages
              </Badge>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="space-y-3">
                {topPages.map((page) => (
                  <div key={page.path}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-foreground">{page.path}</span>
                        <span className={`text-[11px] font-medium ${page.trend.startsWith("+") ? "text-emerald-600" : "text-red-600"}`}>
                          {page.trend}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">{page.views} views</span>
                    </div>
                    <Progress value={parseInt(page.views.replace(",", "")) / 250} className="h-1.5" />
                    <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span>Bounce: {page.bounceRate}</span>
                      <span>Avg: {page.avgTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between p-4">
              <div>
                <CardTitle className="text-sm font-medium">Referrers</CardTitle>
                <CardDescription className="text-xs">Top traffic sources</CardDescription>
              </div>
              <Badge variant="outline" size="sm">
                <Globe className="mr-1 h-3 w-3" />
                5 sources
              </Badge>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="space-y-3">
                {referrers.map((ref) => (
                  <div key={ref.source}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm">{ref.source}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{ref.visits}</span>
                        <span className="font-mono text-xs font-medium">{ref.percentage}%</span>
                      </div>
                    </div>
                    <Progress value={ref.percentage} className="h-1.5" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Realtime visitors */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div>
              <CardTitle className="text-sm font-medium">Live Visitors</CardTitle>
              <CardDescription className="text-xs">Currently active on your site</CardDescription>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-sm font-medium">558</span>
              <span className="text-xs text-muted-foreground">users online</span>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {realtimeUsers.map((item) => (
                <div key={item.page} className="rounded-lg border border-border p-3">
                  <p className="font-mono text-xs text-muted-foreground truncate">{item.page}</p>
                  <p className="mt-1 font-mono text-lg font-bold">{item.users}</p>
                  <p className="text-[11px] text-muted-foreground">active now</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  )
}
