"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/ui/data-table"
import { DataTableToolbar } from "@/components/blocks/data-table-toolbar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus, Package, AlertCircle, TrendingUp } from "lucide-react"

type ProductStatus = "active" | "draft" | "archived"

interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: ProductStatus
}

const products: Product[] = [
  { id: "PROD-001", name: "Wireless Headphones Pro", category: "Audio", price: 349.99, stock: 142, status: "active" },
  { id: "PROD-002", name: "Ergonomic Keyboard", category: "Peripherals", price: 159.99, stock: 87, status: "active" },
  { id: "PROD-003", name: "Ultra-Thin Laptop Sleeve", category: "Accessories", price: 49.99, stock: 12, status: "active" },
  { id: "PROD-004", name: "USB-C Hub 7-in-1", category: "Accessories", price: 39.99, stock: 0, status: "draft" },
  { id: "PROD-005", name: "Bluetooth Speaker Mini", category: "Audio", price: 79.99, stock: 234, status: "active" },
  { id: "PROD-006", name: "Mechanical Switch Sampler", category: "Peripherals", price: 29.99, stock: 3, status: "active" },
  { id: "PROD-007", name: '27" 4K Monitor', category: "Displays", price: 599.99, stock: 0, status: "archived" },
  { id: "PROD-008", name: "Desk Mat XXL", category: "Accessories", price: 34.99, stock: 67, status: "active" },
  { id: "PROD-009", name: "Webcam 4K", category: "Peripherals", price: 199.99, stock: 45, status: "active" },
  { id: "PROD-010", name: "Standing Desk Converter", category: "Furniture", price: 299.99, stock: 8, status: "active" },
  { id: "PROD-011", name: "Noise-Cancelling Earbuds", category: "Audio", price: 249.99, stock: 0, status: "draft" },
  { id: "PROD-012", name: "RGB Mouse Pad", category: "Peripherals", price: 24.99, stock: 189, status: "active" },
]

const statusConfig: Record<ProductStatus, { label: string; variant: "default" | "secondary" | "outline" | "success" | "warning" | "destructive" }> = {
  active: { label: "Active", variant: "success" },
  draft: { label: "Draft", variant: "secondary" },
  archived: { label: "Archived", variant: "outline" },
}

const columns: ColumnDef<Product>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "category", header: "Category" },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => `$${row.original.price.toFixed(2)}`,
  },
  { accessorKey: "stock", header: "Stock" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const config = statusConfig[row.original.status]
      return <Badge variant={config.variant}>{config.label}</Badge>
    },
  },
]

export default function ProductsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const filtered = products.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || p.status === statusFilter
    return matchSearch && matchStatus
  })

  const totalProducts = products.length
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 10).length
  const outOfStock = products.filter((p) => p.stock === 0).length
  const activeProducts = products.filter((p) => p.status === "active").length

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb>
            <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink>Products</BreadcrumbLink></BreadcrumbItem>
          </Breadcrumb>
        </div>
        <Button size="sm">
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Product
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
            <Package className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">{activeProducts} active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{activeProducts}</div>
            <p className="text-xs text-muted-foreground">{((activeProducts / totalProducts) * 100).toFixed(0)}% of all products</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{lowStock}</div>
            <p className="text-xs text-muted-foreground">Items with ≤ 10 units</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Out of Stock</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{outOfStock}</div>
            <p className="text-xs text-muted-foreground">Needs restocking</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Product Inventory</CardTitle>
          <CardDescription>Manage your product catalog</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <DataTableToolbar
              searchValue={search}
              onSearchChange={setSearch}
              searchPlaceholder="Search products..."
              filters={[
                {
                  id: "status",
                  label: "Status",
                  options: [
                    { value: "active", label: "Active" },
                    { value: "draft", label: "Draft" },
                    { value: "archived", label: "Archived" },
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
