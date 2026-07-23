"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Check, Download, Star } from "lucide-react"

interface BillingPageProps extends React.HTMLAttributes<HTMLDivElement> {}

const BillingPage = React.forwardRef<HTMLDivElement, BillingPageProps>(
  ({ className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-6", className)} {...props}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>You are on the Pro Plan.</CardDescription>
            </div>
            <Badge className="gap-1 rounded-full bg-primary/10 text-primary text-[11px] border border-primary/30">
              <Star className="h-3 w-3" /> Active
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold">$29</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-2">
              {[
                "Unlimited projects", "10 GB storage", "Advanced analytics",
                "Priority support", "Custom domains", "Team members (up to 10)",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-3.5 w-3.5 text-emerald-400" /> {f}
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Downgrade</Button>
              <Button size="sm">Upgrade</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
            <CardDescription>Manage your payment details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Visa ending in 4242</p>
                  <p className="text-[13px] text-muted-foreground">Expires 12/28</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-[11px]">Default</Badge>
            </div>
            <Button variant="secondary" size="sm">Add payment method</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Invoices</CardTitle>
              <CardDescription>View and download your invoices.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="h-7 text-[11px]">View all</Button>
          </CardHeader>
          <CardContent className="p-0">
            {[
              { id: "INV-006", date: "Jul 1, 2026", amount: "$29.00", status: "paid" },
              { id: "INV-005", date: "Jun 1, 2026", amount: "$29.00", status: "paid" },
              { id: "INV-004", date: "May 1, 2026", amount: "$29.00", status: "paid" },
            ].map((inv, i) => (
              <div key={inv.id} className={cn("flex items-center justify-between px-4 py-3", i < 2 && "border-b border-border")}>
                <div>
                  <p className="text-sm font-medium">{inv.id}</p>
                  <p className="text-[13px] text-muted-foreground">{inv.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{inv.amount}</span>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    )
  }
)
BillingPage.displayName = "BillingPage"

export { BillingPage }
