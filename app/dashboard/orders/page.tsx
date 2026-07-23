"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/ui/data-table"
import { DataTableToolbar } from "@/components/blocks/data-table-toolbar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import type { ColumnDef } from "@tanstack/react-table"
import {
  Package,
  DollarSign,
  TrendingUp,
  ShoppingCart,
  ArrowUpRight,
  PackageSearch,
} from "lucide-react"

type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled"

interface Order {
  id: string
  customer: string
  email: string
  product: string
  amount: number
  status: OrderStatus
  date: string
}

const orders: Order[] = [
  { id: "ORD-001", customer: "Alice Johnson", email: "alice@example.com", product: "Wireless Headphones Pro", amount: 349.99, status: "delivered", date: "2026-07-22" },
  { id: "ORD-002", customer: "Bob Smith", email: "bob@example.com", product: "Ergonomic Keyboard", amount: 159.99, status: "shipped", date: "2026-07-22" },
  { id: "ORD-003", customer: "Carol White", email: "carol@example.com", product: "Bluetooth Speaker Mini", amount: 79.99, status: "processing", date: "2026-07-21" },
  { id: "ORD-004", customer: "David Lee", email: "david@example.com", product: "Desk Mat XXL", amount: 34.99, status: "pending", date: "2026-07-21" },
  { id: "ORD-005", customer: "Emma Davis", email: "emma@example.com", product: "Webcam 4K", amount: 199.99, status: "delivered", date: "2026-07-20" },
  { id: "ORD-006", customer: "Frank Miller", email: "frank@example.com", product: "Standing Desk Converter", amount: 299.99, status: "processing", date: "2026-07-20" },
  { id: "ORD-007", customer: "Grace Wilson", email: "grace@example.com", product: "USB-C Hub 7-in-1", amount: 39.99, status: "cancelled", date: "2026-07-19" },
  { id: "ORD-008", customer: "Henry Brown", email: "henry@example.com", product: "Mechanical Switch Sampler", amount: 29.99, status: "shipped", date: "2026-07-19" },
  { id: "ORD-009", customer: "Ivy Chen", email: "ivy@example.com", product: '27" 4K Monitor', amount: 599.99, status: "pending", date: "2026-07-18" },
  { id: "ORD-010", customer: "Jack Taylor", email: "jack@example.com", product: "Ultra-Thin Laptop Sleeve", amount: 49.99, status: "delivered", date: "2026-07-18" },
  { id: "ORD-011", customer: "Karen Adams", email: "karen@example.com", product: "Wireless Headphones Pro", amount: 349.99, status: "processing", date: "2026-07-17" },
  { id: "ORD-012", customer: "Leo Garcia", email: "leo@example.com", product: "Ergonomic Keyboard", amount: 159.99, status: "delivered", date: "2026-07-17" },
]

const statusConfig: Record<OrderStatus, { label: string; variant: "default" | "secondary" | "outline" | "success" | "warning" | "destructive" }> = {
  pending: { label: "Pending", variant: "secondary" },
  processing: { label: "Processing", variant: "warning" },
  shipped: { label: "Shipped", variant: "default" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "destructive" },
}

const columns: ColumnDef<Order>[] = [
  { accessorKey: "id", header: "Order ID" },
  { accessorKey: "customer", header: "Customer" },
  { accessorKey: "product", header: "Product" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => `$${row.original.amount.toFixed(2)}`,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const config = statusConfig[row.original.status]
      return <Badge variant={config.variant}>{config.label}</Badge>
    },
  },
  { accessorKey: "date", header: "Date" },
]

export default function OrdersPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const filtered = orders.filter((o) => {
    const matchSearch = !search || o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || o.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div className="flex flex-col gap-6 p-6">
      <Breadcrumb>
        <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink>Orders</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">342</div>
            <p className="flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3" /> +12.5% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">$24,890</div>
            <p className="flex items-center gap-1 text-xs text-emerald-600">
              <ArrowUpRight className="h-3 w-3" /> +18.2%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
            <PackageSearch className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">12</div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Order Value</CardTitle>
            <Package className="h-4 w-4 text-accent-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">$178</div>
            <p className="text-xs text-muted-foreground">+$12 vs last month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <DataTableToolbar
              searchValue={search}
              onSearchChange={setSearch}
              searchPlaceholder="Search orders..."
              filters={[
                {
                  id: "status",
                  label: "Status",
                  options: [
                    { value: "pending", label: "Pending" },
                    { value: "processing", label: "Processing" },
                    { value: "shipped", label: "Shipped" },
                    { value: "delivered", label: "Delivered" },
                    { value: "cancelled", label: "Cancelled" },
                  ],
                },
              ]}
              filterValues={{ status: statusFilter }}
              onFilterChange={(id, value) => setStatusFilter(value)}
              onClearFilters={() => { setSearch(""); setStatusFilter("") }}
            />
          </div>
          <DataTable columns={columns} data={filtered} />
        </CardContent>
      </Card>
    </div>
  )
}
