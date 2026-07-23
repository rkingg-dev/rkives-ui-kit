"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DataTable } from "@/components/ui/data-table"
import { DataTableToolbar } from "@/components/blocks/data-table-toolbar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import type { ColumnDef } from "@tanstack/react-table"
import { Users, TrendingUp, UserCheck, UserX } from "lucide-react"

interface Customer {
  id: string
  name: string
  email: string
  status: "active" | "inactive"
  orders: number
  spent: number
  joined: string
}

const customers: Customer[] = [
  { id: "C-001", name: "Alice Johnson", email: "alice@example.com", status: "active", orders: 12, spent: 2849.88, joined: "Jan 2025" },
  { id: "C-002", name: "Bob Smith", email: "bob@example.com", status: "active", orders: 8, spent: 1599.92, joined: "Mar 2025" },
  { id: "C-003", name: "Carol White", email: "carol@example.com", status: "active", orders: 3, spent: 479.97, joined: "Jun 2025" },
  { id: "C-004", name: "David Lee", email: "david@example.com", status: "inactive", orders: 1, spent: 34.99, joined: "Aug 2025" },
  { id: "C-005", name: "Emma Davis", email: "emma@example.com", status: "active", orders: 15, spent: 3249.85, joined: "Nov 2024" },
  { id: "C-006", name: "Frank Miller", email: "frank@example.com", status: "active", orders: 5, spent: 899.95, joined: "Feb 2026" },
  { id: "C-007", name: "Grace Wilson", email: "grace@example.com", status: "inactive", orders: 2, spent: 79.98, joined: "Apr 2025" },
  { id: "C-008", name: "Henry Brown", email: "henry@example.com", status: "active", orders: 7, spent: 1049.93, joined: "Sep 2025" },
  { id: "C-009", name: "Ivy Chen", email: "ivy@example.com", status: "active", orders: 4, spent: 1199.96, joined: "Oct 2025" },
  { id: "C-010", name: "Jack Taylor", email: "jack@example.com", status: "inactive", orders: 1, spent: 49.99, joined: "Dec 2025" },
  { id: "C-011", name: "Karen Adams", email: "karen@example.com", status: "active", orders: 9, spent: 2149.91, joined: "Jul 2025" },
  { id: "C-012", name: "Leo Garcia", email: "leo@example.com", status: "active", orders: 6, spent: 959.94, joined: "Mar 2026" },
]

const initials = (name: string) =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)

const columns: ColumnDef<Customer>[] = [
  {
    id: "name",
    header: "Customer",
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <Avatar className="h-7 w-7">
          <AvatarFallback className="text-[11px]">{initials(row.original.name)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-[13px] font-medium leading-tight">{row.original.name}</p>
          <p className="text-[12px] text-muted-foreground">{row.original.email}</p>
        </div>
      </div>
    ),
  },
  { accessorKey: "id", header: "ID" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "active" ? "success" : "secondary"}>
        {row.original.status === "active" ? "Active" : "Inactive"}
      </Badge>
    ),
  },
  { accessorKey: "orders", header: "Orders" },
  {
    accessorKey: "spent",
    header: "Total Spent",
    cell: ({ row }) => `$${row.original.spent.toFixed(2)}`,
  },
  { accessorKey: "joined", header: "Joined" },
]

export default function CustomersPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const filtered = customers.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || c.status === statusFilter
    return matchSearch && matchStatus
  })

  const active = customers.filter((c) => c.status === "active").length
  const totalSpent = customers.reduce((sum, c) => sum + c.spent, 0)

  return (
    <div className="flex flex-col gap-6 p-6">
      <Breadcrumb>
        <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink>Customers</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{customers.length}</div>
            <p className="text-xs text-muted-foreground">Registered users</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
            <UserCheck className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{active}</div>
            <p className="flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3" /> {((active / customers.length) * 100).toFixed(0)}% engagement
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Inactive</CardTitle>
            <UserX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{customers.length - active}</div>
            <p className="text-xs text-muted-foreground">Needs re-engagement</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-accent-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">${totalSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Lifetime value</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Customers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <DataTableToolbar
              searchValue={search}
              onSearchChange={setSearch}
              searchPlaceholder="Search customers..."
              filters={[
                {
                  id: "status",
                  label: "Status",
                  options: [
                    { value: "active", label: "Active" },
                    { value: "inactive", label: "Inactive" },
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
