"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  ShoppingCart,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  MoreHorizontal,
  CheckCircle,
  Clock,
  Zap,
  Globe,
} from "lucide-react"

const metrics = [
  {
    label: "Total Revenue",
    value: "$48,295",
    change: "+14.5%",
    trend: "up" as const,
    icon: DollarSign,
    period: "vs last month",
    successRate: 94,
  },
  {
    label: "Active Users",
    value: "2,847",
    change: "+8.2%",
    trend: "up" as const,
    icon: Users,
    period: "vs last month",
    successRate: 98,
  },
  {
    label: "Orders Completed",
    value: "1,234",
    change: "+12.3%",
    trend: "up" as const,
    icon: CheckCircle,
    period: "vs last month",
    successRate: 97,
  },
  {
    label: "Avg Response Time",
    value: "1.2s",
    change: "-18.4%",
    trend: "up" as const,
    icon: Zap,
    period: "vs last month",
    successRate: 99,
  },
]

const sparkData = [
  [30, 40, 35, 50, 45, 60, 55],
  [20, 35, 30, 45, 40, 55, 50],
  [40, 45, 50, 48, 55, 52, 60],
  [10, 15, 12, 18, 14, 16, 12],
]

const monthlyData = [
  { name: "Jan", revenue: 4000, users: 2400 },
  { name: "Feb", revenue: 3000, users: 1398 },
  { name: "Mar", revenue: 6000, users: 3800 },
  { name: "Apr", revenue: 4500, users: 2900 },
  { name: "May", revenue: 5500, users: 3200 },
  { name: "Jun", revenue: 7000, users: 4100 },
  { name: "Jul", revenue: 6500, users: 3800 },
  { name: "Aug", revenue: 8000, users: 4800 },
  { name: "Sep", revenue: 7500, users: 4300 },
  { name: "Oct", revenue: 9000, users: 5200 },
  { name: "Nov", revenue: 8500, users: 4900 },
  { name: "Dec", revenue: 9500, users: 5600 },
]

const weeklyData = [
  { name: "Mon", views: 1200, clicks: 400 },
  { name: "Tue", views: 1900, clicks: 600 },
  { name: "Wed", views: 1600, clicks: 500 },
  { name: "Thu", views: 2100, clicks: 700 },
  { name: "Fri", views: 1800, clicks: 550 },
  { name: "Sat", views: 900, clicks: 300 },
  { name: "Sun", views: 1100, clicks: 350 },
]

const recentOrders = [
  { id: "#ORD-001", customer: "Alice Johnson", product: "Pro Plan", amount: "$49", status: "completed", date: "2 min ago" },
  { id: "#ORD-002", customer: "Bob Smith", product: "Enterprise", amount: "$299", status: "completed", date: "15 min ago" },
  { id: "#ORD-003", customer: "Carol Davis", product: "Starter", amount: "$19", status: "pending", date: "1 hour ago" },
  { id: "#ORD-004", customer: "David Wilson", product: "Pro Plan", amount: "$49", status: "processing", date: "2 hours ago" },
  { id: "#ORD-005", customer: "Eve Brown", product: "Enterprise", amount: "$299", status: "completed", date: "4 hours ago" },
]

const topPages = [
  { page: "/dashboard", views: "12,847", bounce: "24.3%", time: "4m 32s" },
  { page: "/dashboard/analytics", views: "8,291", bounce: "18.7%", time: "6m 15s" },
  { page: "/dashboard/inbox", views: "6,452", bounce: "31.2%", time: "3m 08s" },
  { page: "/dashboard/settings", views: "4,128", bounce: "42.1%", time: "2m 44s" },
  { page: "/dashboard/ecommerce", views: "3,876", bounce: "28.9%", time: "5m 21s" },
]

const recentActivity = [
  { user: "Alice", action: "created a new project", time: "2m ago", initials: "AL" },
  { user: "Bob", action: "deployed to production", time: "15m ago", initials: "BO" },
  { user: "Carol", action: "updated billing info", time: "1h ago", initials: "CA" },
  { user: "David", action: "invited 3 team members", time: "2h ago", initials: "DA" },
  { user: "Eve", action: "completed onboarding", time: "4h ago", initials: "EV" },
  { user: "Frank", action: "upgraded to Enterprise", time: "5h ago", initials: "FR" },
]

