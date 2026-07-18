"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/ui/data-table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import type { ColumnDef } from "@tanstack/react-table"
import {
  Plus,
  Package,
  DollarSign,
  AlertCircle,
  TrendingUp,
  ShoppingCart,
  BarChart3,
  ArrowUpRight,
  Download,
  Eye,
  MoreHorizontal,
} from "lucide-react"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"

type Product = {
  id: string
  name: string
  sku: string
  price: number
  stock: number
  category: string
  status: "in_stock" | "low_stock" | "out_of_stock"
}

const products: Product[] = [
  { id: "1", name: "Wireless Headphones Pro", sku: "WH-1000XM5", price: 349.99, stock: 142, category: "Audio", status: "in_stock" },
  { id: "2", name: "Ergonomic Keyboard", sku: "KB-ERG-01", price: 159.99, stock: 87, category: "Peripherals", status: "in_stock" },
  { id: "3", name: "Ultra-Thin Laptop Sleeve", sku: "LS-13-UT", price: 49.99, stock: 12, category: "Accessories", status: "low_stock" },
  { id: "4", name: "USB-C Hub 7-in-1", sku: "UC-7IN1", price: 39.99, stock: 0, category: "Accessories", status: "out_of_stock" },
  { id: "5", name: "Bluetooth Speaker Mini", sku: "BT-SPK-M", price: 79.99, stock: 234, category: "Audio", status: "in_stock" },
  { id: "6", name: "Mechanical Switch Sampler", sku: "MX-SMPLR", price: 29.99, stock: 3, category: "Peripherals", status: "low_stock" },
  { id: "7", name: '27" 4K Monitor', sku: "MON-27-4K", price: 599.99, stock: 0, category: "Displays", status: "out_of_stock" },
  { id: "8", name: "Desk Mat XXL", sku: "DM-XXL-01", price: 34.99, stock: 67, category: "Accessories", status: "in_stock" },
  { id: "9", name: "Webcam 4K", sku: "WC-4K-PRO", price: 199.99, stock: 45, category: "Peripherals", status: "in_stock" },
  { id: "10", name: "Standing Desk Converter", sku: "SDC-500", price: 299.99, stock: 8, category: "Furniture", status: "low_stock" },
]

const revenueData = [
  { date: "Jan", revenue: 12400 },
  { date: "Feb", revenue: 15200 },
  { date: "Mar", revenue: 18900 },
  { date: "Apr", revenue: 16700 },
  { date: "May", revenue: 21300 },
  { date: "Jun", revenue: 24890 },
]

const statCards = [
  { label: "Total Products", value: "10", icon: Package, change: "+2 this month", color: "text-accent" },
  { label: "Revenue (30d)", value: "$24,890", icon: DollarSign, change: "+18.2%", color: "text-emerald-600" },
  { label: "Orders", value: "342", icon: ShoppingCart, change: "+12.5%", color: "text-accent-secondary" },
  { label: "Low Stock Items", value: "3", icon: AlertCircle, change: "Needs attention", color: "text-amber-600" },
]

const statusConfig = {
  in_stock: { label: "In Stock", variant: "success" as const },
  low_stock: { label: "Low Stock", variant: "warning" as const },
  out_of_stock: { label: "Out of Stock", variant: "destructive" as const },
}

const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Product",
    cell: ({ row }) => (
      <div>
        <p className="text-sm font-medium">{row.original.name}</p>
        <p className="text-xs text-muted-foreground">{row.original.category}</p>
      </div>
    ),
  },
  {
    accessorKey: "sku",
    header: "SKU",
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.sku}</span>,
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => <span className="font-mono text-sm">${row.original.price.toFixed(2)}</span>,
  },
  {
    accessorKey: "stock",
    header: "Stock",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm">{row.original.stock}</span>
        {row.original.stock > 0 && (
          <Progress value={Math.min((row.original.stock / 250) * 100, 100)} className="h-1 w-16" />
        )}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = statusConfig[row.original.status]
      return <Badge variant={status.variant}>{status.label}</Badge>
    },
  },
  {
    id: "actions",
    header: "",
    cell: () => (
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="rounded-md p-1 text-muted-foreground hover:text-foreground">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent>Product actions</TooltipContent>
      </Tooltip>
    ),
  },
]

export default function EcommercePage() {
  const [activeTab, setActiveTab] = useState<"all" | "in_stock" | "low_stock" | "out_of_stock">("all")

  const filtered = activeTab === "all" ? products : products.filter((p) => p.status === activeTab)
  const inStockCount = products.filter((p) => p.status === "in_stock").length
  const lowStockCount = products.filter((p) => p.status === "low_stock").length
  const outOfStockCount = products.filter((p) => p.status === "out_of_stock").length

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
            <span>E-Commerce</span>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Page header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Products</h1>
            <p className="text-sm text-muted-foreground">Manage your product inventory and listings.</p>
          </div>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="mr-1.5 h-3.5 w-3.5" />
                  Export
                </Button>
              </TooltipTrigger>
              <TooltipContent>Export product catalog</TooltipContent>
            </Tooltip>
            <Button size="sm">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map(({ label, value, icon: Icon, change, color }) => (
            <Card key={label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] text-muted-foreground">{label}</p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                    <Icon className={`h-4 w-4 ${color}`} />
                  </div>
                </div>
                <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">{value}</p>
                <span className="inline-flex items-center gap-0.5 text-xs text-muted-foreground">
                  {change.startsWith("+") && <ArrowUpRight className="h-3 w-3 text-emerald-600" />}
                  <span className={change.startsWith("+") ? "text-emerald-600 font-medium" : ""}>{change}</span>
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue chart */}
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm font-medium">Revenue Trend</CardTitle>
            <CardDescription className="text-xs">Last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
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
                    formatter={(value) => [`$${Number(value).toLocaleString()}`, "Revenue"]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#EA580C" fill="url(#revenueGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Product table with filters */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div>
              <CardTitle className="text-sm font-medium">Inventory</CardTitle>
              <CardDescription className="text-xs">{products.length} total products</CardDescription>
            </div>
            <div className="flex items-center gap-1">
              <Badge variant="success" size="sm">{inStockCount} in stock</Badge>
              <Badge variant="warning" size="sm">{lowStockCount} low</Badge>
              <Badge variant="destructive" size="sm">{outOfStockCount} out</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="px-4 pb-3">
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
                <TabsList className="h-8">
                  <TabsTrigger value="all" className="px-3 text-xs">All ({products.length})</TabsTrigger>
                  <TabsTrigger value="in_stock" className="px-3 text-xs">In Stock ({inStockCount})</TabsTrigger>
                  <TabsTrigger value="low_stock" className="px-3 text-xs">Low Stock ({lowStockCount})</TabsTrigger>
                  <TabsTrigger value="out_of_stock" className="px-3 text-xs">Out of Stock ({outOfStockCount})</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <Separator />
            <DataTable columns={columns} data={filtered} />
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  )
}