const uptimeData = [
  { service: "API Gateway", uptime: 99.98, status: "operational" },
  { service: "Database", uptime: 99.95, status: "operational" },
  { service: "CDN", uptime: 99.99, status: "operational" },
  { service: "Auth Service", uptime: 99.87, status: "degraded" },
]

export default function DashboardOverview() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Overview</h1>
          <p className="text-sm text-muted-foreground">Your project performance at a glance.</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="7d">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 hours</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-1.5 h-3.5 w-3.5" />
            Export
          </Button>
        </div>
      </div>

      {/* Metrics grid with success rates */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, index) => {
          const Icon = m.icon
          const spark = sparkData[index]
          return (
            <Card key={m.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] text-muted-foreground">{m.label}</p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-secondary-soft">
                    <Icon className="h-4 w-4 text-accent-secondary" />
                  </div>
                </div>
                <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">{m.value}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                      m.trend === "up" ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    {m.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    <span className="font-mono">{m.change}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">{m.period}</span>
                </div>
                {/* Mini sparkline */}
                <div className="mt-3 h-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={spark.map((v, i) => ({ v }))}>
                      <defs>
                        <linearGradient id={`spark-${index}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={m.trend === "up" ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
                          <stop offset="100%" stopColor={m.trend === "up" ? "#10b981" : "#ef4444"} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={m.trend === "up" ? "#10b981" : "#ef4444"}
                        fill={`url(#spark-${index})`}
                        strokeWidth={1.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                {/* Success rate bar */}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[11px] text-muted-foreground">Success</span>
                  <div className="flex-1">
                    <Progress value={m.successRate} className="h-1.5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-emerald-600">{m.successRate}%</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div>
              <CardTitle className="text-sm font-medium">Revenue Overview</CardTitle>
              <CardDescription className="text-xs">Monthly revenue for the current year</CardDescription>
            </div>
            <Tabs defaultValue="revenue">
              <TabsList className="h-7">
                <TabsTrigger value="revenue" className="px-2 py-1 text-xs">Revenue</TabsTrigger>
                <TabsTrigger value="users" className="px-2 py-1 text-xs">Users</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EA580C" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#EA580C" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="var(--foreground-muted)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--foreground-muted)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#EA580C"
                    fill="url(#revenueGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Service uptime */}
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Service Uptime</CardTitle>
            <CardDescription className="text-xs">Last 30 days performance</CardDescription>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="space-y-4">
              {uptimeData.map((service) => (
                <div key={service.service} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${service.status === "operational" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      <span className="text-[13px] font-medium">{service.service}</span>
                    </div>
                    <span className="font-mono text-[13px] text-muted-foreground">{service.uptime}%</span>
                  </div>
                  <Progress value={service.uptime} className="h-1.5" />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-md bg-emerald-500/10 px-3 py-2">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
              <span className="text-[13px] font-medium text-emerald-600">All systems operational</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div>
              <CardTitle className="text-sm font-medium">Recent Orders</CardTitle>
              <CardDescription className="text-xs">Latest transactions</CardDescription>
            </div>
            <Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="divide-y divide-border">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm truncate font-medium">{order.customer}</p>
                    <p className="text-xs text-muted-foreground">{order.product} · <span className="font-mono">{order.id}</span></p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-medium">{order.amount}</span>
                    <Badge
                      variant={
                        order.status === "completed" ? "success"
                        : order.status === "processing" ? "warning"
                        : "default"
                      }
                      className="capitalize"
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top pages */}
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Top Pages</CardTitle>
            <CardDescription className="text-xs">Most visited pages</CardDescription>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="space-y-1">
              {topPages.map((page) => (
                <div key={page.page} className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-selection/50">
                  <span className="font-mono text-xs text-foreground">{page.page}</span>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="font-mono">{page.views} <span className="font-sans">views</span></span>
                    <span className="font-mono">{page.bounce}</span>
                    <span className="font-mono">{page.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
          <CardDescription className="text-xs">Latest actions from your team</CardDescription>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="text-[10px]">{a.initials}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">
                    <span className="font-medium">{a.user}</span> {a.action}
                  </p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
